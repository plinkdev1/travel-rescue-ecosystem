<div align="center">

# Travel Rescue — Servicer (Maintenance) App

### Keep rescue kits in circulation — inspect, launder, repair, recycle.

The maintenance side of the Travel Rescue ecosystem: servicers work a queue of **returned kits**,
run the **quality gate**, set the outcome, and earn a fee per completed job.

![Status](https://img.shields.io/badge/status-Phase%2010%20%E2%80%94%20live%20demo-5C1A46)
![Platform](https://img.shields.io/badge/platform-Expo%20%2B%20React%20Native-000020)
![Backend](https://img.shields.io/badge/backend-Convex%20(shared)-4F46E5)
![RBAC](https://img.shields.io/badge/RBAC-server--enforced-1E8A5F)

</div>

> **Satellite app.** A client of the **Convex backend owned by
> [`travel-rescue-customer`](https://github.com/plinkdev1/travel-rescue-customer)** (canonical).
> Every action is RBAC-guarded server-side (`servicing:manage`). White-labelled from `tenants.theme`.

## What it does

When a used kit is returned (often in a different city from where it was collected), it reaches a
**servicer** for the **quality gate**:

- **Laundered & re-bagged** → passes quality, goes back into circulation.
- **Recycled** / **Disposed** → retired.
- **Returned to brand** → consignment items go back to the supplying brand.

Each completed job pays the **servicer fee** (a configurable share of the order rental, set in
Admin → Fees & payouts). See the canonical repo's
[`docs/ECOSYSTEM-FLOWS.md`](https://github.com/plinkdev1/travel-rescue-customer/blob/main/docs/ECOSYSTEM-FLOWS.md).

## Screenshots

| Onboarding | Service queue | Inspect & outcome | Earnings | Settings |
|:---:|:---:|:---:|:---:|:---:|
| ![Onboarding](./docs/screenshots/01-onboarding.png) | ![Queue](./docs/screenshots/02-queue.png) | ![Job](./docs/screenshots/03-job.png) | ![Earnings](./docs/screenshots/04-earnings.png) | ![Settings](./docs/screenshots/05-settings.png) |

## Tech stack

Expo + Expo Router + React Native Web · Convex (`convex/react`, shared real-time backend) ·
Zustand · TypeScript. Design tokens vendored from `@rebound/ui`.

## Getting started

> **Standing up your quality gate (B2B)?** See [`docs/SETUP.md`](docs/SETUP.md) — point at your backend,
> provision servicers (RBAC + serviceTypes), work the inspect → outcome → payout loop, deploy. Rollout
> cadence: the **30/60/90 Launch Playbook** in the `travel-rescue-ecosystem` bundle.

```bash
# 1) Start the canonical backend (from the travel-rescue-customer repo):
#    CONVEX_AGENT_MODE=anonymous pnpm --filter @rebound/backend dev   # http://127.0.0.1:3210
#    pnpm --filter @rebound/backend seed
# 2) Run this app:
pnpm install
EXPO_PUBLIC_CONVEX_URL=http://127.0.0.1:3210 npx expo start --web
```

Demo-mode resolves the seeded `servicer` user until Convex Auth lands; RBAC behind every action is real.

## License

Proprietary — © 2026. No third-party trademarks or third-party brand IP are used.
