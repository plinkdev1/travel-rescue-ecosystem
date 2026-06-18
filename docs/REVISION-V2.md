# Revision v2 — the sealed-custody, node-and-trust model

The platform evolved from a single "spot" supply model into a **node + trust** model with a
**sealed custody chain** and **modular per-component pricing**. This page is the ecosystem-level
map of the revision; each repo carries its own engineering notes. Business strategy lives in the
private docs — this is brand-clean engineering context only.

## The core idea

A rescue kit moves through the network as a **sealed, tamper-evident unit**. Only **trusted** nodes
may ever open a kit; everywhere else handles it **sealed**. That single rule resolves the tension
between *customisation* (someone must assemble + inspect contents) and *trustless handling* (most of
the field is third-party spots and lockers that should never see inside a bag).

### Two node trust tiers

| Tier | May open contents? | Roles it can hold | Examples |
|---|---|---|---|
| `trusted` | **Yes** | assembly · QC · concierge (+ any sealed role) | operated hubs |
| `sealed_only` | **Never** | dispense · return · locker | cafés, shops, hotels, lockers |

The invariant is enforced server-side (`lib/nodes`): a `sealed_only` node has **no code path** to open a
kit, and the apps surface the rule in the UI.

### The sealed custody chain

```
assemble → seal (trusted hub) → stage → dispense (sealed point)
   → customer opens (breaks seal) → use → reseal + photograph (return)
   → receive (sealed point) → open at QC (trusted hub) → pass / fail
```

Every hop writes a **custody event** (who · which node · seal # · integrity · photo · time). A seal
mismatch auto-flags and blocks the hop. The trail is visible to the traveller (tracking screen) and to
operators (admin custody audit).

### Modular rent / keep pricing

A kit is priced as a one-time **kit fee** + **per-component daily** (bag · clothing · footwear), each piece
independently **rent or keep**. Rent long enough and a piece **auto-converts to a buyout** (never overpay).
A refundable **deposit** is held on returnables only.

### Kit Protection — a discretionary guarantee, never insurance

Optional, self-funded goodwill that caps a traveller's liability. Claims are adjudicated by staff and paid as
**wallet credit**, capped at the plan coverage. The `protectionIsInsurance` flag is locked **off** by a backend
invariant.

### Deployment shapes (per-tenant feature flags)

Flip the **deployment shape** (A platform-owned hub · B partner hub · C central sealed) and feature flags
(delivery, lockers, concierge, component-keep, protection, brand-drop, UGC) **without code changes**; the shape
selects which fulfilment modes (`order_ahead` · `instant` · `concierge`) are available.

## What each surface does in v2

- **Customer app** — *Build-your-kit* (tier → size → mode, per-component rent/keep with live buyout, protection)
  and a **custody/seal timeline** on tracking.
- **Partner app** — a **node-operator station**: role-aware work (sealed *dispense* / *receive* with seal scan;
  trusted *assemble → seal → stage*, *open-at-QC*, *QC pass/fail*); the never-open rule is shown for sealed nodes.
- **Servicer app** — the **QC inspector** at trusted hubs: open sealed returns, pass (release deposit) / fail
  (flag damage).
- **Driver app** — a **sealed-custody courier**: carries sealed units, verifies the seal is intact at handover,
  never opens.
- **Admin console** — **nodes & trust** CRUD, **catalogue + component pricing**, **custody audit**, **protection
  claims**, and the **deployment / feature-flag** switches.
- **Backend (customer repo)** — owns the schema + the trust/custody/pricing/feature-flag logic and the shared API
  the satellites consume.

## Open-core (next)

The final step splits a **private backend** from a **public, backend-less demo client**, with source-available
editions — done only after the whole ecosystem is complete and signed off.
