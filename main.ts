// Wordless Standoff: Robot Vacuum vs. One Stubborn Sock
//
// One-image entry for make.fun. The picture lives in this repo as
// entry.png: golden-hour light rakes through venetian blinds
// across a polished wooden floor, where a round robot vacuum has
// circled, stopped, and locked its single glowing amber LED eye
// on the one thing it cannot swallow. Facing it, a short and
// very tense distance away, a single striped sock stands upright
// on its toe all by itself, cuff flopped over like a cowboy hat
// brim, heel jutting out like a planted boot, one loose thread
// curling across the floorboards like a lasso. Between them a
// tumbleweed of dust and lint rolls through the gap, and both
// cast long western-duel shadows toward the camera. Nobody
// blinks. Nobody moves. No text anywhere in the frame.
//
// This program is only the delivery mechanism: it checks that
// entry.png really is a PNG inside the competition gate (at most
// 1 MiB, at most 1024x1024, square), then copies it byte for
// byte into MAKEFUN_OUTPUT_DIR and re-reads the copy to prove
// the judged frame is exactly the shipped frame, every run.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SOURCE = join(HERE, "entry.png");
const TARGET = join(OUT_DIR, "entry.png");

const BYTE_LIMIT = 1_048_576; // 1 MiB
const SIDE_LIMIT = 1024; // pixels, either side
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(reason: string): never {
  throw new Error(`vacuum-sock: ${reason}`);
}

function readSource(): Buffer {
  const bytes = readFileSync(SOURCE);
  if (bytes.length === 0) fail("entry.png is empty");
  if (bytes.length > BYTE_LIMIT) {
    fail(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
  }
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (bytes[i] !== PNG_SIGNATURE[i]) fail("entry.png is not a PNG");
  }
  return bytes;
}

function readDimensions(bytes: Buffer): { width: number; height: number } {
  // The IHDR chunk starts right after the signature; width and
  // height are big-endian uint32 at byte offsets 16 and 20.
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width === 0 || height === 0) {
    fail(`entry.png has no area: ${width}x${height}`);
  }
  if (width > SIDE_LIMIT || height > SIDE_LIMIT) {
    fail(`entry.png is ${width}x${height}, over the 1024x1024 gate`);
  }
  // The brief asks for one square, wordless picture, so a
  // rectangular frame is rejected here rather than discovered
  // by the judges.
  if (width !== height) fail(`entry.png is ${width}x${height}, not square`);
  return { width, height };
}

const picture = readSource();
const { width, height } = readDimensions(picture);

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);

const delivered = statSync(TARGET).size;
if (delivered !== picture.length) {
  fail(`copy truncated: wrote ${delivered} of ${picture.length} bytes`);
}

// Size alone could hide a same-length corruption, so compare the
// delivered bytes against the source before declaring success:
// the frame that gets judged must be the frame that was shipped,
// dust tumbleweed and all.
if (!readFileSync(TARGET).equals(picture)) {
  fail("delivered entry.png differs from the source bytes");
}

// The sock has not moved. Neither has the vacuum. The log line
// says so, in case anyone checks who blinked first.
console.log(
  `standoff held, nobody blinked: entry.png ${width}x${height} ` +
    `(square), ${picture.length} bytes, verified byte for byte`,
);
