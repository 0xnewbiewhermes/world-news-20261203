// Deterministic Node 22 entrypoint for news-image-20261203.
// Copies the verified 1024x1024 world news broadsheet (entry.png) to MAKEFUN_OUTPUT_DIR or /output.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1048576;
const MAX_DIM = 1024;

interface ImageHeader {
  format: 'PNG' | 'JPEG';
  width: number;
  height: number;
}

function inspectImageHeader(buf: Buffer): ImageHeader | null {
  if (
    buf.length >= 24 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf.subarray(12, 16).toString('ascii') === 'IHDR'
  ) {
    return {
      format: 'PNG',
      width: buf.readUInt32BE(16),
      height: buf.readUInt32BE(20),
    };
  }
  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    let offset = 2;
    while (offset + 9 <= buf.length && buf[offset] === 0xff) {
      const marker = buf[offset + 1]!;
      if (marker === 0xff) {
        offset += 1;
      } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
        offset += 2;
      } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return {
          format: 'JPEG',
          width: buf.readUInt16BE(offset + 7),
          height: buf.readUInt16BE(offset + 5),
        };
      } else if (marker === 0xd9 || marker === 0xda) {
        return null;
      } else {
        offset += 2 + buf.readUInt16BE(offset + 2);
      }
    }
  }
  return null;
}

function main(): void {
  const repoDir = import.meta.dirname;
  const sourcePath = join(repoDir, 'entry.png');
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const destPath = join(outDir, 'entry.png');

  mkdirSync(outDir, { recursive: true });
  copyFileSync(sourcePath, destPath);

  const sizeBytes = statSync(destPath).size;
  const raw = readFileSync(destPath);
  const header = inspectImageHeader(raw);

  if (!header) {
    throw new Error(`Invalid image format at ${destPath}`);
  }
  if (sizeBytes > MAX_BYTES) {
    throw new Error(`Image exceeds 1 MiB cap: ${sizeBytes} bytes`);
  }
  if (header.width > MAX_DIM || header.height > MAX_DIM || header.width < 1 || header.height < 1) {
    throw new Error(`Image dimensions out of bounds: ${header.width}x${header.height}`);
  }
}

main();
