# Business model (operator-tunable)

Every commercial lever is configured in the **Admin console** at runtime — no redeploys.

## Revenue streams

| Stream | How it works | Tuned in |
|---|---|---|
| **Rental** | per-day price × days × quantity, per tier | Admin → Catalogue / Fees |
| **Refundable deposit** | authorize/hold → release on return → capture on damage | Admin → Reservations (deposit lifecycle) |
| **Platform commission** | bps of rental retained after provider payouts | Admin → Fees & payouts |
| **Multi-party payouts** | handler · returner · delivery · pickup · storage · servicer · host cuts (bps or flat) | Admin → Fees & payouts |
| **Subscriptions** | recurring plans (traveller + provider tiers) | Admin → Monetization |
| **Discount codes** | percent / fixed, redemption caps, expiry | Admin → Monetization |
| **Referrals** | referrer/referee credit | Admin → Monetization |
| **Sponsored items / brand share** | brands pay for placement; revenue share back to brand | Admin → Brand portal |
| **Host walk-in (P2P)** | renting-spot hosts rent to walk-ins; host earns handler/returner cut, platform nets commission | Fee engine |

## Packaging (white-label B2B)

- **Lite** — self-serve white-label: fork, set theme + keys, operate. Best for known verticals.
- **Premium** — done-for-you setup, data import, configuration, vertical add-ons, privacy/GDPR hardening.
- **On-demand verticals** — new rental/custody verticals are fast re-skins; other engine types
  (booking, delivery, dispatch, services, P2P) are bespoke builds on the same stack — see
  [`ENGINE-FAMILY.md`](ENGINE-FAMILY.md).

## Why the fee engine matters

A single pure module computes the customer's price **and** the split across every party. Change a rate in
Admin → the customer quote, provider earnings and the payout ledger all move together. No drift between
what the customer pays, what providers earn, and what the platform keeps.
