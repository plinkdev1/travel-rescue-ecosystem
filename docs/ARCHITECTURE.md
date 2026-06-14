# Architecture

## One backend, many apps

The **canonical** repo (`travel-rescue-customer`) owns and deploys the **Convex** backend; every other
app is a satellite that consumes it in real time. This is deliberate: the apps share a data model,
business logic and design language, so a monorepo-style shared backend (one source of truth) beats N
copies.

The backend provides:

- **Schema + functions** — typed queries/mutations/actions with an index for every lookup.
- **Real-time subscriptions** — live tracking, chat, notifications, status changes update with no refresh.
- **Auth / sessions** — bearer-token sessions; OAuth (Google/Apple/Facebook) activates when keys are set;
  email + one-tap demo work keyless. **No self-signup** — accounts are admin-provisioned.
- **RBAC** — system roles (incl. an `owner` superadmin) + tenant custom roles; enforced server-side on
  every privileged call; the Admin console nav is permission-scoped.
- **Pricing + multi-party fee/payout engine** — one pure, tested module computes the customer quote *and*
  the split across handler/returner/delivery/pickup/storage/servicer/host/platform/brand, so every surface
  agrees to the cent.
- **Payments adapter** — one interface (charge · deposit hold/capture/release · refund) behind the
  tenant's single active provider; **test mode** when no live key.
- **Integrations key-store** — third-party credentials encrypted at rest, read server-side only.
- **Notifications** — in-app always; push (Expo) + email (Resend) when keyed.

## The single-active-payment-provider rule

A tenant has exactly **one** `activeProvider` (a single enum — structurally impossible to have two). The
write path validates it, derives Merchant-of-Record from the provider, and disables the other providers'
keys on switch. This prevents **duplicate payouts** — a hard, tested invariant.

## Reservation state machine

A pure module is the single source of truth for legal status transitions
(`pending_payment → confirmed → dispatched/picked_up → active → return_initiated → returned → completed`,
plus `cancelled`/`disputed`). Every status change asserts a legal transition and appends a timeline entry;
payouts settle and notifications fire off these transitions.

## Money & geo conventions

Money is integer **minor units** + explicit currency (never floats). Geo is `{lat,lng}` + geohash; regions
can carry polygonal geofences. Time is epoch ms.
