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

// Preload the one font file every page needs, so text paints in Inter at first paint and nothing shifts.
// The hashed file name is only known after the build, so it is read from the built CSS.
import { readFile, writeFile } from 'node:fs/promises';

async function htmlFiles(dir, acc = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) await htmlFiles(full, acc);
    else if (e.name.endsWith('.html')) acc.push(full);
  }
  return acc;
}

const cssDir = 'out/_next/static/chunks';
let font = null;
for (const f of await readdir(cssDir)) {
  if (!f.endsWith('.css')) continue;
  const m = (await readFile(path.join(cssDir, f), 'utf8')).match(/url\(\.\.\/media\/(inter-latin-wght-normal\.[a-z0-9]+\.woff2)\)/);
  if (m) font = m[1];
}
if (font) {
  for (const file of await htmlFiles('out')) {
    let html = await readFile(file, 'utf8');
    const css = html.match(/<link rel="stylesheet" href="([^"]*)\/_next\/static\/chunks\//);
    if (!css || html.includes(font)) continue;
    const link = `<link rel="preload" href="${css[1]}/_next/static/media/${font}" as="font" type="font/woff2" crossorigin=""/>`;
    html = html.replace('</head>', `${link}</head>`);
    await writeFile(file, html);
  }
}
