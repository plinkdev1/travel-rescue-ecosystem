# Distribution manifest — latest versions

Snapshot date: **2026-06-15** (Revision v2 — see [`docs/REVISION-V2.md`](docs/REVISION-V2.md)). This hub carries
the **full source of every repo** under [`repos/`](repos/) (including each app's **`docs/SETUP.md`** B2B setup
guide; dependencies + build artifacts excluded — run install per repo), a **per-app screenshot tour** in
[`gallery/`](gallery/), the cross-cutting docs in [`docs/`](docs/), and a brandable
[`marketing/onepager.html`](marketing/onepager.html).

| Repo | Version | Role |
|---|---|---|
| `travel-rescue-customer` | **0.39.0** | Canonical — Expo customer app **+ Convex backend** (130 tests green) |
| `travel-rescue-admin` | **0.12.0** | Next.js admin & merchant console (v2: nodes · catalogue · custody · claims · deployment) |
| `travel-rescue-partner` | **0.7.0** | Expo node-operator app (sealed dispense/receive · trusted assemble/QC) |
| `travel-rescue-servicer` | **0.6.0** | Expo QC-inspector app (open sealed returns · pass/fail) |
| `travel-rescue-driver` | **0.6.0** | Expo sealed-custody courier app |
| `travel-rescue-website` | **0.3.1** | Brandable marketing landing site (hero · pricing · coverage · CTA) |
| `travel-rescue-operator-toolkit` | **0.2.1** | B2B client toolkit SPA (revenue · data · handbook · theme studio) |
| `travel-rescue-internal-ops` | **0.3.1** | Creators' internal ops console — full SPA (insights · health · settlements · release · incident) |
| `travel-rescue-ecosystem` | **0.6.0** | This hub (full-source distribution bundle) |

**Dependency security: 0 advisories across every repo.** SPAs on Vite 8; admin on Next 15.5.19; the Expo apps
carry pnpm overrides (`@xmldom/xmldom`, `tar`, `postcss`, `esbuild`, `vite`, `uuid@11`). `uuid@11` was verified
via a real Expo web export + a headless runtime smoke test before adoption.

All repos are brand-clean (no third-party trademarks). The customer repo owns the shared Convex backend the
other apps consume.
