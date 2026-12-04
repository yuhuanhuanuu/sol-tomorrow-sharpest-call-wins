import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const entry = 'SOL closes December 5 at $69–$70: dip buyers defend $66 after today’s +1.6% bounce, and a steady BTC tape keeps altcoin flows alive. A daily close below $64.50 invalidates the call.';
const length = [...entry].length;
if (length < 1 || length > 300 || !entry.trim() || Buffer.from(entry, 'utf8').toString('utf8') !== entry) {
  throw new Error('Entry must be valid UTF-8 text of 1–300 nonblank characters');
}

const outputPath = process.argv[2] ?? '/output/entry.txt';
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, 'utf8');
