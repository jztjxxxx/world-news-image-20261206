// News-image entry (Node 22, standard library only): the image is the
// entry.png beside this file, and the program copies it to /output/entry.png.
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, statSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
const dst = join(outDir, 'entry.png');

copyFileSync(src, dst);

// Local gate self-check: PNG, at most 1 MiB and 1024x1024. The sealed gate
// re-checks the whole file, so this is a smoke test only.
const buf = readFileSync(src);
const size = statSync(src).size;
const isPng = buf.length >= 24 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
const width = isPng ? buf.readUInt32BE(16) : 0;
const height = isPng ? buf.readUInt32BE(20) : 0;
const problems = [];
if (!isPng) problems.push('not a PNG');
if (size > 1048576) problems.push(`too big: ${size} bytes`);
if (width > 1024 || height > 1024) problems.push(`too large: ${width}x${height}`);
if (problems.length) {
  for (const p of problems) console.error(`gate: ${p}`);
  process.exitCode = 1;
} else {
  console.log(`copied entry.png (${size} bytes, ${width}x${height}) to ${dst}`);
}
