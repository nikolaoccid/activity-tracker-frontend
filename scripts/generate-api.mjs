#!/usr/bin/env node
// Regenerates src/shared/api/codegen from the backend's OpenAPI document.
//
//   npm run api:generate [path/to/openapi.json]
//
// Spec lookup: the argument, else ../activity-tracker-backend/docs/openapi.json (backend checkout next to this one),
// else docs/openapi.json (a copy committed here). The spec used is copied to docs/openapi.json so the generated
// client always matches a file in this repository. Needs Java (openapi-generator-cli runs a jar).
import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = resolve(import.meta.dirname, '..');
const local = resolve(root, 'docs/openapi.json');
const candidates = [process.argv[2], resolve(root, '../activity-tracker-backend/docs/openapi.json'), local].filter(Boolean);
const spec = candidates.find((path) => existsSync(path));

if (!spec) {
  console.error(`api:generate: no OpenAPI document found. Looked in:\n  ${candidates.join('\n  ')}`);
  process.exit(2);
}
if (spec !== local) copyFileSync(spec, local);
console.log(`api:generate: using ${spec}`);

const result = spawnSync(
  'npx',
  [
    'openapi-generator-cli',
    'generate',
    '-i',
    local,
    '-o',
    resolve(root, 'src/shared/api/codegen'),
    '-g',
    'typescript-axios',
  ],
  { cwd: root, stdio: 'inherit' },
);
process.exit(result.status ?? 1);
