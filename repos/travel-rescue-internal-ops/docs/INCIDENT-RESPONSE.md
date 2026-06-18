# Incident response

## Severities
- **SEV1** — platform down / payments failing broadly / data exposure. Page immediately.
- **SEV2** — a region or app degraded; deposits/payouts stuck. Respond < 30 min.
- **SEV3** — isolated bug, single tenant/provider. Next business day.

## The 5-step loop
1. **Detect** — alerting, support spike, provider report, payment-failure rate.
2. **Contain** — pause the affected tenant/region/provider/reservation; flip status comms.
3. **Communicate** — notify affected customers (in-app + email); post status; set expectations.
4. **Resolve & record** — fix; refund/credit if warranted; log in **Admin → Audit log**.
5. **Review** — postmortem within 48h (timeline, root cause, action items).

## Comms templates
- *Customer (delay):* "We hit a temporary issue affecting [area]. Your reservation is safe; we'll update you within [X]."
- *Provider (pause):* "We've paused [capability] in [region] while we resolve an issue. No action needed; payouts unaffected."

## Money-specific
- **Stuck deposit** — confirm provider state; release/capture via Admin; never hand-edit ledger.
- **Suspected duplicate payout** — verify the single-active-provider invariant first (it should make this impossible).
- **Dispute** — move reservation to `disputed`; require evidence (photos + servicer inspection) before capture.

## Data/privacy incident
Treat as SEV1. Contain access, assess scope (location data is sensitive), follow GDPR breach-notification
timelines, involve the DPO.
