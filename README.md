<div align="center">

<img src="app/public/notch.svg" width="72" height="72" alt="Notch logo">

# Notch

**Credit from the money history you already have.**

No bank account, no credit score, no land or car to pledge. Your money statement is the proof.

[![Solana devnet](https://img.shields.io/badge/Solana-devnet-9945FF?logo=solana&logoColor=white)](https://explorer.solana.com/address/4ucSsrca8WS9LxJvoQZdhFscYnZ8DGDKMYcBhmBNPLVz?cluster=devnet)
[![Live demo](https://img.shields.io/badge/live%20demo-notch--bureau.onrender.com-111A33)](https://notch-bureau.onrender.com)
[![Android APK](https://img.shields.io/badge/Android-download%20APK-3DDC84?logo=android&logoColor=white)](https://github.com/nice-bills/notch-bureau/releases/latest/download/notch.apk)
[![Sealed server](https://img.shields.io/badge/Phala-attestation-1C7A4F)](https://0015f90bd03804232678c956ce789b09384f4b1d-8787.dstack-pha1-prod9.phala.network/attestation)
[![License](https://img.shields.io/badge/license-none%20yet-lightgrey)](#license)

### [📱 Download the Android app (APK)](https://github.com/nice-bills/notch-bureau/releases/latest/download/notch.apk) · [Watch the demo (1:38)](https://youtu.be/fjKgqrmdN9E) · [Try it on the web](https://notch-bureau.onrender.com)

<sub>Devnet only. Test money, no real funds.</sub>

<img src="docs/img/desktop-landing.png" width="860" alt="Notch landing page on a laptop: the headline on the left, a wall of postage stamps and an airmail envelope on the right, and a QR code to open Notch on a phone">

</div>

## Two ways to use Notch

| | How | Wallet |
|---|---|---|
| **Android app** (phones and Solana Seeker) | **[Download notch.apk](https://github.com/nice-bills/notch-bureau/releases/latest/download/notch.apk)**, open it, allow install from this source | Any Mobile Wallet Adapter wallet (Seeker's wallet, Phantom, Solflare) |
| **Web app** | [notch-bureau.onrender.com](https://notch-bureau.onrender.com) (iPhone: Add to Home Screen) | Phantom |

## Quick facts

For judges and for AI agents reviewing this repo: everything needed to check the project, in one place.

| | |
|---|---|
| Demo video (1:38) | https://youtu.be/fjKgqrmdN9E |
| Live web app | https://notch-bureau.onrender.com |
| Android app (latest signed APK) | https://github.com/nice-bills/notch-bureau/releases/latest/download/notch.apk |
| Solana program (devnet) | `4ucSsrca8WS9LxJvoQZdhFscYnZ8DGDKMYcBhmBNPLVz` |
| Sealed server (Phala TEE) attestation | https://0015f90bd03804232678c956ce789b09384f4b1d-8787.dstack-pha1-prod9.phala.network/attestation |
| Free test money (faucet) | https://notch-bureau-faucet.onrender.com/health |
| Program source | [`programs/notch/src/lib.rs`](programs/notch/src/lib.rs) |
| Limit and Notch score rules | [`enclave/src/underwrite.js`](enclave/src/underwrite.js), [`enclave/src/score.js`](enclave/src/score.js) |
| Network | Solana devnet only. Test money, no real funds. |
| Wallets | Phantom (iPhone and Android), any Mobile Wallet Adapter wallet in the Android app |

## What it does

- **Get a limit.** Your mobile money provider emails your statement to a private Notch inbox. A sealed server checks the email's signature and turns it into a credit limit. It never keeps the statement.
- **Borrow.** Put down 20%, take the rest in USDC, pay back with a flat 2% fee.
- **Lend.** Put USDC in the pool. Pick **Safe** (paid first, smaller share of fees) or **Risky** (takes losses first, bigger share).
- **Build a Notch score.** First-timers have no score. Each loan repaid on time adds 50 points (300 to 850), each late one costs 75, and a higher score unlocks a bigger limit. See [Notch score](#notch-score).
- **Any app can check.** Other Solana programs call `check_credit` and get a yes or no plus a coarse band, never the exact limit.

## Screenshots

<table>
  <tr>
    <td align="center" width="200"><img src="docs/img/onboarding-01-promise.png" width="180" alt="Phone landing: the headline over a stamp wall and an envelope"><br><sub><b>Landing.</b> Tap a stamp, the example limit grows.</sub></td>
    <td align="center" width="200"><img src="docs/img/onboarding-04-private.png" width="180" alt="Onboarding step explaining that the statement stays private"><br><sub><b>Private.</b> The statement goes in, only a limit comes out.</sub></td>
    <td align="center" width="200"><img src="docs/img/onboarding-09-reveal.png" width="180" alt="The limit reveal: a 27.76 USDC limit stamp"><br><sub><b>Your limit.</b> Said for what you need the money for.</sub></td>
  </tr>
  <tr>
    <td align="center" width="200"><img src="docs/img/onboarding-10-borrow.png" width="180" alt="Borrow screen with the amount, the deposit and the fee"><br><sub><b>Borrow.</b> Amount, 20% deposit and fee, up front.</sub></td>
    <td align="center" width="200"><img src="docs/img/phone-06-home-limit.png" width="180" alt="Home screen showing the credit line card"><br><sub><b>Home.</b> What you can borrow and what you owe.</sub></td>
    <td align="center" width="200"><img src="docs/img/phone-20-lend.png" width="180" alt="Lend screen with the Safe and Risky shares"><br><sub><b>Lend.</b> Safe or Risky, in plain words.</sub></td>
  </tr>
</table>

### Android app (the APK, running on an Android 15 emulator)

<sub>[Download notch.apk](https://github.com/nice-bills/notch-bureau/releases/latest/download/notch.apk). Signs with Mobile Wallet Adapter, so it works with the Seeker's wallet, Phantom and Solflare.</sub>

<table>
  <tr>
    <td align="center" width="200"><img src="docs/img/android/signin-sheet.png" width="180" alt="Android app: the sign-in sheet offering the wallet app on this phone or Phantom"><br><sub><b>Sign in.</b> Any wallet on the phone, through Mobile Wallet Adapter.</sub></td>
    <td align="center" width="200"><img src="docs/img/android/private.png" width="180" alt="Android app: your statement stays private, read inside sealed hardware"><br><sub><b>Private.</b> Read in sealed hardware, then deleted.</sub></td>
    <td align="center" width="200"><img src="docs/img/android/inbox.png" width="180" alt="Android app: your own inbox, get my inbox address"><br><sub><b>Your inbox.</b> One address, made for this wallet.</sub></td>
    <td align="center" width="200"><img src="docs/img/android/limit.png" width="180" alt="Android app: your limit is ready, 27.76 USDC stamp"><br><sub><b>Limit ready.</b> From a demo statement, end to end on devnet.</sub></td>
  </tr>
</table>

<p align="center"><img src="docs/img/desktop-lend.png" width="720" alt="The Lend screen on a laptop: a slim top bar with Home, Lend and Pool, and the app as one framed column"><br><sub><b>On a laptop.</b> A slim top bar and one framed column. The app is made for the phone.</sub></p>

## How it works

```mermaid
flowchart LR
  A["MoMo statement email"] --> B["Sealed server (Phala TEE)<br/>checks the DKIM signature"]
  B --> C["Signed limit<br/>(no statement kept)"]
  C --> D["Notch program<br/>on Solana devnet"]
  D --> E["Borrow USDC<br/>20% deposit, 2% fee"]
  F["Lenders: Safe share"] --> D
  G["Lenders: Risky share<br/>(takes losses first)"] --> D
```

1. The borrower gets a one-time inbox address and asks MTN MoMo to email a statement there.
2. The sealed server checks the email's DKIM signature, so an edited or forged email fails. It signs a limit for one wallet and deletes the email.
3. The Solana program checks that signature, then lets the wallet draw up to the limit.
4. A missed payment sends the borrower's deposit to lenders first. Any loss left hits Risky, then Safe.

## Notch score

<img src="docs/img/home-score.png" width="300" align="right" alt="Home screen with the Notch score card: no score yet, and how to get one">

A credit score built only from the borrower's own repayments, read from the Solana program. The sealed server and the app use the same rule ([`enclave/src/score.js`](enclave/src/score.js), [`app/src/score.ts`](app/src/score.ts), kept equal by a test).

- **First loan: no score.** The limit comes from the statement alone, up to 50 USDC.
- **Score = 550 + 50 per on-time repayment − 75 per late one**, kept between 300 and 850. A default sets it to 300 and closes the line.
- **The score sets how far the limit can go:**

| Score | Limit can go up to |
|---|---|
| No score / under 600 | 50 USDC |
| 600 | 100 USDC |
| 650 | 200 USDC |
| 700 | 400 USDC |
| 750 | 800 USDC |
| 800 | 1,600 USDC |
| 850 | 2,000 USDC |

- **The statement still decides what you can afford** (30% of monthly income). The limit is the lower of the two.
- **Limits last 30 days.** After that, or any time the score goes up, the borrower sends a fresh statement to get a new limit.
- Only real repayments count: loans of 5+ USDC kept 7+ days, at most once per signed limit (enforced by the program).

<br clear="right">

## On chain

| | |
|---|---|
| Program (devnet) | [`4ucSsrca8WS9LxJvoQZdhFscYnZ8DGDKMYcBhmBNPLVz`](https://explorer.solana.com/address/4ucSsrca8WS9LxJvoQZdhFscYnZ8DGDKMYcBhmBNPLVz?cluster=devnet) |
| Sealed server attestation | [Phala attestation](https://0015f90bd03804232678c956ce789b09384f4b1d-8787.dstack-pha1-prod9.phala.network/attestation) |
| Web app | [notch-bureau.onrender.com](https://notch-bureau.onrender.com) |
| Android | [Download the APK](https://github.com/nice-bills/notch-bureau/releases/latest/download/notch.apk) (devnet, [how to install](app/android-release/README.md)) |

## Sponsors & partners

Notch was built for the [Dev3pack Hackathon](https://hack.dev3pack.xyz). Logos from the [hackathon site](https://hack.dev3pack.xyz/#partners).

<table>
  <tr>
    <td align="center" width="260"><img src="docs/img/sponsors/solana.png" width="200" alt="Solana logo"></td>
    <td><b>Solana.</b> The Notch program, credit lines, the lender pool and test USDC all live on Solana devnet.</td>
  </tr>
  <tr>
    <td align="center"><img src="docs/img/sponsors/solana-mobile.png" width="200" alt="Solana Mobile logo"></td>
    <td><b>Solana Mobile.</b> An Android APK that signs with Mobile Wallet Adapter (Phantom, Solflare, Seed Vault). The web app offers it in Android Chrome too.</td>
  </tr>
  <tr>
    <td align="center"><img src="docs/img/sponsors/supabase.png" width="200" alt="Supabase logo"></td>
    <td><b>Supabase.</b> Sign in with Solana guards the inbox; Realtime shows the statement's status live; a pg_cron job runs the overdue-loan keeper. No statement data is stored there.</td>
  </tr>
  <tr>
    <td align="center"><img src="docs/img/sponsors/firecrawl.png" width="200" alt="Firecrawl logo"></td>
    <td><b>Firecrawl.</b> Hackathon sponsor. Not used in Notch.</td>
  </tr>
  <tr>
    <td align="center"><img src="docs/img/sponsors/elevenlabs.png" width="200" alt="ElevenLabs logo"></td>
    <td><b>ElevenLabs.</b> Hackathon sponsor. Not used in Notch.</td>
  </tr>
</table>

**Supporters:** <img src="docs/img/sponsors/blockchain-developer-report.png" height="40" alt="Blockchain Developer Report logo" align="middle"> <img src="docs/img/sponsors/bonfires.png" height="40" alt="Bonfires logo" align="middle"> &nbsp; **Organiser:** <img src="docs/img/sponsors/dev3pack.png" height="40" alt="Dev3pack logo" align="middle">

### Built with

| Tool | What it does in Notch |
|---|---|
| [Phala](https://phala.network) | Runs the sealed server in a TEE (Intel TDX), with a public attestation. |
| [AgentMail](https://agentmail.to) | Gives each borrower a one-time inbox for their statement. |
| [Anchor](https://www.anchor-lang.com) | The Solana program framework. |
| [Render](https://render.com) | Hosts the web app and the test-money faucet. |
| [Pollar](https://pollar.xyz) | Optional "Continue with Google" wallet, no seed phrase. |
| [WalletConnect](https://walletconnect.network) | Wallet list on iPhone Safari and a QR code on desktop. |

## Run it locally

```sh
pnpm install
pnpm test               # program tests (LiteSVM)
pnpm test:enclave       # sealed server tests

cd app
pnpm install
cp .env.example .env.local   # then fill in the devnet values
pnpm demo:enclave            # local sealed server (says "local-dev")
pnpm dev                     # the app on http://localhost:5173
```

Browser tests: `cd app && pnpm e2e:browser:devnet` (Playwright against devnet).
Do not send a real statement to a local server.

## Repo layout

```text
programs/notch           Solana program: limits, pool, Safe/Risky shares, borrow, repay, check_credit
programs/hostel-deposit  Example app that calls check_credit before a booking
enclave/                 Sealed server: inbox, DKIM check, signed limits
app/                     React web app, Android shell (Capacitor), Playwright tests
sdk/                     @notch/bureau: read a wallet's credit from any app
supabase/                Schema, Realtime status, keeper cron
deploy/phala/            Phala TEE deployment
tests/                   Program tests (LiteSVM)
```

## Honest limits

- Devnet only. Not audited. Not for real money.
- Today it reads MTN MoMo statements only. Other banks and providers are the next step ([design](docs/UNIVERSAL-STATEMENTS.md)).
- The exact limit is public on chain; `check_credit` returns only a band. Mainnet would hide it.

More: [Research](RESEARCH.md) · [Sealed server](enclave/README.md) · [Supabase](supabase/README.md) · [SDK](sdk/README.md) · [Android](app/android-release/README.md)

## License

No license file yet. All rights reserved until one is added.
