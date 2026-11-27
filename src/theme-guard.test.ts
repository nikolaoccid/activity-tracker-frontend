import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { breakpoints, colors, colorVariables } from './shared/ui/theme.ts';
import { sourceFiles } from './test/source-files.ts';

const SRC = join(process.cwd(), 'src');
const styleSheets = ['app/index.css', 'app/app.css', 'shared/ui/base.css'].map((f) => join(SRC, f));
const HEX = /#[0-9a-fA-F]{3,8}\b/g;

describe('design tokens', () => {
  it('keep raw hex colors out of every source file and stylesheet except theme.ts', () => {
    const offenders = [...sourceFiles(SRC, /\.(ts|tsx)$/), ...styleSheets]
      .filter((file) => !file.endsWith('shared/ui/theme.ts'))
      .filter((file) => HEX.test(readFileSync(file, 'utf8')))
      .map((file) => file.replace(SRC, 'src'));
    expect(offenders).toEqual([]);
  });

  it('have a CSS variable for every color the stylesheets use', () => {
    const defined = new Set(Object.keys(colorVariables()));
    const used = styleSheets.flatMap((file) =>
      [...readFileSync(file, 'utf8').matchAll(/var\((--color-[\w-]+)\)/g)].map((m) => m[1]),
    );
    expect(used.filter((name) => !defined.has(name))).toEqual([]);
  });

  it('use only the named breakpoints in the stylesheets (CSS cannot import them)', () => {
    const widths = styleSheets.flatMap((file) =>
      [...readFileSync(file, 'utf8').matchAll(/@media[^{]*/g)].flatMap((media) =>
        [...media[0].matchAll(/(?:max|min)-width: (\d+)px/g)].map((m) => Number(m[1])),
      ),
    );
    const allowed = new Set<number>([
      ...Object.values(breakpoints),
      breakpoints.tablet + 1,
      breakpoints.compactNav + 1,
    ]);
    expect(widths.filter((w) => !allowed.has(w))).toEqual([]);
  });

  it('keep distinct colors distinct (no duplicate values hiding behind two names)', () => {
    const values = Object.values(colors).map((v) => v.toLowerCase());
    const duplicated = values.filter((v, i) => values.indexOf(v) !== i);
    expect(duplicated).toEqual([]);
  });
});
