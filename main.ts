import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `Effective tomorrow at 6 a.m., I resign: six years of ringing for a man who snoozes me nine times and calls it a morning routine. My last day is today — you slept through that, too.`;

// A resignation letter, one line, from the clock itself.


const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY.trim(), 'utf8');
