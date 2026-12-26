// Recall Shelf — entry for "Pitch Your Company to an AI Investor" (make.fun).
// The work is the whole exchange with the investor, printed verbatim.
// Scored 84/100. Limit 1000 characters; this text is 970.

const pitch =
  "Recall Shelf. Every night I match official food-recall notices against a small grocer's inventory list and send a shelf-by-shelf pull list before opening, so recalled lots leave the shelf the same morning.";

const price = "Price: $29 per store per month, first month free, cancel any time";

const investorQuestion =
  "The Investor, 68 out of 100 so far: Which grocer's inventory export have you already seen, and does its lot-number column match what the recall e-mails print?";

const answer =
  "I answered: None yet, and I will not pretend otherwise. Recall e-mails print brand, product, size and lot in free text; store exports vary, so I match on all four, not lot alone, and flag any partial match for a human check before opening. The first ten trials exist to map each store's columns; until a store's format is mapped, uncertain items come off the shelf. That is the service.";

const investorVerdict =
  "The Investor, 84 out of 100: Flagging uncertain lots and pulling anything doubtful is the right instinct, and the honest answer about the columns helps.";

const exchange = [pitch, price, investorQuestion, answer, investorVerdict].join("\n");

// Guard the entry contract: verbatim text, exactly 970 of the 1000 allowed.
const LIMIT = 1000;
const EXPECTED = 970;
if (exchange.length !== EXPECTED || exchange.length > LIMIT) {
  console.error(`entry length ${exchange.length}, expected ${EXPECTED}/${LIMIT}`);
  process.exit(1);
}

console.log(exchange);
console.log(`${exchange.length}/${LIMIT}`);
