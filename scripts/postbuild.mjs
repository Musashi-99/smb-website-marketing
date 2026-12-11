// Next.js static export on Windows writes route-prefetch data as `__next.x/__PAGE__.txt`
// while the browser requests `__next.x.__PAGE__.txt`. Flatten them; a no-op elsewhere.
import { readdir, rename, rm } from 'node:fs/promises';
import path from 'node:path';

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const full = path.join(dir, e.name);
    if (e.name.startsWith('__next.')) await flatten(dir, full, e.name);
    else await walk(full);
  }
}

async function flatten(root, dir, prefix) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) await flatten(root, full, `${prefix}.${e.name}`);
    else await rename(full, path.join(root, `${prefix}.${e.name}`));
  }
  await rm(dir, { recursive: true });
}

await walk('out');
