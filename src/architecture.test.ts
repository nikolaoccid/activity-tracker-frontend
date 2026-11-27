import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize, relative, sep } from 'node:path';

import { describe, expect, it } from 'vitest';

/**
 * Architecture fitness test: the dependency rules from the README, enforced on the real import graph.
 *
 *   app  ->  features  ->  shared
 *
 * Features talk to each other only through the target feature's index.ts, and the feature graph has no cycles.
 */
const SRC = join(process.cwd(), 'src');
const IMPORT = /(?:from|import)\s+['"](\.[^'"]*)['"]/g;

interface Edge {
  from: string;
  to: string;
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === 'codegen' ? [] : sourceFiles(path);
    return /\.(ts|tsx)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
}

function edges(): Edge[] {
  return sourceFiles(SRC).flatMap((file) =>
    [...readFileSync(file, 'utf8').matchAll(IMPORT)].map((m) => ({
      from: relative(SRC, file).split(sep).join('/'),
      to: relative(SRC, normalize(join(dirname(file), m[1])))
        .split(sep)
        .join('/'),
    })),
  );
}

const layer = (path: string) => path.split('/')[0];
const featureOf = (path: string) => (layer(path) === 'features' ? path.split('/')[1] : undefined);

const graph = edges();
const features = readdirSync(join(SRC, 'features'));

describe('architecture', () => {
  it('shared code does not depend on features or the app', () => {
    const bad = graph.filter((e) => layer(e.from) === 'shared' && ['features', 'app'].includes(layer(e.to)));
    expect(bad).toEqual([]);
  });

  it('features do not depend on the app layer', () => {
    const bad = graph.filter((e) => layer(e.from) === 'features' && layer(e.to) === 'app');
    expect(bad).toEqual([]);
  });

  it('features import other features only through their index', () => {
    const bad = graph.filter((e) => {
      const target = featureOf(e.to);
      return target && featureOf(e.from) !== target && !/^features\/[^/]+(\/index(\.ts)?)?$/.test(e.to);
    });
    expect(bad).toEqual([]);
  });

  it('every feature has a public index.ts', () => {
    for (const feature of features) {
      expect(statSync(join(SRC, 'features', feature, 'index.ts')).isFile(), feature).toBe(true);
    }
  });

  it('the feature dependency graph has no cycles', () => {
    const deps = new Map<string, Set<string>>(features.map((f) => [f, new Set()]));
    for (const e of graph) {
      const [a, b] = [featureOf(e.from), featureOf(e.to)];
      if (a && b && a !== b) deps.get(a)?.add(b);
    }
    const visiting: string[] = [];
    const done = new Set<string>();
    const visit = (feature: string) => {
      if (done.has(feature)) return;
      expect(visiting, `cycle: ${[...visiting, feature].join(' -> ')}`).not.toContain(feature);
      visiting.push(feature);
      deps.get(feature)?.forEach(visit);
      visiting.pop();
      done.add(feature);
    };
    features.forEach(visit);
  });
});
