// Pitch Your Company to an AI Investor (Node 22, standard library only).
// Writes the whole pitch exchange to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "Recall Shelf. Every night I match official food-recall notices against a small grocer's inventory list and send a shelf-by-shelf pull list before opening, so recalled lots leave the shelf the same morning.\nPrice: $29 per store per month, first month free, cancel any time\nThe Investor, 68 out of 100 so far: Which grocer's inventory export have you already seen, and does its lot-number column match what the recall e-mails print?\nI answered: None yet, and I will not pretend otherwise. Recall e-mails print brand, product, size and lot in free text; store exports vary, so I match on all four, not lot alone, and flag any partial match for a human check before opening. The first ten trials exist to map each store's columns; until a store's format is mapped, uncertain items come off the shelf. That is the service.\nThe Investor, 84 out of 100: Flagging uncertain lots and pulling anything doubtful is the right instinct, and the honest answer about the columns helps.";

if (entry.length > 1000) {
  throw new Error(`entry must be at most 1000 characters (got ${entry.length})`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
console.log(`Recall Shelf exchange: ${entry.length}/1000 characters, written to entry.txt`);
