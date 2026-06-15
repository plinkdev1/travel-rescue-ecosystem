# Changelog

All notable changes to **Travel Rescue — Internal Ops**. Format follows
[Keep a Changelog](https://keepachangelog.com/); versioning is [SemVer](https://semver.org/).

## [0.5.0] — 2026-06-15

Licensing & ownership: proprietary **LICENSE** (vendor-retained IP + perpetual client license), **docs/OWNERSHIP.md** handover statement, and a README “Ownership & license” section. Placeholders ([Developer]/[Client]) to fill at handover.

## [0.4.0] — 2026-06-15

Revision v2 — Phase R11: walkthrough video (`docs/videos/internalops-walkthrough.webm`) + README section.

## [0.3.1] — 2026-06-14

Phase H — dependency security pass.

### Changed
- Dependency security pass — Vite 8 + @vitejs/plugin-react 6. **0 advisories**; build clean.

## [0.3.0] — 2026-06-14

### Added — a fifth tool: 💸 Settlements
- **Settlements** — model the multi-party split of any rental (handler · returner · delivery · pickup ·
  storage · servicer · platform) with a live breakdown bar, share table and take-rate. A faithful mirror of
  the backend fee engine (`packages/backend/convex/lib/fees.ts`); reinforces the single-provider rule and
  the renting-spot-host (handler+returner) economics. New `src/lib/settlements.ts`.
- Refreshed the screenshot set (now 5 tools).

## [0.2.0] — 2026-06-14

### Changed — rebuilt as a full application (was docs-only)

Internal Ops is now a real **Vite + React + TS + Tailwind SPA**, not a documentation shell. Four functional,
client-side tools in one staff console:

- **💬 Ops Insights** — plain-language Q&A over a live/sample metrics snapshot, answering with cited per-tenant
  numbers (GMV, net, take-rate, health, incidents, SLA, payment providers, supply). Deterministic, offline-capable.
- **🩺 Tenant Health** — multi-tenant board with a composite health score, a needs-attention list, GMV bars and
  the single-payment-provider check.
- **🚀 Release Console** — repo + semver bump → next version, the per-push checklist, a CHANGELOG entry, the exact
  git commands, and the full 9-repo version matrix.
- **🛟 Incident Commander** — severity classifier (impact × scope → SEV1–3), response runbook, status/comms draft,
  and a downloadable postmortem scaffold.

### Added
- Optional **live metrics** via `VITE_METRICS_URL` (reads the `PlatformSnapshot` shape; falls back to the built-in
  sample, clearly labelled).
- White-label via `src/branding.config.ts` + `tailwind.config.js`; dark staff console shell with an
  INTERNAL/confidential treatment.
- Screenshot gallery in the README; the seven long-form runbooks remain under `docs/` as deeper reference.

## [0.1.1] — 2026-06-14

README badges + tidy (docs-only seed).

## [0.1.0] — 2026-06-14

Initial seed — operations docs + runbooks.
