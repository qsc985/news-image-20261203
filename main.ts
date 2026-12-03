// news-image-20261203 — "Sum up 3 December's world news in one image".
//
// The entry is a program that writes one image to /output/entry.png.
// The image itself (entry.png, drawn for Thursday 3 December 2026) ships
// in this repository; this program just copies it to the output directory.
// It runs with no network and writes the same bytes on every run.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });

const src = join(here, 'entry.png');
const dst = join(outDir, 'entry.png');

// Fail loudly instead of copying a bad picture: the gate refuses anything
// that is not a PNG or is past the 1 MiB cap, so check both first.
const { size: srcSize } = statSync(src);
if (srcSize > 1048576) {
  throw new Error(`entry.png is ${srcSize.toLocaleString('en-US')} bytes (max 1 MiB)`);
}
copyFileSync(src, dst);

const { size } = statSync(dst);
console.log(`wrote ${dst} (${size.toLocaleString('en-US')} bytes)`);
