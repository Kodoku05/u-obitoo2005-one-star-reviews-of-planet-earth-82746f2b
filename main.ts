// Earth's cheek-biting design defect gets worse when the injured cheek swells.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'Earth: 1 star. Installed teeth inside my cheeks with no safety guard. Bit myself at lunch; the swelling has helpfully moved more cheek into range.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
