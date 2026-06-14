# Changelog

All notable changes to **Travel Rescue — Driver**. Format follows
[Keep a Changelog](https://keepachangelog.com/); versioning is [SemVer](https://semver.org/).

## [0.5.3] — 2026-06-14

Phase H — dependency pass (zeroed).

### Changed
- Added uuid override (>=11.1.1) — Expo tree now **0 advisories** (verified via web-export Metro bundle on the shared Expo SDK).

## [0.5.2] — 2026-06-14

Phase H — dependency security pass.

### Changed
- pnpm overrides (@xmldom/xmldom, tar, postcss, esbuild). 15→2 advisories (residual: uuid, an Expo-tree transitive only fixed by a breaking uuid@11 major).

## [0.5.1] — 2026-06-14

Phase H — B2B setup guide.

### Added
- **`docs/SETUP.md`** — dispatch standup guide (point at backend → provision drivers with RBAC +
  capabilities + vehicle → capability-gated legs → navigate → complete → payout → deploy) +
  **`.env.example`** (`EXPO_PUBLIC_CONVEX_URL`). Linked from the README.

## [0.5.0] — 2026-06-14

De-brand to Travel Rescue.

### Changed
- Renamed to **Travel Rescue** across app strings, the 16-locale catalogue, theme, `app.json` and README;
  swept third-party/competitor brand names to generic descriptors; demo email → `@travelrescue.app`.

## [0.4.0] — 2026-06-14

Real session sign-in (Convex Auth groundfloor).

### Added
- A branded **sign-in gate** — one-tap **demo driver** (`auth.signInDemo` role=driver) or **provider email**
  (`auth.signInStaff`, existing accounts only — no self-signup) issues a real session; `useMe()` resolves
  the driver via `auth.currentUser` (token persisted), falling back to the demo driver pre-sign-in. **Sign
  out** from Settings invalidates the session server-side. Queue / leg / earnings / notifications run as the
  signed-in driver.

## [0.3.0] — 2026-06-14

Notifications centre.

### Added
- A **Notifications** inbox (delivery leg available / payout, with type icons, unread state and time-ago)
  plus a **header bell with an unread badge** — backed by `notifications.*` against the canonical backend.
  Mark-one / mark-all read.

## [0.2.0] — 2026-06-13

i18n — 16 languages (vendored `@rebound/i18n`) + a language switcher in Settings; available-legs /
earnings / settings titles translate live. Locale persists per device.

## [0.1.0] — 2026-06-13

First live driver app (Phase 11) against the canonical Convex backend.

### Added
- Expo + Expo Router + RN-Web app, white-labelled from `tenants.theme`; demo-mode driver.
- Onboarding (content-driven), **available legs** queue (delivery + return pickup), **leg detail**
  with accept + complete (state-machine validated), **Navigate via Google Maps/Waze**, **live
  location broadcast** + Leaflet/OSM map, and chat with the traveller; **earnings** (per-leg
  payouts), settings (Maps/Waze).
- Backed by `driver.*` (legQueue/getLeg/acceptLeg/completeLeg/earnings) in the canonical repo.
