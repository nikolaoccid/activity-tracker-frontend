import { readFileSync, } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { sourceFiles } from './test/source-files.ts';

const SRC = join(process.cwd(), 'src');

/** Phones have no room for wide tables, so every `<Table>` must stack into cards or say why it does not. */
describe('tables on phones', () => {
  it('every <Table> sets stackOnMobile or scrollOnMobile="reason"', () => {
    const offenders: string[] = [];
    for (const file of sourceFiles(SRC, /\.tsx$/)) {
      if (file.endsWith('shared/ui/table.tsx')) continue;
      const source = readFileSync(file, 'utf8');
      for (const match of source.matchAll(/<Table(?![A-Za-z])([^>]*)>/g)) {
        if (!/stackOnMobile|scrollOnMobile=/.test(match[1])) offenders.push(file.replace(SRC, 'src'));
      }
    }
    expect(offenders).toEqual([]);
  });

  it('no raw <table> in screens: they would bypass the shared table kit', () => {
    const raw = sourceFiles(SRC, /\.tsx$/).filter(
      (f) => !f.endsWith('shared/ui/table.tsx') && /<table[\s>]/.test(readFileSync(f, 'utf8')),
    );
    expect(raw.map((f) => f.replace(SRC, 'src'))).toEqual([]);
  });
});
