import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { sourceFiles } from '../../test/source-files.ts';
import en from './locale/en.json';
import hr from './locale/hr.json';

const SRC = join(process.cwd(), 'src');
const enKeys = Object.keys(en.translation);
const hrKeys = Object.keys(hr.translation);

/** Keys passed to t(...) / i18n.t(...) as plain string literals. */
function usedKeys(): Map<string, string> {
  const used = new Map<string, string>();
  const call = /\bt\(\s*(['"`])((?:\\.|(?!\1).)*)\1/g;
  for (const file of sourceFiles(SRC)) {
    for (const match of readFileSync(file, 'utf8').matchAll(call)) {
      if (!match[2].includes('${')) used.set(match[2].replace(/\\'/g, "'"), file);
    }
  }
  return used;
}

describe('locale files', () => {
  it('define the same keys in Croatian and English', () => {
    expect(enKeys.filter((k) => !hrKeys.includes(k))).toEqual([]);
    expect(hrKeys.filter((k) => !enKeys.includes(k))).toEqual([]);
  });

  it('have a non-empty text for every key', () => {
    const empty = [...Object.entries(en.translation), ...Object.entries(hr.translation)].filter(([, v]) => !v.trim());
    expect(empty).toEqual([]);
  });

  it('cover every translation key the source uses', () => {
    const missing = [...usedKeys()].filter(([key]) => !(key in en.translation) || !(key in hr.translation));
    expect(missing.map(([key, file]) => `${key}  (${file.replace(SRC, 'src')})`)).toEqual([]);
  });

  it('never calls the people it serves children, in either language', () => {
    const offenders = [...Object.values(en.translation), ...Object.values(hr.translation)].filter((text) =>
      /\bchild(ren)?\b|\bdijet|\bdjec|\bdjete/i.test(text),
    );
    expect(offenders).toEqual([]);
  });
});
