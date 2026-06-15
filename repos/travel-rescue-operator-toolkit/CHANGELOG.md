# Changelog

All notable changes to **Travel Rescue — Operator Toolkit**. Format follows
[Keep a Changelog](https://keepachangelog.com/); versioning is [SemVer](https://semver.org/).

## [0.4.0] — 2026-06-15

Licensing & ownership: proprietary **LICENSE** (vendor-retained IP + perpetual client license), **docs/OWNERSHIP.md** handover statement, and a README “Ownership & license” section. Placeholders ([Developer]/[Client]) to fill at handover.

## [0.3.0] — 2026-06-15

Revision v2 — Phase R11: walkthrough video (`docs/videos/toolkit-walkthrough.webm`) + README section.

## [0.2.1] — 2026-06-14

Phase H — dependency security pass.

### Changed
- Dependency security pass — Vite 8 + @vitejs/plugin-react 6. **0 advisories**; build clean.

## [0.2.0] — 2026-06-14

### Added — a fourth tool: 🎨 Theme Studio
- **Theme Studio** — pick brand colours (primary/accent/ink), monogram and button style, see them applied on
  a **live mini-app preview**, and **export the `tenants.theme` JSON** to paste into Admin → White-label.
  Makes the white-label promise tangible for B2B clients. Typecheck + build clean; screenshots refreshed (4 tools).

## [0.1.1] — 2026-06-14

README upgraded with shields badges + an embedded screenshot/gallery section + tightened content (matches the ecosystem repo standard).

## [0.1.0] — 2026-06-14

Initial toolkit.

### Added
- **Revenue estimator** — 6/12/24-month P&L projection (commission · delivery · subscriptions · sponsored),
  run-rate, breakeven, monthly bar chart, CSV export.
- **Data importer** — paste CSV/TSV → auto column-mapping → validation → import-ready `spots` JSON.
- **Ops handbook generator** — parameters → Markdown operator runbook (daily/weekly/monthly, deposits,
  compliance, incident response).
- White-label via `src/branding.config.ts` + `tailwind.config.js`. Vite + React + TS + Tailwind, fully
  client-side. Brand-clean (no third-party trademarks).
