// sofa-fluff-denial — Node 22, standard library only, no network.
// One original 1024x1024 picture: a golden retriever sitting proudly
// in the middle of an exploded sofa cushion, white fluff everywhere,
// wearing the calm of a dog who never touched the sofa. The program
// validates the bundled picture against the competition gate (whole
// PNG or JPEG, exactly 1024x1024, at most 1 MiB) and copies it to
// the output directory as entry.png, byte for byte, every run.
//   mkdir -p out && OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576; // gate: at most 1 MiB
const WANT = 1024; // gate: exactly 1024 by 1024 pixels

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.png');

const bytes = readFileSync(source);
const size = imageSize(bytes);
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} gate`);
}
if (size.width !== WANT || size.height !== WANT) {
  throw new Error(`entry.png is ${size.width}x${size.height}, gate wants ${WANT}x${WANT}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);
const sha = createHash('sha256').update(bytes).digest('hex');
console.log(`sofa fluff denial (he never touched it): ${bytes.length} bytes, ${size.width}x${size.height}, sha256 ${sha} -> ${dest}`);

// Read the dimensions from the image header with no dependency: PNG
// keeps them in IHDR (big-endian uint32 at offsets 16 and 20); JPEG
// keeps them in its first SOF0/SOF2 segment (height, then width).
function imageSize(buf: Buffer): { width: number; height: number } {
  if (buf.length >= 24 && buf.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') {
    if (buf.subarray(12, 16).toString('ascii') !== 'IHDR') {
      throw new Error('PNG without an IHDR chunk where one belongs');
    }
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i += 1; continue; }
      const marker = buf[i + 1];
      if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
        i += 2; continue;
      }
      const len = buf.readUInt16BE(i + 2);
      if (marker === 0xc0 || marker === 0xc2) {
        return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
      }
      i += 2 + len;
    }
    throw new Error('JPEG without a start-of-frame segment');
  }
  throw new Error('entry picture is neither PNG nor JPEG');
}
