# dLuz Protocol — Whitepaper v2.0 (lean and honest)

> Retiring verifiable carbon removal, by the kilogram, on Base.
> Site: https://www.dluz.cc/ · Code: https://github.com/carloshenmes/dluz-protocol
> Project contact: dluzprotocol@gmail.com
>
> **Status as of December 2026:** testnet only (Base Sepolia), backing
> today is **zero**, no carbon bought or retired yet, external audit
> pending. This document replaces whitepaper v1.0 (February 2026), which
> described a DEX, farming, a token sale and tokenomics that are no longer
> the product. No number here stands without on-chain proof or a linked
> document.

## 1. Problem

Brazil passed the SBCE (Law 15.042/2024), its regulated emissions trading
system: large emitters will report and, in the next phase, reconcile
emissions with credits. Yet there is no simple Brazilian infrastructure to
retire verified carbon removal in small fractions — quality credits trade
in whole tonnes, expensive and bureaucratic. Individuals and small
businesses are left out, and on-chain carbon has no Portuguese-language
distribution in Brazil.

## 2. Solution

dLuz retires verifiable carbon removal **by the kilogram** on Base, with
public on-chain proof.

- **Interim backing: CHAR** (Toucan biochar, Puro.earth-certified, already
  on Base), bought on the market and deposited 1:1 into the CarbonBridge.
  1 dCARBON = 1 t of backed removal, fractionable per kg.
- **Planned service price:** US$0.30/kg against backing cost of roughly
  US$0.20/kg. That is a service margin, not a promise of return to anyone.
- **Real retirement:** retiring is not merely locking CHAR in the bridge.
  The corrected design burns dCARBON and retires the corresponding CHAR
  through **Toucan/Puro's official retirement function**, with a public
  record linking kg, beneficiary and the official retirement hash. The
  exact function and fractional handling will be confirmed against the
  official CHAR contract ABI and validated in the pilot **before** any
  public claim.
- **Declared destination:** Brazilian credits (Amazon/REDD+/national
  biochar) and an SBCE bridge when regulation, methodology and
  partnerships allow. Today there is no Brazilian credit partner and no
  protected area — the site declares 0 ha, no makeup.

## 3. Lean scope

The product is one thing: retiring verifiable removal per kg with real
backing. Everything that promised yield without revenue left the path:

- **Mainnet path:** only `DCarbonToken` + `CarbonBridge`, admin in a Safe
  multisig, deployer MINTER revoked and published.
- **Retired as documented legacy** (`contracts/legacy/`): own DEX, yield
  farming, token sale (DLuzSale) and DEnergyToken. They are not the
  product and must not be used or promoted.
- **DLUZ (governance token): postponed.** There is no sale, presale,
  liquidity pool or return promise. Distributions sketched in older code
  and whitepaper versions (team, marketing, treasury percentages, etc.)
  **were never executed** and are neither an offer nor a commitment. If a
  token ever exists, it will be redesigned with real utility, capped
  supply, multisig, audit and legal opinion — and its allocation,
  including any team percentage with vesting, will be published before,
  not after.

## 4. Status and proof

- Open-source code in this repository; **94 automated tests green**,
  including bridge redemption/accounting and vesting fixes.
- Honest live site: zero backing declared, testnet, external audit
  pending, stated plainly.
- Cheap mainnet pilot designed: buy ~0.1 t of CHAR (~US$25) to prove the
  mechanism end to end, with public hashes. Nothing is bought without the
  builder's explicit decision.
- Solo Brazilian builder (HENMES) with his own Portuguese distribution
  channel.

## 5. Risks and limits (no hidden fine print)

- **Small, illiquid interim backing:** CHAR has low volume and thin
  liquidity; it is pilot proof, not scalable inventory or an appreciation
  bet.
- **No external audit yet:** planned after the pilot, on a frozen minimal
  scope. Do not deposit relevant value before it.
- **Legal open items:** framing of the compensation service, environmental
  claims and any eventual token require Brazilian legal opinion before
  selling to companies or the public.
- **SBCE is a destination, not the present:** regulated-system timelines
  and methodologies may change; nothing sold today is a regulated credit.
- **Initial concentration:** on testnet, keys are the builder's. In the
  mainnet pilot, admin moves to a multisig and the deployer minter is
  revoked publicly — without that, the pilot does not open.

## 6. Milestone roadmap

1. **M1 — Pilot:** Safe multisig, CHAR deposited 1:1, public backing
   dashboard, official Toucan/Puro retirement validated at small scale.
2. **M2 — Real use:** per-kg retirements with on-chain report (wallets,
   kg, official hashes); short legal opinion.
3. **M3 — Trust:** external audit published; scale only after it;
   Brazilian credit partner map toward the SBCE.

## 7. Notice

This document is technical and informational. It is not an investment
offer, promises no return, appreciation or liquidity, and does not replace
legal, accounting or environmental advice. Tokens mentioned are
instruments of the mechanism described; dCARBON represents deposited
backing and its retirement, not equity or profit rights.
