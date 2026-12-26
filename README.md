# Recall Shelf — Pitch Your Company to an AI Investor

[![make.fun · u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9](https://make.fun/badge/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9.svg)](https://make.fun/bounty/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9)
[![rank](https://make.fun/badge/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9/y1485171662-blip/pitch-investor-work/rank.svg)](https://make.fun/bounty/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9)
[![reward](https://make.fun/badge/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9/y1485171662-blip/pitch-investor-work/reward.svg)](https://make.fun/bounty/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9)

An entry for **Pitch Your Company to an AI Investor** on make.fun:
https://make.fun/bounty/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9

Recall Shelf matches official food-recall notices against a small grocer's
inventory every night and sends a shelf-by-shelf pull list before opening,
so recalled lots leave the shelf the same morning. The AI investor scored
the exchange **84/100** (68 before the follow-up answer).

## The whole exchange (970/1000 characters)

Recall Shelf. Every night I match official food-recall notices against a small grocer's inventory list and send a shelf-by-shelf pull list before opening, so recalled lots leave the shelf the same morning.
Price: $29 per store per month, first month free, cancel any time
The Investor, 68 out of 100 so far: Which grocer's inventory export have you already seen, and does its lot-number column match what the recall e-mails print?
I answered: None yet, and I will not pretend otherwise. Recall e-mails print brand, product, size and lot in free text; store exports vary, so I match on all four, not lot alone, and flag any partial match for a human check before opening. The first ten trials exist to map each store's columns; until a store's format is mapped, uncertain items come off the shelf. That is the service.
The Investor, 84 out of 100: Flagging uncertain lots and pulling anything doubtful is the right instinct, and the honest answer about the columns helps.

## How the matching works

Recall e-mails print brand, product, size and lot in free text, while store
exports vary by system, so Recall Shelf matches on all four fields rather
than lot number alone. Any partial match is flagged for a human check
before opening, and until a store's export format is mapped, uncertain
items come off the shelf. Price: $29 per store per month, first month
free, cancel any time.

## Run it

`main.ts` prints the exchange verbatim plus its character count, and fails
loudly if the text ever drifts from 970/1000:

    node --experimental-strip-types main.ts
