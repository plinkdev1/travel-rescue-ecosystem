# Distribution manifest — latest versions

Snapshot date: **2026-06-14**. This hub carries the **full source of every repo** under [`repos/`](repos/)
(including each app's **`docs/SETUP.md`** B2B setup guide; dependencies + build artifacts excluded — run
install per repo), a **per-app screenshot tour** in [`gallery/`](gallery/), the cross-cutting docs in
[`docs/`](docs/), and a brandable [`marketing/onepager.html`](marketing/onepager.html).

| Repo | Version | Role |
|---|---|---|
| `travel-rescue-customer` | **0.29.3** | Canonical — Expo customer app **+ Convex backend** (87 tests green) |
| `travel-rescue-admin` | **0.11.2** | Next.js admin & merchant console (Next 15.5.19) |
| `travel-rescue-partner` | **0.6.3** | Expo agent / spot / host app |
| `travel-rescue-servicer` | **0.5.3** | Expo maintenance app |
| `travel-rescue-driver` | **0.5.3** | Expo courier app |
| `travel-rescue-website` | **0.3.1** | Brandable marketing landing site (hero · pricing · coverage · CTA) |
| `travel-rescue-operator-toolkit` | **0.2.1** | B2B client toolkit SPA (revenue · data · handbook · theme studio) |
| `travel-rescue-internal-ops` | **0.3.1** | Creators' internal ops console — full SPA (insights · health · settlements · release · incident) |
| `travel-rescue-ecosystem` | **0.5.2** | This hub (full-source distribution bundle) |

**Dependency security: 0 advisories across every repo.** SPAs on Vite 8; admin on Next 15.5.19; the Expo apps
carry pnpm overrides (`@xmldom/xmldom`, `tar`, `postcss`, `esbuild`, `vite`, `uuid@11`). `uuid@11` was verified
via a real Expo web export + a headless runtime smoke test before adoption.

All repos are brand-clean (no third-party trademarks). The customer repo owns the shared Convex backend the
other apps consume.
