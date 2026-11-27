import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

/** Every .ts/.tsx source file under `dir` (generated client and tests left out), as absolute paths. */
export function sourceFiles(dir: string, extensions = /\.(ts|tsx)$/): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === 'codegen' ? [] : sourceFiles(path, extensions);
    return extensions.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
}
