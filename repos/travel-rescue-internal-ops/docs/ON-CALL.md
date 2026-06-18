# On-call

## Rotation
- Weekly primary + secondary. Handover note every Monday (open incidents, watch-items, recent deploys).

## What to watch
- **Backend health** — Convex deployment up; function error rate; subscription latency.
- **Payments** — charge/deposit failure rate by provider; webhook lag.
- **Fulfilment** — reservations stuck in `pending_payment` or `dispatched`; provider coverage per active region.
- **Support signal** — inbound spike = early incident signal.

## Paging
- SEV1 pages primary immediately; if no ack in 10 min, secondary, then lead.
- SEV2 during business hours; off-hours only if customer-money or safety is involved.

## Golden rules
- Stabilise first, root-cause later. Communicate early. Never hand-edit the payments/payout ledger.
- After any page: short note in the incident log, even if self-resolved.
