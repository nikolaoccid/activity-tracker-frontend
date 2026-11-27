import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

const SRC = join(process.cwd(), 'src');

function tsxFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === 'codegen' ? [] : tsxFiles(path);
    return name.endsWith('.tsx') && !name.endsWith('.test.tsx') ? [path] : [];
  });
}

/** Phones have no room for wide tables, so every `<Table>` must stack into cards or say why it does not. */
describe('tables on phones', () => {
  it('every <Table> sets stackOnMobile or scrollOnMobile="reason"', () => {
    const offenders: string[] = [];
    for (const file of tsxFiles(SRC)) {
      if (file.endsWith('shared/ui/table.tsx')) continue;
      const source = readFileSync(file, 'utf8');
      for (const match of source.matchAll(/<Table(?![A-Za-z])([^>]*)>/g)) {
        if (!/stackOnMobile|scrollOnMobile=/.test(match[1])) offenders.push(file.replace(SRC, 'src'));
      }
    }
    expect(offenders).toEqual([]);
  });

  it('no raw <table> in screens: they would bypass the shared table kit', () => {
    const raw = tsxFiles(SRC).filter(
      (f) => !f.endsWith('shared/ui/table.tsx') && /<table[\s>]/.test(readFileSync(f, 'utf8')),
    );
    expect(raw.map((f) => f.replace(SRC, 'src'))).toEqual([]);
  });
});
