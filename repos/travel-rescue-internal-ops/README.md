<div align="center">

# 🛠️ Travel Rescue — Internal Ops

**The creators' staff console for running the whole platform** — chat with live platform data, watch tenant
health, model settlements, cut releases, and command incidents. One app, five tools.

![Type](https://img.shields.io/badge/type-internal%20console-16161A)
![Stack](https://img.shields.io/badge/stack-Vite%20%2B%20React%20%2B%20TS-000020)
![Styling](https://img.shields.io/badge/styling-Tailwind-38BDF8)
![Audience](https://img.shields.io/badge/audience-INTERNAL%20staff-9A2C2C)
![Runs](https://img.shields.io/badge/runs-100%25%20client--side-1E8A5F)
![White-label](https://img.shields.io/badge/white--label-1%20config%20file-7A5AF8)
![License](https://img.shields.io/badge/license-Proprietary-16161A)

_Internal &amp; confidential — for the platform operator, not clients. The **client-facing** equivalent is the
separate **[`rebound-operator-toolkit`](https://github.com/plinkdev1/rebound-operator-toolkit)**._

</div>

---

## Screenshots

#### 💬 Ops Insights — _ask the platform anything, get cited live numbers_
<img src="./docs/screenshots/01-insights.png" width="860" alt="Ops Insights — chat answering GMV, net, take-rate and tenant risk with cited numbers" />

#### 🩺 Tenant Health — _GMV, take-rate, SLA and risk for every tenant_
<img src="./docs/screenshots/02-tenant-health.png" width="860" alt="Tenant Health — totals strip, needs-attention alerts, and a per-tenant board with health scores" />

#### 💸 Settlements — _model the multi-party split of any rental_
<img src="./docs/screenshots/03-settlements.png" width="860" alt="Settlements — multi-party split explorer mirroring the backend fee engine" />

#### 🚀 Release Console — _the version matrix, checklist, CHANGELOG and git commands_
<img src="./docs/screenshots/04-release.png" width="860" alt="Release Console — repo + bump selector generating a checklist, CHANGELOG entry and git commands" />

#### 🛟 Incident Commander — _classify severity, run the response, draft comms + postmortem_
<img src="./docs/screenshots/05-incident.png" width="860" alt="Incident Commander — severity classifier with response runbook, comms draft and postmortem scaffold" />

## What this is

A standalone, **no-backend** SPA the platform team uses to operate the entire Travel Rescue ecosystem from one
place. It runs entirely in the browser (deploy `dist/` behind staff SSO/VPN) and is fully functional offline
against a built-in metrics snapshot — point it at a live, staff-gated metrics endpoint to drive the data tools
from real numbers.

## The five tools

| Tool | What it does | Data |
|---|---|---|
| **💬 Ops Insights** | Ask in plain language — _"what's our take rate?"_, _"which tenant is at risk?"_, _"is anyone running two payment providers?"_ — and get an answer with cited per-tenant numbers. Deterministic intent matching, no data leaves the page. | live snapshot · sample fallback |
| **🩺 Tenant Health** | Multi-tenant board: GMV, platform net, blended take-rate, active reservations, SLA, rating, deposit disputes, incidents and onboarded supply → a composite **health score** with a _needs-attention_ list. | live snapshot · sample fallback |
| **💸 Settlements** | Model the multi-party split of any rental — handler · returner · delivery · pickup · storage · servicer · platform — with a live breakdown bar, share table and take-rate. A faithful mirror of the backend fee engine (`lib/fees.ts`); shows the single-provider rule. | client-side |
| **🚀 Release Console** | Pick a repo + bump (patch/minor/major) → the next version, the full **per-push checklist**, a ready **CHANGELOG entry**, and the exact **git commands**. Includes the live version matrix of all 9 repos. | client-side |
| **🛟 Incident Commander** | Classify severity from impact × scope (SEV1–3), then generate the **response runbook**, a **status/comms draft**, and a **postmortem scaffold** (download as Markdown). | client-side |

## Run

```bash
npm install
npm run dev        # http://localhost:5310
npm run build      # static SPA → dist/  (deploy behind staff access)
npm run typecheck  # tsc --noEmit
```

## Live data (optional)

The data tools read a `Snapshot` (see [`src/lib/platformData.ts`](src/lib/platformData.ts) for the exact shape).
**Point it at the live backend** — the customer repo exposes `metrics.opsSnapshot`, which returns this shape from
real numbers (per-tenant GMV, take rate, reservations, SLA, rating, disputes, supply). Just set the deployment URL:

```bash
# .env  — the running Convex deployment (local dev default shown)
VITE_CONVEX_URL=http://127.0.0.1:3210
```

The console then loads **live data** (clearly badged). A legacy REST endpoint is also supported
(`VITE_METRICS_URL=https://…` returning the same JSON). With neither set, it uses the built-in sample snapshot —
clearly labelled, never broken.

### 🔒 Securing it before production

`metrics.opsSnapshot` is a **public aggregate read** in the PoC (no auth) so this no-login console can use it.
It returns business aggregates only — **no PII** — but it is competitively sensitive. **Before exposing any
real deployment publicly:**

1. **Gate the query** in the backend (`packages/backend/convex/metrics.ts`) — either
   **(a)** add an `actorUserId`/`token` arg + `requireActor(ctx, actorUserId, PERMISSIONS.ANALYTICS_READ)` once
   this console has staff sign-in, or **(b)** require a shared `token` arg matched against a server secret (then
   send it from a `VITE_OPS_TOKEN` env here); **and**
2. **Host this console privately** — VPN / SSO / IP allowlist. Never put it on a public URL as-is.

Until then, only run it against a local or access-controlled deployment. (Also tracked in
`rebound-customer/docs/SETUP.md` §7/§9.)

## White-label (≈10 minutes)

1. Edit **`src/branding.config.ts`** — product name, app name, tagline, support email, monogram/logo.
2. Match the brand colours in **`tailwind.config.js`**.
3. Drop a logo in **`public/`** and set `logoSrc`.

## How it fits the ecosystem

One Convex backend powers the whole product family; this console is how **we** run it.

| Surface | Repo | Owns |
|---|---|---|
| Backend (canonical) | `rebound-customer` (`packages/backend`) | Convex schema, functions, auth, fees, payments adapter |
| Customer app | `rebound-customer` | traveller Expo app |
| Admin / Merchant | `rebound-admin` | operator + brand console |
| Partner / Servicer / Driver | `rebound-{partner,servicer,driver}` | provider apps |
| Marketing | `rebound-website` | brandable landing site |
| **B2B toolkit (clients)** | `rebound-operator-toolkit` | client revenue/import/handbook — the public twin of this repo |
| **Internal ops (us)** | `rebound-internal-ops` | **this app** |
| Hub | `rebound-ecosystem` | full-source distribution bundle |

## Operating principles

1. **One active payment provider per tenant** — never two (duplicate-payout risk). Enforced in code; surfaced in Tenant Health.
2. **Keys live in Admin → Integrations**, encrypted — never in code, chat, or this repo.
3. **We never custody funds** — payments/deposits/payouts ride Stripe Connect / PayPal / Lemon Squeezy (MoR).
4. **Accounts are provisioned** (no self-signup); least-privilege RBAC; `owner` is the tenant superadmin.
5. **Privacy by design** — location is sensitive personal data; honour data-subject requests fast.

## Documentation map (deeper runbooks)

The console operationalises these; the long-form references live under [`docs/`](docs/):

- [`docs/RELEASE-PROCESS.md`](docs/RELEASE-PROCESS.md) · [`docs/RUNBOOKS.md`](docs/RUNBOOKS.md)
- [`docs/INCIDENT-RESPONSE.md`](docs/INCIDENT-RESPONSE.md) · [`docs/ON-CALL.md`](docs/ON-CALL.md)
- [`docs/INTERNAL-DASHBOARDS.md`](docs/INTERNAL-DASHBOARDS.md) · [`docs/SUPPORT-SOPS.md`](docs/SUPPORT-SOPS.md) · [`docs/SECURITY-ACCESS.md`](docs/SECURITY-ACCESS.md)

## Status & roadmap

**creator ops console — complete; live metrics wired** (v0.5.2). Part of the Travel Rescue ecosystem — the full, canonical status register (what's shipped ecosystem-wide and the standards/hardening backlog) lives in **`rebound-customer/ROADMAP.md`**.

- **Shipped here:** ops insights, tenant health, settlements, release console, incident commander; **live metrics** from the backend `metrics.opsSnapshot` (set `VITE_CONVEX_URL`), with a sample fallback.
- **Ahead (tracked centrally):** real auth, real payment capture, native mobile builds, and the trust/safety/compliance + testing/docs hardening backlog; plus a **staff auth gate** on the metrics endpoint and an optional AI Insights chat (per-source RBAC).

## License

Proprietary &amp; confidential — © 2026. Internal use only. No third-party trademarks; sample tenants are fictional.

## 🎥 Walkthrough

A screen recording of the main flows is committed at
[`docs/videos/internalops-walkthrough.webm`](docs/videos/internalops-walkthrough.webm) (560K). GitHub shows a **View raw**
download for `.webm` files — click through to download and play. _(Optional: host it on YouTube/Loom and paste the
link in the table below for an inline player.)_

| Demo | What it shows | Hosted |
|---|---|---|
| **Internal ops console** | Internal ops — insights / health / settlements / release / incident tools | _(add link)_ |

## 📄 Ownership & license

Proprietary software. Intellectual property is **retained by [Developer]**; **[Client]** holds a
**perpetual license** to run, modify, and deploy it (see [`LICENSE`](LICENSE)). Your deployment, data,
keys, and branding are yours. The builder's involvement ends at handover; ongoing support is a separate,
optional contract. Full statement: [`docs/OWNERSHIP.md`](docs/OWNERSHIP.md).
