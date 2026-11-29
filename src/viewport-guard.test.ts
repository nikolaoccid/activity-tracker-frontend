import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { sourceFiles } from './test/source-files.ts';

/**
 * A page whose minimum height follows the dynamic viewport (dvh) resizes while a phone browser slides its toolbars
 * in and out, which makes scrolling jerk. Page minimums use svh; dvh stays allowed for `height`/`max-height` of
 * fixed or sticky panels, which are not part of the page's own size.
 */
describe('viewport units', () => {
  it('keep dvh out of every min-height', () => {
    const offenders = sourceFiles(`${process.cwd()}/src`, /\.(ts|tsx|css)$/)
      .filter((file) => !file.endsWith('viewport-guard.test.ts'))
      .filter((file) => /min-height:[^;]*\bdvh\b/.test(readFileSync(file, 'utf8')));
    expect(offenders.map((file) => file.replace(`${process.cwd()}/`, ''))).toEqual([]);
  });
});
