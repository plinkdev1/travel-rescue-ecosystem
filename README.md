<div align="center">

<img src="./docs/brand/readme-banner.jpg" alt="Travel Rescue — Every app, every screen" width="100%" />

# Travel Rescue · Ecosystem bundle

**The source of every repo, a screenshot tour of each surface, and the documents that tie the product together.**

![status](https://img.shields.io/badge/status-proof%20of%20concept-FF5A1F)
![role](https://img.shields.io/badge/role-Bundle-6B6862)
![backend tests](https://img.shields.io/badge/backend%20tests-279%20tests-1E8A5F)

<a href="#the-idea-in-one-minute">The idea</a> · <a href="#the-storefront">The storefront</a> · <a href="#what-this-repository-is">This repository</a> · <a href="#the-platform">The platform</a> · <a href="#where-it-stands">Where it stands</a> · <a href="#ownership">Ownership</a>

</div>

> [!TIP]
> ### Try it — no setup, no account
>
> | On | Download |
> |---|---|
> | **Windows 10/11** | [Travel Rescue Sandbox for Windows](https://github.com/plinkdev1/travel-rescue-customer/raw/main/downloads/Travel-Rescue-Sandbox-Windows.zip) |
> | **Mac (Apple silicon, M1–M4)** | [Travel Rescue Sandbox for Apple silicon](https://github.com/plinkdev1/travel-rescue-customer/raw/main/downloads/Travel-Rescue-Sandbox-Mac-Apple-silicon.zip) |
> | **Mac (Intel)** | [Travel Rescue Sandbox for Intel Macs](https://github.com/plinkdev1/travel-rescue-customer/raw/main/downloads/Travel-Rescue-Sandbox-Mac-Intel.zip) |
> | **Android phone** | [Traveller app](https://github.com/plinkdev1/travel-rescue-customer/raw/main/downloads/travel-rescue-traveller.apk) |
>
> <details><summary><b>How to try it</b> (two minutes)</summary>
>
> **On a computer**
> 1. Download the sandbox for your computer and unzip it.
> 2. Open **Travel Rescue Sandbox** — on Windows the `.exe` inside the folder (if SmartScreen appears: *More info → Run anyway*); on a Mac, right-click the app → *Open* the first time. These test builds aren't code-signed — signing needs paid Apple and Microsoft certificates, which a proof of concept doesn't carry; the software is the same either way.
> 3. A launcher opens with every prototype — the traveller app, the rescue-point, courier and servicer apps, the admin console, the website, the operations console and the operator toolkit — each running on this computer against its own backend with sample data. Nothing leaves the machine.
> 4. Open any app and press **Try the demo** on its sign-in screen. *Reset sample data* in the launcher starts over.
>
> **On an Android phone**
> 1. Keep the sandbox running on your computer.
> 2. Download the app to the phone and install it (Android asks to allow installs from that source the first time).
> 3. Put the phone on the same Wi-Fi as the computer.
> 4. On the app's sign-in screen tap **Backend: … · Change** and enter the address the launcher shows.
> 5. Press **Try the demo**.
>
> A proof of concept: cities, prices, reviews and brands are samples; payments are simulated.
> </details>

> [!NOTE]
> **This is a proof of concept**, built end to end by one developer to show product and
> engineering range: 8 apps on one real-time backend, white-label from day one, in
> two brand editions. It is not a launched company. Cities, prices, reviews and brands on
> screen are samples; payments are simulated.

## The idea in one minute

**The problem.** Millions of bags go astray every year, and the traveller standing at an
empty carousel has the same problem every time: nothing to wear tonight, nothing to brush
their teeth with, and a day of shopping ahead of them. The cause varies — the airline lost
it, it was stolen while they looked the other way, it went over the side of a boat — the
moment doesn't.

**The answer.** A sealed, ready-packed rescue kit — clothes in their size, new toiletries,
a charger, a bag — waiting at a café, hotel or locker nearby, or delivered, in about twenty
minutes. When the luggage turns up, they reseal the kit and drop it at any point and the
deposit comes back. Or they keep it and pay its full value. Nobody has to decide at the
worst moment of their trip.

**Why it can work.** Brands pay for a place in the kits, tier by tier — a captive,
high-intent customer opening their product at exactly the moment they need it. And the hard
part, a network of lockers and partner shops in every city, already exists: a luggage-storage
network could carry the kits on shelves it already has, for the same travellers.

## The storefront

The Travel Rescue website — how a traveller first meets the product. Four kit tiers, a booking flow
in the commerce style, built for phones first.

| Home | Four kit tiers |
|:---:|:---:|
| <img src="./docs/brand/site-home.png" width="420" alt="Travel Rescue home page" /> | <img src="./docs/brand/site-kits.png" width="420" alt="Travel Rescue kit tiers: Essentials, Comfort, Premium, Luxury" /> |
| **A kit page** | **On a phone** |
| <img src="./docs/brand/site-kit-page.png" width="420" alt="Travel Rescue Luxury Kit page" /> | <img src="./docs/brand/site-phone.png" width="200" alt="Travel Rescue home page on a phone" /> |

## What this repository is

The map of the whole product family, for someone reviewing it in one place: a screenshot tour
of every surface, the documents that explain how the pieces fit, and a source snapshot of every
app under [`repos/`](./repos) (dated in [`VERSIONS.md`](./VERSIONS.md)). The live code is in the
individual repositories listed under *The platform* below; when the two differ, the repositories win.

## Product tour

### Traveller's app — find, book, pay, follow, return, rate · 16 languages

|  |  |  |  |
|:--:|:--:|:--:|:--:|
| <img src="./gallery/customer-home.png" width="195" alt="Map of nearby rescue points" /> | <img src="./gallery/customer-spot.png" width="195" alt="A rescue point" /> | <img src="./gallery/customer-dates.png" width="195" alt="Choose dates" /> | <img src="./gallery/customer-booking.png" width="195" alt="Booking review" /> |
| <img src="./gallery/customer-track.png" width="195" alt="Following the sealed kit" /> | <img src="./gallery/customer-rate.png" width="195" alt="Rating" /> | <img src="./gallery/customer-notifications.png" width="195" alt="Notifications" /> | <img src="./gallery/customer-languages.png" width="195" alt="16 languages, right-to-left included" /> |

### Admin and brand console

<p>
<img src="./gallery/admin-overview.png" width="260" alt="Overview" /> <img src="./gallery/admin-reservations.png" width="260" alt="Reservations" /> <img src="./gallery/admin-payments.png" width="260" alt="Payments — one provider at a time" /> <img src="./gallery/admin-fees.png" width="260" alt="Fees and payouts" /> <img src="./gallery/admin-white-label.png" width="260" alt="White-label theme" /> <img src="./gallery/admin-brand.png" width="260" alt="Brand portal" />
</p>

### Rescue points, couriers and servicers

<p>
<img src="./gallery/partner-queue.png" width="140" alt="Rescue point queue" /> <img src="./gallery/partner-job.png" width="140" alt="Hand-over with seal check" /> <img src="./gallery/partner-walkin.png" width="140" alt="Walk-in rental" /> <img src="./gallery/driver-queue.png" width="140" alt="Courier: available legs" /> <img src="./gallery/driver-leg.png" width="140" alt="Courier: a leg" /> <img src="./gallery/driver-earnings.png" width="140" alt="Courier: pay per leg" /> <img src="./gallery/servicer-queue.png" width="140" alt="Servicer: returned kits" /> <img src="./gallery/servicer-job.png" width="140" alt="Servicer: inspection outcome" />
</p>

### Operator toolkit and internal operations

|  |  |  |
|:--:|:--:|:--:|
| <img src="./gallery/toolkit-revenue.png" width="265" alt="Revenue planner" /> | <img src="./gallery/toolkit-theme.png" width="265" alt="Theme studio" /> | <img src="./gallery/toolkit-handbook.png" width="265" alt="Operator handbook" /> |
| <img src="./gallery/internalops-health.png" width="265" alt="Tenant health" /> | <img src="./gallery/internalops-settlements.png" width="265" alt="Settlements" /> | <img src="./gallery/internalops-incident.png" width="265" alt="Incidents" /> |

## Documents

- [Architecture](./docs/ARCHITECTURE.md) — one backend, the data model, real time, the one-provider rule
- [Business model](./docs/BUSINESS-MODEL.md) — where the money comes from and where each lever is set
- [White-label](./docs/WHITE-LABEL.md) — theme, languages, per-operator settings, a rebrand checklist
- [Launch playbook](./docs/LAUNCH-PLAYBOOK.md) — a 30/60/90-day plan for a new operator
- [Revision v2](./docs/REVISION-V2.md) — rescue points as nodes, the sealed custody chain, rent-or-keep pricing
- [Engine family](./docs/ENGINE-FAMILY.md) — what else the same on-demand engine can run
- [Marketing one-pager](./marketing/onepager.html) — self-contained; open it or print it to PDF

## The platform

One Convex backend, owned by [travel-rescue-customer](https://github.com/plinkdev1/travel-rescue-customer), and the
apps around it. Each app is its own repository and talks to the backend through one typed
API file generated from the backend (261 public functions).

| Repository | For | Built with | What it does |
|---|---|---|---|
| [travel-rescue-customer](https://github.com/plinkdev1/travel-rescue-customer) | Travellers | Expo (iOS · Android · web) | customer app + backend |
| [travel-rescue-partner](https://github.com/plinkdev1/travel-rescue-partner) | Rescue points: spot owners, agents, hosts | Expo (mobile) | rescue points |
| [travel-rescue-driver](https://github.com/plinkdev1/travel-rescue-driver) | Couriers | Expo (mobile) | delivery and returns |
| [travel-rescue-servicer](https://github.com/plinkdev1/travel-rescue-servicer) | Service partners | Expo (mobile) | inspection and refurbishment |
| [travel-rescue-admin](https://github.com/plinkdev1/travel-rescue-admin) | Operators and brand partners | Next.js (web) | Admin and brand console |
| [travel-rescue-internal-ops](https://github.com/plinkdev1/travel-rescue-internal-ops) | Platform staff | Vite (web) | Internal operations console |
| [travel-rescue-operator-toolkit](https://github.com/plinkdev1/travel-rescue-operator-toolkit) | New operators | Vite (web) | Operator toolkit |
| [travel-rescue-website](https://github.com/plinkdev1/travel-rescue-website) | Visitors | Vite (web) | two editions |

The same apps ship as a second brand, **Rebound**, in
[rebound-ecosystem-bundle](https://github.com/plinkdev1/rebound-ecosystem-bundle); everything visual comes from the
tenant's theme, so a new edition is configuration, not a fork. The whole family, with a
screenshot tour of every surface, is in [travel-rescue-ecosystem](https://github.com/plinkdev1/travel-rescue-ecosystem).

## Where it stands

What is verified:

- The backend's 279 tests in 58 files run in memory with `convex-test`, and the type
  checker passes in every app.
- Real browser journeys drive the customer, partner, driver, servicer and admin apps against a
  local backend: sign in, invitations, hand-overs, deliveries, inspections, money actions.
- Sign-in is real (Convex Auth): every function finds the caller from the session, never from
  an argument; each app has its own sign-in; staff join by invitation only.

What is not done yet, on purpose and in writing ([audit](https://github.com/plinkdev1/travel-rescue-customer/blob/main/docs/AUDIT-2026-11.md)):

- **Payments are simulated.** Stripe Connect is the proposed provider, pending the owner's
  decision; exactly one provider is ever active per operator.
- **Third-party keys are obfuscated, not encrypted**, in the Integrations table. Real
  encryption comes before any real key is stored.
- Tenant separation and money handling are being hardened in the order the audit sets.

## Ownership

© 2026 [plinkdev1](https://github.com/plinkdev1). All rights reserved. Shared for evaluation as a proof of concept;
no licence to use, copy or deploy it is granted without written permission. Brand names inside
the kits are fictional stand-ins. Payment-scheme and other third-party marks belong to their
owners and appear only to show accepted payment methods.
