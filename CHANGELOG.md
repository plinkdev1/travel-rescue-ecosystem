# Changelog

All notable changes to **Travel Rescue — Ecosystem hub**. Format follows
[Keep a Changelog](https://keepachangelog.com/); versioning is [SemVer](https://semver.org/).

## [0.9.0] — 2026-06-17

Four product features across the white-label ecosystem (the canonical source) — backend **and** UI, brand-clean:

- **Cancellation billing (pay-for-days-used):** cancelling charges only the days consumed up to cancellation (original discount pro-rated), refunds the remaining days + Kit Protection, releases the deposit hold, and restores wallet credit on the waived days.
- **Driver gig pay (full model):** base + €0.90/km distance + 20% urgency surge, floored at a €7/leg minimum guarantee, funded by a €6 customer delivery fee; customer **tips** route straight to the driver. Driver app shows the earnings breakdown.
- **Referral & earn:** referee gets €10 wallet credit on redeem; referrer earns €10 when the referee's first reservation completes (idempotent). Customer "Refer & earn" card wired.
- **White-label catalogue authoring + optional/seasonal packages:** Admin can create/edit tiers, compose them, register brands, and sell paid **add-ons & seasonal packages** (time-windowed, tier-scoped, brand-sponsored). A 4th "Luxury" tier + demo add-ons are seeded; the customer checkout has an add-on picker.

`travel-rescue-customer` backend: **180 tests green, typecheck clean**. customer/admin/partner pushed to GitHub (`claude/funny-pascal-w7i21n`); every repo is brand-clean — no foreign brand strings in source or docs.

## [0.8.0] — 2026-06-15

Licensing & ownership across the bundle: root **LICENSE** + **docs/OWNERSHIP.md** + README section, and **re-vendored `repos/`** so every embedded repo carries its LICENSE/OWNERSHIP and the standardized driver/servicer galleries.

## [0.7.0] — 2026-06-15

Revision v2 — Phase R11: video walkthroughs for all 8 apps (table in README + `repos/*/docs/videos/`).

## [0.6.0] — 2026-06-15

Revision v2 — Phase R11: ecosystem refresh.

### Added
- **`docs/REVISION-V2.md`** — the ecosystem-level map of the revision: node + trust tiers, the sealed custody
  chain, modular rent/keep pricing, Kit Protection (discretionary guarantee, never insurance), deployment
  shapes/feature flags, and what each surface does in v2.

### Changed
- **`VERSIONS.md`** + README test badge refreshed to the current versions (customer 0.39.0 · admin 0.12.0 ·
  partner 0.7.0 · servicer 0.6.0 · driver 0.6.0) and **130 backend tests**.

## [0.5.2] — 2026-06-14

Phase H — dependency pass complete (**0 advisories everywhere**).

### Changed
- Re-vendored all 8 repos with the **`uuid@11` override** applied to the Expo apps — **every repo now reports
  0 advisories**. `uuid@11` was verified via a real Expo web export + a headless runtime smoke test (0 uuid/
  module errors). Refreshed `VERSIONS.md` + the repositories table (customer 0.29.3, partner 0.6.3, servicer/
  driver 0.5.3).

## [0.5.1] — 2026-06-14

Phase H — refreshed bundle (setup guides + dependency security pass).

### Changed
- **Re-vendored all 8 repos** at their latest versions, now including each app's new **`docs/SETUP.md`** B2B
  setup guide and the **dependency-security** fixes (Vite 8 on the SPAs → 0 advisories; Next 15.5.19 on admin
  → 0 advisories; pnpm overrides across the Expo tree → 19/15 → 2 each). Refreshed `VERSIONS.md` + the
  repositories table.

## [0.5.0] — 2026-06-14

Phase H (start) — sales & launch kit.

### Added
- **`docs/LAUNCH-PLAYBOOK.md`** — a comprehensive **30/60/90-day** operator launch playbook (Day-0 provisioning
  → prove the loop → density/fulfilment → scale/monetize), each step mapped to the Admin tab / app / toolkit.
- **`marketing/onepager.html`** — a **brandable, self-contained** marketing one-pager (inline CSS, CSS-variable
  theming, print-to-PDF ready; brand-clean). Linked from the README with a rendered preview in `gallery/`.

## [0.4.3] — 2026-06-14

Picked up the upgraded website + operator-toolkit.

### Changed
- **Re-vendored `repos/travel-rescue-website` (v0.3.0)** — hero rating + trust chips, press strip, kit-tiers
  pricing, coverage band, closing CTA — and **`repos/travel-rescue-operator-toolkit` (v0.2.0)** — added the
  **Theme Studio** white-label tool.
- Gallery: website is now a 2×2 grid (hero · pricing · how · delivery); toolkit is a 2×2 grid incl. Theme
  Studio. Refreshed `VERSIONS.md` + the repositories table.

## [0.4.2] — 2026-06-14

Fuller, grid-aligned gallery + the upgraded internal-ops app.

### Changed
- **Customer tour → 8 shots in a 4×2 grid** and **Internal ops → 6 shots in a 3×2 grid**, both as markdown
  tables so the rows are always full (no half-empty wrap). Added customer "pick dates" + "notifications";
  added internal-ops "settlements" + a second Ops Insights state.
- **Re-vendored `repos/travel-rescue-internal-ops` at v0.3.0** — now a five-tool console (added the
  **💸 Settlements** multi-party split explorer). Refreshed `VERSIONS.md` + the repositories table.

## [0.4.1] — 2026-06-14

Gallery rendering fix.

### Fixed
- The **Product tour** now renders each app's screenshots as a **horizontal row** (images were stacking
  vertically — each `<img>` is now on one line inside a `<p>`, the layout the dogid-ecosystem README uses).

## [0.4.0] — 2026-06-14

Re-bundled with the full internal-ops application + a reorganized, **per-app** gallery.

### Changed
- **`gallery/` is now organized per app** — each surface has its own clearly-named set (`customer-*`,
  `admin-*`, `partner-*`, `servicer-*`, `driver-*`, `website-*`, `toolkit-*`, `internalops-*`), and the
  README presents them as a per-app **Product tour** instead of one mixed grid (the old generic hero images
  are gone).
- **`repos/travel-rescue-internal-ops` re-vendored as the full application** — a Vite + React + TS + Tailwind
  SPA (Ops Insights · Tenant Health · Release Console · Incident Commander), replacing the docs-only shell.
- Refreshed `VERSIONS.md` + the repositories table (internal-ops 0.2.0, website 0.2.1, operator-toolkit 0.1.1).

## [0.3.1] — 2026-06-14

Refreshed bundle + richer new-repo READMEs.

### Changed
- Re-snapshotted `repos/` with the upgraded website (v0.2.1), operator-toolkit (v0.1.1) and internal-ops
  (v0.1.1) READMEs (now carrying shields badges + embedded galleries). Hub README gained badges + an
  embedded gallery. App-repo screenshot sets stay in their own repos (kept the bundle lean + downloadable).

## [0.3.0] — 2026-06-14

Complete distribution bundle — full source of every repo.

### Changed
- **`repos/` now contains the complete source of all eight repos** (customer+backend, admin, partner,
  servicer, driver, website, operator-toolkit, internal-ops) — not snapshots. Dependencies/build artifacts
  excluded (run install per repo). Replaces the previous `snapshot/` shell.
- Added the new **internal-ops** repo and the upgraded **website** to the bundle; refreshed VERSIONS.md.

## [0.2.0] — 2026-06-14

Distribution snapshot — bundles the whole project.

### Added
- **`VERSIONS.md`** manifest (every repo + current version), **`snapshot/`** (each repo's README + CHANGELOG)
  and **`gallery/`** (a hero image per surface) — so the hub is a true distribution snapshot of the latest
  versions, not just links.
- README: repo table now shows versions, plus a Gallery section. Reflects that the website + operator-toolkit
  repos now exist.

## [0.1.0] — 2026-06-14

Initial ecosystem hub.

### Added
- Showcase-grade `README.md` — what the platform is, the five apps matrix, architecture diagram,
  operator-tunable business model, the "lost phone too" renting-spot-host play, the **on-demand engine
  family** capabilities (rental/booking/delivery/dispatch/services/P2P), trust & compliance, repository
  map, docs map, roadmap snapshot, FAQ.
- `docs/ARCHITECTURE.md`, `docs/BUSINESS-MODEL.md`, `docs/WHITE-LABEL.md`, `docs/ENGINE-FAMILY.md`.
- Brand-clean throughout — no third-party trademarks; sample brands are fictional stand-ins.
