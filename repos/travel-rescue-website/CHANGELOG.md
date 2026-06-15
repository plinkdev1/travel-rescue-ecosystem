# Changelog

All notable changes to **Travel Rescue — Website**. Format follows
[Keep a Changelog](https://keepachangelog.com/); versioning is [SemVer](https://semver.org/).

## [0.5.0] — 2026-06-15

Licensing & ownership: proprietary **LICENSE** (vendor-retained IP + perpetual client license), **docs/OWNERSHIP.md** handover statement, and a README “Ownership & license” section. Placeholders ([Developer]/[Client]) to fill at handover.

## [0.4.0] — 2026-06-15

Revision v2 — Phase R11: walkthrough video (`docs/videos/website-walkthrough.webm`) + README section.

## [0.3.1] — 2026-06-14

Phase H — dependency security pass.

### Changed
- Dependency security pass — Vite 8 + @vitejs/plugin-react 6. **0 advisories**; build clean.

## [0.3.0] — 2026-06-14

Bigger, more conversion-focused landing — closer to a best-in-class marketplace site.

### Added
- **Hero**: a ★ rating chip ("4.9/5 from 100,000s of rescued travellers") and a row of **trust chips**
  (free cancellation · deposit protected · one-way returns · 24/7).
- **"As featured in" press strip** (brand-clean placeholder outlets).
- **Kit tiers / pricing section** — Essentials / Comfort / Premium, every item listed, "Most popular"
  highlight, per-tier CTA (the `#kits` nav target).
- **Coverage stats band** (points · cities · median pickup · one-way returns).
- **Closing call-to-action band** before the footer.
- Sticky-nav shadow + polish. All new copy/data is config-driven in `src/branding.config.ts`
  (`ratingLine`, `trustChips`, `press`, `kitTiers`, `coverage`, `finalCta`). Typecheck + build clean.

## [0.2.1] — 2026-06-14

README upgraded with shields badges + an embedded screenshot/gallery section + tightened content (matches the ecosystem repo standard).

## [0.2.0] — 2026-06-14

Marketing site upgraded to match a best-in-class luggage-marketplace layout.

### Added / Changed
- Reworked into a full conversion landing page: **search hero** (location + dates + CTA), **trust-metrics
  row**, **live reviews** strip, how-it-works, **delivery callout**, **app-download** section, **value-pillars
  grid**, **brand-clean comparison table**, host/partner band, **city directory by region**, FAQ, and a rich
  multi-column footer. All copy/data still config-driven in `src/branding.config.ts`. Builds clean.

## [0.1.0] — 2026-06-14

Initial brandable marketing site.

### Added
- Full landing page (Vite + React + TS + Tailwind): sticky nav, gradient hero with stats, how-it-works,
  kit-tier pricing cards, **host/partner** section (incl. phone-less walk-in story), city coverage grid,
  FAQ, footer.
- **Config-driven** — all copy + data in `src/branding.config.ts`; colours in `tailwind.config.js`. Rebrand
  the whole site from one file.
- Original, brand-clean design — no third-party logos/screenshots/trademarks.
