# Taking any statement from any provider

> Design notes, not built yet. Known catch in idea 1: statements leave out today, so a reference payment adds a day of waiting. Shared statements are limited instead by the one-number-per-wallet lock, the 20% deposit and the on-chain default mark; reused statements are already refused (email dedupe and the identity lock).

There are three problems today, and each is solved per provider:

1. **Who sent it?** A list of trusted DKIM senders. A new bank means a code change.
2. **What does it say?** Rules (regex) written for each layout. A new layout breaks them.
3. **Whose is it?** We trust the "To" line. MTN doesn't sign it, so a copy can be replayed.

Each problem needs one universal answer, not a longer list of providers.

## 1. Whose is it: a reference payment, not the "To" line (fixes the gap for everyone)

Before asking for a statement, Notch shows the user a code made from their wallet, e.g. `NB7Q2`, and a tiny amount, e.g. GHS 0.37. The user makes ONE small payment with that code in the reference or narration field: MoMo "reference", bank transfer "narration", any provider. The money can go back to themselves or to a Notch collection number.

Any statement requested after that contains the code. The sealed server checks:
- the code matches this wallet;
- the payment date is after the code was issued;
- the payment comes from the account the statement describes.

A stolen or forwarded copy of someone else's statement can't contain YOUR code, because the code didn't exist when it was made.

- Works for direct email, forward-as-attachment, .eml upload and PDF upload alike, so the "To" line stops mattering.
- It is how banks already verify accounts ("penny test" / micro-deposit).
- It costs the user one tiny transfer and one extra step.

## 2. Who sent it: trust tiers, not one allow-list

| Tier | Proof | Limit cap |
|---|---|---|
| A | DKIM from a known financial domain (today's list) | full |
| B | DKIM from any domain + a reference payment found + balances reconcile (see 3) | reduced, e.g. 50% |
| C | Signed PDF: the bank's PDF digital signature (many banks sign statements), checked against the signer certificate chain | full, once the chain is trusted |
| D | zkTLS proof from the bank's own website or app (Reclaim, Opacity, zkPass): proves the data came over TLS from bank.com, with no bank cooperation needed | full |

An unknown bank still gets a (smaller) limit on day one instead of a refusal, and the list grows from real use, not code changes.

## 3. What does it say: a reader that doesn't need a template, plus maths that can't be faked

- **Reader:** a language model extracts rows (date, amount, direction, balance, reference) from any layout. To keep the privacy promise it must run inside an attested confidential-GPU endpoint (Phala confidential AI, Tinfoil). The code path exists already (`enclave/src/llm-extract.js`, now off). The model is untrusted: its output is only a proposal.
- **Validator (universal, no regex):** the extracted rows must reconcile. Opening balance + credits − debits = closing balance, row by row, and every amount must appear literally in the document. A model mistake or an edited PDF breaks the arithmetic and is refused.
- Today's rules stay as a fast path for MTN, and as a cross-check.

## What to build first

1. Reference payment (closes the replay gap for every route, small build).
2. Balance reconciliation validator (makes any reader safe).
3. Tier B (any DKIM domain at a reduced cap) + attested LLM reader.
4. Later: signed-PDF tier, then zkTLS.
