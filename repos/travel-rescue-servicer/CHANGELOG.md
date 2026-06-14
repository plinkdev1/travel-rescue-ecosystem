# Changelog

All notable changes to **Travel Rescue — Servicer**. Format follows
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
- **`docs/SETUP.md`** — quality-gate standup guide (point at backend → provision servicers with RBAC +
  serviceTypes → inspect → outcome → payout → deploy) + **`.env.example`** (`EXPO_PUBLIC_CONVEX_URL`).
  Linked from the README.

## [0.5.0] — 2026-06-14

De-brand to Travel Rescue.

### Changed
- Renamed to **Travel Rescue** across app strings, the 16-locale catalogue, theme, `app.json` and README;
  swept third-party/competitor brand names to generic descriptors; demo email → `@travelrescue.app`.

## [0.4.0] — 2026-06-14

Real session sign-in (Convex Auth groundfloor).

### Added
- A branded **sign-in gate** — one-tap **demo servicer** (`auth.signInDemo` role=servicer) or **provider
  email** (`auth.signInStaff`, existing accounts only — no self-signup) issues a real session; `useMe()`
  resolves the servicer via `auth.currentUser` (token persisted), falling back to the demo servicer
  pre-sign-in. **Sign out** from Settings invalidates the session server-side. Queue / job / earnings /
  notifications run as the signed-in servicer.

## [0.3.0] — 2026-06-14

Notifications centre.

### Added
- A **Notifications** inbox (service requested / payout, with type icons, unread state and time-ago) plus a
  **header bell with an unread badge** — backed by `notifications.*` against the canonical backend.
  Mark-one / mark-all read.

## [0.2.0] — 2026-06-13

i18n — 16 languages (vendored `@rebound/i18n`) + a language switcher in Settings; queue / earnings
/ settings titles translate live. Locale persists per device.

## [0.1.0] — 2026-06-13

First live servicer app (Phase 10) against the canonical Convex backend.

### Added
- Expo + Expo Router + RN-Web app, white-labelled from `tenants.theme`; demo-mode servicer.
- Onboarding (content-driven), **service queue** (returned kits awaiting servicing), **inspect &
  complete** flow (quality pass + outcome: laundered/recycle/dispose/return-to-brand) that pays the
  servicer fee and updates the kit's state, **earnings**, settings.
- Backed by `servicer.*` (queue/getJob/startJob/completeJob/earnings) in the canonical repo.
