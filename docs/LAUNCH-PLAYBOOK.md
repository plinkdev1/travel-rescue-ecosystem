# 🚀 Launch Playbook — 30 / 60 / 90 days

A practical, operator-facing plan to take a **white-label Travel Rescue** deployment from zero to a
scaling, multi-city marketplace. It maps each step to the app/tool/Admin tab that does the job. Money is
configured in **minor units**; exactly **one payment provider is active per tenant** (never two).

> **Tooling you'll use:** Admin & Merchant console (operate), **operator-toolkit** (revenue estimator · data
> importer · ops handbook · theme studio), **internal-ops** (insights · tenant health · settlements ·
> release · incident), and the five apps (customer · partner · servicer · driver + the website).

---

## Day 0 — Provision & configure (before you launch)

**Goal:** a fully configured tenant running in clearly-labelled **test mode**, branded as you, ready for real keys.

**Checklist**
- [ ] **Provision the tenant + owner** (no self-signup; the `owner` is the superadmin). Add staff with least-privilege RBAC.
- [ ] **Brand it** — use the operator-toolkit **Theme Studio** to choose colours/monogram/button style, export the `tenants.theme` JSON, paste into **Admin → White-label**. Set locales (16 supported, EN canonical).
- [ ] **Pick ONE payment provider** — **Admin → Payments** (radio: Lemon Squeezy MoR / Stripe / PayPal). This is structurally exclusive; you can't run two.
- [ ] **Enter keys** — **Admin → Integrations** (payments, maps, email/push). Encrypted, server-side only. Never in code. Until a live key is in, the loop runs in test mode.
- [ ] **Markets & geofences** — **Admin → Markets**: define your launch city + service area polygon.
- [ ] **Fees & payouts** — **Admin → Fees & payouts**: set handler / returner / delivery / pickup / storage / servicer splits. Model them first in operator-toolkit **Revenue estimator** + internal-ops **Settlements**.
- [ ] **Seed supply** — import your first rescue points with the operator-toolkit **Data importer** (spreadsheet → import-ready `spots` JSON).
- [ ] **Catalogue** — define kit **tiers** (Essentials / Comfort / Premium) with item-by-item contents + prices + deposit.

**Watch:** theme renders on all apps · provider shows a single active radio · test-mode banners visible.
**Pitfalls:** hard-coding keys (don't) · two providers (impossible by design, but verify) · empty geofence (no inventory shows).

---

## Days 1–30 — Prove the loop (one city)

**Goal:** a real reservation completes end-to-end — **browse → book → pay → pick up → return → deposit released → rate.**

**Checklist**
- [ ] Recruit **5–15 handler spots** (cafés/shops/hotels/lockers) + your first **renting-spot hosts** in one neighbourhood.
- [ ] Onboard spot/host staff on the **Partner app** (job queue, QR handover/return, earnings). Test the **host walk-in** flow (phone-less traveller).
- [ ] Go live: switch the real payment key in **Admin → Integrations**; run 3–5 friendly first bookings.
- [ ] Stand up **support** (target first response < 4h) and **reviews moderation** (Admin → Reviews).
- [ ] Generate your **operator handbook** (operator-toolkit) for daily/weekly/monthly ops.

**Metrics (internal-ops → Tenant Health / Ops Insights):** first 50 reservations · fulfilment SLA ≥ 95% · rating ≥ 4.6 · deposit disputes ≈ 0.
**Pitfalls:** thin coverage (concentrate density, don't spread) · slow returns (pre-agree return points) · unclear deposit policy.

---

## Days 31–60 — Density & fulfilment (delivery + quality)

**Goal:** make it effortless — add delivery, returns logistics and a quality gate; raise coverage.

**Checklist**
- [ ] Recruit **drivers** (Driver app): delivery + return-pickup legs, live location, per-leg earnings. The dispatch model is capability-gated and generalises beyond kits.
- [ ] Recruit **servicers** (Servicer app): inspect returned kits → launder / recycle / dispose / return-to-brand; per-job earnings.
- [ ] Densify: aim for a rescue point within ~10 min of your core area; push **renting-spot hosts** (the "lost phone too" play).
- [ ] **Payouts cadence** — confirm the multi-party ledger reconciles (handler/returner/delivery/pickup/storage/servicer/host/platform). Settle weekly.
- [ ] Tune **fees** as real economics land (model in internal-ops Settlements first).

**Metrics:** delivery share ↑ · median pickup < 20 min · utilisation per kit ↑ · provider ratings ≥ 4.7 · payout accuracy 100%.
**Pitfalls:** driver idle time (batch legs) · kits stuck in `servicing` (staff the queue) · fee over-allocation (Settlements flags it).

---

## Days 61–90 — Scale & monetize (second city + revenue levers)

**Goal:** repeat the playbook in a second market and switch on the monetization levers.

**Checklist**
- [ ] Launch **city #2** using the same Day-0 → Day-30 steps (markets/geofences, supply import, local partners).
- [ ] Turn on **Monetization** (Admin): subscriptions, discount codes, referrals.
- [ ] **Brand portal**: sponsored items / brand revenue-share with suppliers.
- [ ] Onboard **merchant/brand partners**; review the white-label/co-brand options.
- [ ] **Incident readiness** — run an internal-ops **Incident Commander** drill; confirm on-call + comms templates.
- [ ] Set quarterly **KPI targets** (GMV, blended take-rate, net) — track in internal-ops Tenant Health.

**Metrics:** 2 cities live · subscription attach-rate · referral-driven installs · blended take-rate on target · positive contribution per city.
**Pitfalls:** scaling before the loop is healthy (don't) · running two providers (never) · neglecting privacy (location is sensitive personal data — honour data-subject requests fast).

---

## Operating guardrails (every day)

1. **One active payment provider per tenant** — never two (duplicate-payout risk).
2. **Keys in Admin → Integrations**, encrypted — never in code or chat.
3. **We never custody funds** — payments/deposits/payouts ride Stripe Connect / PayPal / Lemon Squeezy (MoR).
4. **Provisioned accounts + least-privilege RBAC** (no self-signup).
5. **Privacy by design / GDPR-ready** — minimal retention, fast data-subject response.

_Adapt freely — this is your starting cadence, not a contract. Indicative timelines; your market may move faster._
