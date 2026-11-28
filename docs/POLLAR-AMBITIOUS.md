# Pollar, the ambitious version

> **Update (Nov 28):** Pollar cash-out does not cover Ghana, so the "Cash out to cedis" plan below is off. What still stands: Google sign-in, and signed intents as the post-hackathon path.

**Task as asked:** use Pollar more deeply than "Continue with Google".
**Outcome it serves:** a market trader goes from Google sign-in to cedis in their MoMo wallet and back, without learning crypto. And we win the Pollar track honestly.

**The hard fact everything rests on:** Pollar's Google (custodial) Solana wallets can only make Pollar's own moves: send, swap, earn, card funding, ramps. They cannot sign our program's instructions (checked in @pollar/core 0.12.0 and 0.12.1-rc.31, Nov 28). Phantom stays the signer of the loan unless we change that (see Depth).

## 1. Altitude: the goal beyond the goal

Not "add a Pollar button". The aim is **Notch as the credit layer, Pollar as the money rails**:

| Step | Today | With Pollar |
|---|---|---|
| Sign up | Install Phantom, switch on Testnet mode | Continue with Google |
| Get a limit | Phantom signs a message | Same (Phantom), later Pollar (see Depth) |
| Borrow | USDC sits in Phantom | USDC goes on to a Pollar wallet |
| Spend | Nothing | Pollar cash-out to cedis, or a Pollar card |
| Repay | Needs USDC in Phantom | Pollar cash-in: cedis to USDC, then repay |
| Lend | Needs USDC from an exchange | Pollar cash-in with a card or bank |

Standing outcome: the number to watch is "minutes from Google sign-in to cash in hand".

## 2. Depth: how a top emerging-markets fintech team would do it

- **Start from the raw rails, not the SDK docs.** Pull Pollar's real route table (`/v3/ramps/routes`), quotes for GHS, KYC levels and limits, fees and settlement times. Today the API refuses us (`ORIGIN_NOT_ALLOWED`): our site isn't on the Pollar key's allowed-origin list.
- **Unreasonable target:** Google sign-in to cedis in MoMo in under 5 minutes, with zero crypto words on screen.
- **Remove Phantom for real (the deep version):** add "signed intents" to the program. The borrower signs a short message (borrow X, repay Y, nonce, expiry), a relayer submits it, and the program checks the ed25519 signature on chain. Any wallet that can sign a message works, including Pollar's, if its Solana embedded wallets can sign messages (unverified: Pollar documents server-side message signing for Stellar only). Program change plus audit: post-hackathon.
- **Outside judges:** a quote from Pollar's API for GHS (does the route exist?), one real devnet run recorded end to end, and the e2e suite.

## 3. Range: other fields

The verb is "getting cash into a trader's hand and back, safely".

- **Mobile-money agent networks (the M-Pesa model):** cash-out only to the MoMo number already pinned to the wallet by the statement. One number, one wallet, one payout account.
- **Payments operations:** reconcile every loan to a payout and every repayment to a cash-in. Pollar order IDs land in the Supabase status table.
- **Red team (fraud analyst):** the classic attack is borrow, cash out at once, and vanish. Counters: the 20% deposit, payout only to the pinned number, a delay on the first cash-out, and the score-based cap.
- **Distribution:** other Pollar apps can read `check_credit`. Notch becomes the credit check any Pollar app can call.

## What is missing

- Access to the Pollar dashboard: allowed origins, and which countries and corridors are on (is Ghana with MoMo there?), plus KYC needs.
- Mainnet: Pollar ramps and bridges are off on devnet ("422 off mainnet" for bridges), so a devnet demo can only show quotes, not move real cedis.
- Whether Pollar's Solana embedded wallets can sign a message (needed for signed intents).
- Time: the deadline is tomorrow.

## Recommended for the hackathon (about half a day)

**"Pollar money rails, demo grade":**
1. Add notch-bureau.onrender.com to the Pollar key's allowed origins (user, in the dashboard).
2. A "Cash out" screen after borrowing: Pollar GHS quote and route, payout locked to the pinned MoMo number, order created on mainnet only (devnet shows the live quote, clearly labelled).
3. An "Add money" button for lenders and for repayment: a Pollar cash-in quote.
4. README and pitch: "Phantom signs the loan. Pollar moves the money in and out. Next: signed intents, so a Google sign-in is the whole wallet."

**Post-hackathon:** signed intents in the program, then drop Phantom as a requirement.

### Rewritten prompt

> Integrate Pollar as Notch's money rails. First pull Pollar's live ramp routes and a GHS quote, using our key from the allowed origin; stop and report if Ghana or MoMo is not supported. Then build: (1) "Cash out" after a borrow, paying out only to the MoMo number pinned to the wallet, with a live quote and mainnet-only orders; (2) "Add money" for lenders and repayment, via Pollar cash-in. Verify with a recorded run and e2e tests. Write up "signed intents" (program-level ed25519 intents plus a relayer) as the post-hackathon path to Google-only borrowing.
