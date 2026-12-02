import { mkdir, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertProductionEnvironment, validateKey } from './indexnow-lib.mjs';

const project = resolve(dirname(fileURLToPath(import.meta.url)), '..');
try {
  if (!process.env.INDEXNOW_KEY) {
    console.log('IndexNow key generation skipped: INDEXNOW_KEY is unset.');
  } else if (process.env.PUBLIC_SEARCH_INDEXABLE !== 'true') {
    validateKey(process.env.INDEXNOW_KEY);
    console.log('IndexNow key generation skipped: search indexing is disabled for this build environment.');
  } else {
    const key = validateKey(process.env.INDEXNOW_KEY);
    assertProductionEnvironment(process.env);
    await mkdir(resolve(project, 'dist'), { recursive: true });
    await writeFile(resolve(project, 'dist', `${key}.txt`), key, 'utf8');
    console.log('IndexNow public verification file generated in dist (key omitted).');
  }
} catch (error) {
  // Filesystem failures can contain the key-bearing public filename.
  const key = process.env.INDEXNOW_KEY;
  console.error(key ? error.message.split(key).join('[redacted]') : error.message);
  process.exitCode = 1;
}
