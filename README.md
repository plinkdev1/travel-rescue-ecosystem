<div align="center">

# 🧳 Travel Rescue — the on-demand travel rescue-kit platform

**A complete, white-label, multi-sided marketplace.** When a traveller loses access to their
belongings, they rent a pre-packed emergency **rescue kit** from a nearby point (or have it
delivered), use it, and return it — anywhere in the world.

`Expo + React Native` · `Next.js` · `Convex (real-time)` · `Lemon Squeezy MoR · Stripe · PayPal`
· `16 languages (RTL)` · `100% white-label` · `Proprietary`

![Apps](https://img.shields.io/badge/apps-8%20repos-4F46E5)
![Backend](https://img.shields.io/badge/backend-Convex-4F46E5)
![Tests](https://img.shields.io/badge/backend%20tests-130%20passing-1E8A5F)
![i18n](https://img.shields.io/badge/i18n-16%20languages-7A5AF8)
![Payments](https://img.shields.io/badge/payments-single%20active%20provider-FFC233)
![White-label](https://img.shields.io/badge/white--label-runtime-7A5AF8)
![License](https://img.shields.io/badge/license-Proprietary-16161A)

_This repo is the **ecosystem bundle** — it carries the **full source of every repo** under [`repos/`](repos/),
a **per-app screenshot tour** in [`gallery/`](gallery/), and this map of the whole product family._

_Now on **Revision v2** — a node + trust model with a sealed custody chain and modular rent/keep pricing.
See **[`docs/REVISION-V2.md`](docs/REVISION-V2.md)**._

</div>

---

## 🎥 Video walkthroughs

Real screen recordings of each app's main flows (`.webm` — committed in each repo under `docs/videos/`, mirrored
here under `repos/<repo>/docs/videos/`). GitHub shows a **View raw** download for `.webm`; click through to play.
_Host them on YouTube/Loom and paste links in the Hosted column for inline players._

| App | What it shows | File | Hosted |
|---|---|---|---|
| **Customer** | Build-your-kit (rent/keep + buyout, protection) · custody & seal trail | [webm](repos/travel-rescue-customer/docs/videos/customer-walkthrough.webm) | _(add)_ |
| **Admin** | Nodes & trust · catalogue/pricing · custody audit · protection claims · deployment flags | [webm](repos/travel-rescue-admin/docs/videos/admin-walkthrough.webm) | _(add)_ |
| **Partner** | Node-operator station — sealed dispense/receive + never-open rule | [webm](repos/travel-rescue-partner/docs/videos/partner-walkthrough.webm) | _(add)_ |
| **Servicer** | QC inspector — open sealed returns → pass/fail | [webm](repos/travel-rescue-servicer/docs/videos/servicer-walkthrough.webm) | _(add)_ |
| **Driver** | Sealed-custody courier — never-open + seal-intact gate | [webm](repos/travel-rescue-driver/docs/videos/driver-walkthrough.webm) | _(add)_ |
| **Website** | Marketing scroll — hero → pricing → CTA | [webm](repos/travel-rescue-website/docs/videos/website-walkthrough.webm) | _(add)_ |
| **Operator toolkit** | Revenue / data / handbook / theme studio | [webm](repos/travel-rescue-operator-toolkit/docs/videos/toolkit-walkthrough.webm) | _(add)_ |
| **Internal ops** | Insights / health / settlements / release / incident | [webm](repos/travel-rescue-internal-ops/docs/videos/internalops-walkthrough.webm) | _(add)_ |

---

## Product tour — every surface

A representative set per app. Each repo carries its **full** screenshot set under `repos/<repo>/docs/screenshots/`.

### 🧳 Customer app — _browse → book → pay → track → rate · 16 languages (RTL)_

|  |  |  |  |
|:--:|:--:|:--:|:--:|
| <img src="./gallery/customer-home.png" width="195" alt="Home / map" /> | <img src="./gallery/customer-spot.png" width="195" alt="Rescue point detail" /> | <img src="./gallery/customer-dates.png" width="195" alt="Pick dates" /> | <img src="./gallery/customer-booking.png" width="195" alt="Booking review" /> |
| <img src="./gallery/customer-track.png" width="195" alt="Live tracking" /> | <img src="./gallery/customer-rate.png" width="195" alt="Rate & review" /> | <img src="./gallery/customer-notifications.png" width="195" alt="Notifications" /> | <img src="./gallery/customer-languages.png" width="195" alt="16 languages (RTL)" /> |

### 🖥️ Admin & Merchant console — _KPIs · payments · fees · white-label · brand portal_

<p>
<img src="./gallery/admin-overview.png" width="260" alt="Overview KPIs" /> <img src="./gallery/admin-reservations.png" width="260" alt="Reservations" /> <img src="./gallery/admin-payments.png" width="260" alt="Payments — single active provider" /> <img src="./gallery/admin-fees.png" width="260" alt="Fees & payouts" /> <img src="./gallery/admin-white-label.png" width="260" alt="White-label editor" /> <img src="./gallery/admin-brand.png" width="260" alt="Brand portal" />
</p>

### 🏪 Partner app — _agents · spots · renting-spot **hosts** (walk-in)_

<p>
<img src="./gallery/partner-queue.png" width="140" alt="Job queue" /> <img src="./gallery/partner-job.png" width="140" alt="QR handover/return" /> <img src="./gallery/partner-walkin.png" width="140" alt="Host rent-to-a-walk-in" />
</p>

### 🧼 Servicer app — _inspect returned kits · quality outcome · earnings_

<p>
<img src="./gallery/servicer-queue.png" width="140" alt="Inspection queue" /> <img src="./gallery/servicer-job.png" width="140" alt="Quality outcome" /> <img src="./gallery/servicer-earnings.png" width="140" alt="Earnings" />
</p>

### 🚚 Driver app — _delivery/pickup legs · navigate (Maps/Waze) · per-leg earnings_

<p>
<img src="./gallery/driver-queue.png" width="140" alt="Available legs" /> <img src="./gallery/driver-leg.png" width="140" alt="Leg detail / navigate" /> <img src="./gallery/driver-earnings.png" width="140" alt="Per-leg earnings" />
</p>

### 🌐 Marketing website — _brandable landing site (hero · pricing · delivery)_

|  |  |
|:--:|:--:|
| <img src="./gallery/website-hero.png" width="400" alt="Hero — rating, search & trust chips" /> | <img src="./gallery/website-kits.png" width="400" alt="Kit tiers & pricing" /> |
| <img src="./gallery/website-how.png" width="400" alt="How it works" /> | <img src="./gallery/website-delivery.png" width="400" alt="Delivery callout" /> |

### 🧰 Operator toolkit (B2B clients) — _plan revenue · import data · generate handbook · brand it_

|  |  |
|:--:|:--:|
| <img src="./gallery/toolkit-revenue.png" width="400" alt="Revenue estimator" /> | <img src="./gallery/toolkit-data.png" width="400" alt="Data importer" /> |
| <img src="./gallery/toolkit-handbook.png" width="400" alt="Ops handbook generator" /> | <img src="./gallery/toolkit-theme.png" width="400" alt="Theme studio — white-label" /> |

### 🛠️ Internal ops (creators) — _insights · tenant health · settlements · releases · incidents_

|  |  |  |
|:--:|:--:|:--:|
| <img src="./gallery/internalops-insights.png" width="265" alt="Ops Insights chat" /> | <img src="./gallery/internalops-health.png" width="265" alt="Tenant Health board" /> | <img src="./gallery/internalops-settlements.png" width="265" alt="Settlements split explorer" /> |
| <img src="./gallery/internalops-release.png" width="265" alt="Release Console" /> | <img src="./gallery/internalops-incident.png" width="265" alt="Incident Commander" /> | <img src="./gallery/internalops-providers.png" width="265" alt="Ops Insights — payment providers" /> |

## What this is

Travel Rescue is **one real-time backend** powering a family of role-specific apps. It's built from
day one as a **multi-tenant, white-label B2B product**: a client forks it, sets a theme + a few keys,
and operates their own branded rescue-kit marketplace in days — not months. Every commercial lever
(pricing, fee splits, payouts, subscriptions, discounts, referrals, markets, roles) is **operator-tunable
in the Admin console with no redeploys**.

> **It's the inverse of luggage storage.** Luggage-storage networks use existing local infrastructure
> (cafés, shops, hotels, lockers) to take bags *in*; Travel Rescue uses the same network shape, reversed,
> to hand emergency kits *out* — a credible new vertical and a natural strategic companion to the wider
> luggage-storage category.

## The apps

| App | Surface | Persona | What they do |
|---|---|---|---|
| **Customer** | Expo (iOS/Android/web) | Travellers | Browse map, choose collect/return point + driver, book, pay, track live, rate, get notified |
| **Admin & Merchant** | Next.js | Operators · brand partners | KPIs, reservations, deposit lifecycle, **multi-party payout ledger**, integrations/keys, payment-provider selector, fees, monetization, markets + geofences, **users/RBAC**, **brand portal**, reviews moderation, white-label editor |
| **Partner** | Expo | Agents · spots · **hosts** | Job queue, accept, QR handover/return, live location, earnings, **"rent to a walk-in" host flow** |
| **Servicer** | Expo | Maintenance | Inspect returned kits, set quality outcome (launder/recycle/dispose/return-to-brand), earnings |
| **Driver** | Expo | Couriers | Available delivery/pickup legs, navigate (Maps/Waze), live broadcast, per-leg earnings |
| **Website** | Vite SPA | Prospects | Brandable marketing landing site |
| **Operator toolkit** | Vite SPA | B2B clients | Plan revenue, import spots data, generate an ops handbook |
| **Internal ops** | Vite SPA | Platform staff | Live insights, tenant health, release control, incident response |

All apps talk to **one Convex backend** (one-backend, many-apps marketplace model). The multi-party
economy, fee engine, auth/sessions, notifications and RBAC are shared — built once, consumed everywhere.

## Architecture

```
                         ┌──────────────────────────────────────────────┐
                         │            Convex backend (canonical)         │
                         │  schema · functions · real-time subscriptions │
                         │  auth/sessions · RBAC (+owner) · notifications │
                         │  pricing · multi-party fee/payout engine      │
                         │  payments adapter (ONE active provider)       │
                         │  integrations key-store (encrypted)           │
                         └───────────────┬──────────────────────────────┘
                                         │  (real-time, typed)
   ┌──────────────┬──────────────┬───────┴───────┬──────────────┬──────────────┐
   ▼              ▼              ▼               ▼              ▼              ▼
 Customer       Admin &        Partner         Servicer       Driver      (website /
 (Expo)         Merchant       (Expo)          (Expo)         (Expo)       toolkit /
                (Next.js)      agents/spots/   maintenance    couriers     internal-ops)
 travellers     operators      hosts
```

White-label theme (colours, type, button shape, logos, splash, favicon) + 16-language catalogues are
read at runtime, so reskinning a tenant reskins **every** app live.

## Built-in business model (operator-tunable, no redeploys)

| Revenue stream | Configured in |
|---|---|
| Rental + refundable deposit (Merchant of Record) | Admin → Payments |
| **Multi-party fee splits** — handler · returner · delivery · pickup · storage · servicer · host · platform · brand | Admin → Fees & payouts |
| Subscriptions · discount codes · referrals | Admin → Monetization |
| Sponsored items / brand revenue share | Admin → Brand portal |
| Host walk-in (P2P) commission | Fee engine (host = handler/returner) |

**Exactly one payment provider is active per tenant** (structurally enforced — no duplicate payouts).
Lemon Squeezy is the default Merchant of Record; Stripe / PayPal are optional. With no live key the whole
loop runs in clearly-labelled **test mode**, so development is never blocked.

## 🌍 The "lost phone too" play — renting-spot hosts

A traveller can lose their phone along with everything else. So **any short-stay host** (a renting-spot
host partner) can rent a kit to a **walk-in** right from their own front desk — no app, no phone on the
traveller's side. The host drives the rental and hands over a pickup code; they earn the standard
handler/returner cut. One percent of the world's short-stay hosts signed up = rescue points nearly
everywhere.

## On-demand engine family — what we can build on demand

Travel Rescue is one engine in a broader family of **multi-sided, on-demand marketplace platforms**.
The same stack, white-label model and operator console extend — **on demand, under a development
contract** — to other engine types. We think in *engines*, not verticals, so a new vertical in a
known engine is a fast re-skin, and a new engine expands what a client can launch:

| Engine | What changes | Example verticals |
|---|---|---|
| **Rental & custody** _(this platform)_ | the item returns: deposits, return, condition, reverse logistics | luggage/gear/tool/bike/car/fashion rental |
| **Booking & reservation** | calendar/slot yield + capacity (no custody) | stays, appointments, spaces, classes, tickets |
| **Delivery / last-mile** | merchant catalog + courier + 3-way split | food, grocery, pharmacy, retail same-day |
| **On-demand dispatch** | real-time matching + live movement + surge | ride-hailing, courier-now, roadside, "pro now" |
| **Services / quote-&-job** | RFQ/bidding + job lifecycle + escrow + vetting | home services, trades, field services |
| **P2P listings & commerce** | discovery/search + peer supply + escrow + trust | resale, peer rental, marketplaces |

Engagements are offered in **Lite** (self-serve white-label) and **Premium** (done-for-you setup +
vertical add-ons) tiers. _Talk to us about your vertical._

## Trust, safety & compliance

- **RBAC everywhere** — least-privilege roles (incl. an `owner` superadmin); every privileged action is
  enforced server-side. **No self-signup** — accounts are provisioned by an admin/owner.
- **Keys never in code** — all third-party credentials live encrypted in the Admin Integrations store,
  read server-side only.
- **Regulated rails** — payments + deposits + payouts ride Stripe Connect / PayPal / Lemon Squeezy (MoR).
  The platform never custodies funds itself.
- **Privacy by design / GDPR-ready** — location is sensitive personal data; privacy-first handling is part
  of the Premium tier (DPO-led).

## Repositories

**This bundle contains the full source of every repo** under [`repos/`](repos/) — clone-and-run, not just
links. Latest versions are tracked in [`VERSIONS.md`](VERSIONS.md); the per-app screenshot tour is in
[`gallery/`](gallery/). (Dependencies + build artifacts are excluded; run `npm install` / `pnpm install`
per repo.)

| Repo | Version | Role |
|---|---|---|
| `travel-rescue-customer` | 0.29.3 | **Canonical** — Expo customer app **+ the Convex backend** + shared packages |
| `travel-rescue-admin` | 0.11.2 | Next.js admin & merchant console |
| `travel-rescue-partner` | 0.6.3 | Expo agent / spot / host app |
| `travel-rescue-servicer` | 0.5.3 | Expo maintenance app |
| `travel-rescue-driver` | 0.5.3 | Expo courier app |
| `travel-rescue-website` | 0.3.1 | Brandable marketing landing site (hero · pricing · coverage · CTA) |
| `travel-rescue-operator-toolkit` | 0.2.1 | B2B client toolkit (revenue · data · handbook · theme studio) |
| `travel-rescue-internal-ops` | 0.3.1 | Creators' internal ops console — full SPA (insights · health · settlements · release · incident) |

## Documentation map

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — backend, data model, real-time, the single-provider rule
- [`docs/BUSINESS-MODEL.md`](docs/BUSINESS-MODEL.md) — revenue streams + where each is tuned
- [`docs/WHITE-LABEL.md`](docs/WHITE-LABEL.md) — theming, i18n, per-tenant config, rebrand checklist
- [`docs/ENGINE-FAMILY.md`](docs/ENGINE-FAMILY.md) — the on-demand engine family + what's available on demand
- [`docs/LAUNCH-PLAYBOOK.md`](docs/LAUNCH-PLAYBOOK.md) — the **30/60/90-day** operator launch plan
- [`marketing/onepager.html`](marketing/onepager.html) — a **brandable marketing one-pager** (self-contained HTML; open or print to PDF)
- [`VERSIONS.md`](VERSIONS.md) — distribution manifest · [`repos/`](repos/) — **full source of every repo** · [`gallery/`](gallery/) — per-app screenshot tour

## Sales & launch kit

A brandable **marketing one-pager** ([`marketing/onepager.html`](marketing/onepager.html) — self-contained, no
build; open in a browser or print to PDF) and a **30/60/90-day launch playbook**
([`docs/LAUNCH-PLAYBOOK.md`](docs/LAUNCH-PLAYBOOK.md)) that takes a tenant from provisioning to a scaling,
multi-city marketplace — each step mapped to the Admin tab / app / toolkit that does the job.

<img src="./gallery/marketing-onepager.png" width="520" alt="Brandable marketing one-pager" />

## Status & roadmap

**distribution bundle — aggregate snapshot** (v0.8.1). Part of the Travel Rescue ecosystem — the full, canonical status register (what's shipped ecosystem-wide and the standards/hardening backlog) lives in **`travel-rescue-customer/ROADMAP.md`**.

- **Shipped here:** the full source of every repo under `repos/`, the screenshot gallery, walkthrough videos, and the B2B docs (setup + launch playbook + marketing one-pager).
- **Ahead (tracked centrally):** real auth, real payment capture, native mobile builds, and the trust/safety/compliance + testing/docs hardening backlog; refreshed per release.

## FAQ

**Is this production-ready?** It's a complete, demoable platform PoC with a real backend and 80+ tests;
go-live needs the client's own keys (payments/maps/email/push) entered in Admin — no code changes.
**Can we rebrand it?** Yes — theme + name + locales + assets are per-tenant config; reskinning is the
default path. **Can you build us a different marketplace (delivery / booking / ride-hailing)?** Yes — see
the engine family above; that's the core of what we do.

## License

Proprietary — © 2026. No third-party trademarks are used; all sample brands are fictional stand-ins.

## 📄 Ownership & license

Proprietary software. Intellectual property is **retained by [Developer]**; **[Client]** holds a
**perpetual license** to run, modify, and deploy it (see [`LICENSE`](LICENSE)). Your deployment, data,
keys, and branding are yours. The builder's involvement ends at handover; ongoing support is a separate,
optional contract. Full statement: [`docs/OWNERSHIP.md`](docs/OWNERSHIP.md).
