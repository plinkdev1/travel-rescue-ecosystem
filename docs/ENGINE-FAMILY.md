# The on-demand engine family — capabilities on demand

Travel Rescue is one instance of a broader capability: building **multi-sided, on-demand marketplace
platforms**. Rather than thinking in verticals, we think in **engine types** — defined by *fulfilment
topology + transaction lifecycle*. A new vertical inside a known engine is a fast re-skin; a new engine
type is a bespoke build on the same proven stack (real-time backend, white-label, regulated payment rails,
RBAC, i18n).

This document is a **capabilities menu for B2B clients** — what we can deliver under a development
contract. (It is intentionally a capabilities overview, not an internal build playbook.)

## The engines

| Engine | The defining trait | Representative verticals |
|---|---|---|
| **Rental & custody** _(Travel Rescue)_ | the thing returns — deposits, return, condition, reverse logistics | luggage / gear / tool / bike / car / fashion rental |
| **Booking & reservation** | time-slot & capacity inventory; no live movement | stays, appointments, coworking/spaces, classes, tickets |
| **Delivery / last-mile commerce** | merchant catalog + courier + customer (3-sided) | food, grocery, pharmacy, retail same-day |
| **On-demand dispatch** | real-time matching + live movement + dynamic pricing | ride-hailing, courier-now, roadside, mobile pros |
| **Services / quote-&-job** | labour; instant-book or request-for-quote + milestones | home services, trades, tutoring, field services |
| **P2P listings & commerce** | peer-listed supply + discovery/search + escrow + trust | resale, peer rental, niche marketplaces |

## What carries across every engine

- One **real-time backend** (Convex) + typed client.
- **White-label** theming + 16-language i18n.
- **Regulated payment rails** (Stripe Connect / PayPal / Lemon Squeezy MoR) — split payouts, deposits,
  escrow-style flows; the platform never custodies funds.
- **RBAC** + multi-tenant config + Admin console.
- **Lite / Premium** packaging.

## Modifiers (settings, not new engines)

Supply ownership (operated fleet ↔ asset-light providers ↔ pure P2P), time model (instant ↔ scheduled ↔
recurring), pricing (flat ↔ dynamic ↔ auction), B2B vs B2C, subscription billing — these are toggles on an
engine, configured per tenant.

## Engagement

**Lite** (self-serve white-label) for known verticals; **Premium** (done-for-you setup + vertical add-ons
+ privacy/GDPR hardening) for bespoke builds. _Tell us your vertical and we'll map it to an engine._
