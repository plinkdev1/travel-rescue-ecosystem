# Internal dashboards (spec)

Metrics we track to run the business. All derive from the Convex backend (reservations, payments, payouts,
reviews, users) — no new pipeline required for v1; later, stream to a warehouse.

## Growth
- **GMV** — Σ rental value by period/region.
- **Reservations** — count, by status funnel (`pending_payment → confirmed → active → returned → completed`).
- **Conversion** — quote → confirmed.
- **Active regions / spots / hosts** — coverage; low-coverage alerts.

## Revenue (mirrors the fee engine)
- **Platform net** — commission retained after provider payouts.
- **By stream** — commission · delivery · subscriptions · sponsored.
- **Take rate** — platform net ÷ GMV.

## Marketplace health
- **Utilization** — kits out ÷ kits available.
- **Provider earnings** — payout ledger by role (handler/returner/delivery/pickup/storage/servicer/host).
- **Ratings** — avg by subject type (spot/driver/servicer); flagged-review rate.
- **Deposit lifecycle** — held / released / captured; dispute rate.

## Reliability / trust
- **Payment failure rate** by provider; webhook lag.
- **Time-to-handover / time-to-deliver**.
- **Support** — volume, first-response time, reopen rate.

## Per-tenant (white-label)
Every metric is filterable by tenant; the Admin "Overview" already surfaces the headline set per tenant.
