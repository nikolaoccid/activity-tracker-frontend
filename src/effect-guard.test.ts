import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { sourceFiles } from './test/source-files.ts';

/** React calls whatever an effect returns as its cleanup: an expression-bodied effect over a browser API can crash a page. */
describe('effects', () => {
  it('do not return a browser call (use braces or useScrollToTop)', () => {
    const offenders = sourceFiles(`${process.cwd()}/src`, /\.tsx?$/)
      .filter((file) => !file.endsWith('effect-guard.test.ts'))
      .filter((file) => /useEffect\(\(\) => (window|document)\./.test(readFileSync(file, 'utf8')));
    expect(offenders.map((file) => file.replace(`${process.cwd()}/`, ''))).toEqual([]);
  });
});
