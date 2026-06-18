/**
 * Platform metrics model + the built-in sample snapshot the console reads.
 *
 * The whole app is fully functional offline against `DEFAULT_SNAPSHOT`. Point it
 * at a live, staff-gated metrics endpoint (set `VITE_METRICS_URL`) that returns
 * this exact JSON shape to drive Ops Insights + Tenant Health from real numbers.
 *
 * Money is in integer **minor units** (cents), mirroring the platform convention.
 * Sample tenants are fictional white-label stand-ins — no real brands.
 */

import { ConvexHttpClient } from "convex/browser";
import { anyApi } from "convex/server";

export type Provider = "lemonsqueezy" | "stripe" | "paypal";

export const PROVIDER_LABEL: Record<Provider, string> = {
  lemonsqueezy: "Lemon Squeezy (MoR)",
  stripe: "Stripe Connect",
  paypal: "PayPal",
};

export type Supply = { agents: number; hosts: number; drivers: number; servicers: number };

export type Tenant = {
  id: string;
  name: string;
  market: string;
  currency: string;
  provider: Provider;
  gmvMinor: number; // gross merchandise value this month (minor units)
  takeRatePct: number; // platform take of GMV
  activeReservations: number;
  reservations30d: number;
  fulfilmentSlaPct: number; // % of handovers/returns within SLA
  ratingAvg: number; // 0..5
  depositDisputes: number; // open deposit disputes
  openIncidents: number;
  supply: Supply;
  liveSince: string; // ISO date
};

export type Snapshot = {
  generatedAt: string; // ISO timestamp
  currency: string;
  tenants: Tenant[];
};

export const DEFAULT_SNAPSHOT: Snapshot = {
  generatedAt: "2026-06-14T09:00:00.000Z",
  currency: "EUR",
  tenants: [
    {
      id: "nua",
      name: "Núa Basics",
      market: "Lisbon, PT",
      currency: "EUR",
      provider: "lemonsqueezy",
      gmvMinor: 3_840_000,
      takeRatePct: 20,
      activeReservations: 42,
      reservations30d: 1180,
      fulfilmentSlaPct: 97.5,
      ratingAvg: 4.7,
      depositDisputes: 2,
      openIncidents: 0,
      supply: { agents: 24, hosts: 60, drivers: 8, servicers: 3 },
      liveSince: "2025-11-02",
    },
    {
      id: "vesta",
      name: "Vesta Travel",
      market: "Barcelona, ES",
      currency: "EUR",
      provider: "stripe",
      gmvMinor: 5_210_000,
      takeRatePct: 18,
      activeReservations: 55,
      reservations30d: 1490,
      fulfilmentSlaPct: 95.2,
      ratingAvg: 4.5,
      depositDisputes: 5,
      openIncidents: 1,
      supply: { agents: 28, hosts: 40, drivers: 11, servicers: 4 },
      liveSince: "2026-01-15",
    },
    {
      id: "lumen",
      name: "Lumen Care",
      market: "Rome, IT",
      currency: "EUR",
      provider: "paypal",
      gmvMinor: 2_980_000,
      takeRatePct: 17,
      activeReservations: 31,
      reservations30d: 870,
      fulfilmentSlaPct: 89.4,
      ratingAvg: 4.2,
      depositDisputes: 9,
      openIncidents: 2,
      supply: { agents: 18, hosts: 22, drivers: 6, servicers: 2 },
      liveSince: "2026-02-20",
    },
    {
      id: "aria",
      name: "Aria Stays",
      market: "Porto, PT",
      currency: "EUR",
      provider: "lemonsqueezy",
      gmvMinor: 1_640_000,
      takeRatePct: 22,
      activeReservations: 19,
      reservations30d: 540,
      fulfilmentSlaPct: 98.6,
      ratingAvg: 4.8,
      depositDisputes: 1,
      openIncidents: 0,
      supply: { agents: 9, hosts: 120, drivers: 4, servicers: 1 },
      liveSince: "2026-03-10",
    },
    {
      id: "orbit",
      name: "Orbit Rescue",
      market: "Amsterdam, NL",
      currency: "EUR",
      provider: "stripe",
      gmvMinor: 2_050_000,
      takeRatePct: 19,
      activeReservations: 24,
      reservations30d: 610,
      fulfilmentSlaPct: 96.1,
      ratingAvg: 4.6,
      depositDisputes: 3,
      openIncidents: 0,
      supply: { agents: 15, hosts: 30, drivers: 7, servicers: 2 },
      liveSince: "2026-04-05",
    },
    {
      id: "cabana",
      name: "Cabana Kits",
      market: "Athens, GR",
      currency: "EUR",
      provider: "lemonsqueezy",
      gmvMinor: 980_000,
      takeRatePct: 21,
      activeReservations: 12,
      reservations30d: 360,
      fulfilmentSlaPct: 93.8,
      ratingAvg: 4.4,
      depositDisputes: 4,
      openIncidents: 0,
      supply: { agents: 7, hosts: 18, drivers: 3, servicers: 1 },
      liveSince: "2026-05-12",
    },
  ],
};

/* ── derived helpers ─────────────────────────────────────────────────────── */

export function money(minor: number, currency = "EUR"): string {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(minor / 100);
}

export function compactMoney(minor: number, currency = "EUR"): string {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(minor / 100);
}

export function pct(n: number, digits = 1): string {
  return `${n.toFixed(digits)}%`;
}

export function num(n: number): string {
  return Math.round(n).toLocaleString("en");
}

export function platformNetMinor(t: Tenant): number {
  return Math.round((t.gmvMinor * t.takeRatePct) / 100);
}

export function supplyTotal(s: Supply): number {
  return s.agents + s.hosts + s.drivers + s.servicers;
}

export type Health = { score: number; label: "Healthy" | "Watch" | "At risk"; tone: "ok" | "warn" | "bad" };

/** Composite 0–100 health from SLA, disputes, incidents, rating and take-rate. */
export function health(t: Tenant): Health {
  let s = 100;
  if (t.fulfilmentSlaPct < 98) s -= (98 - t.fulfilmentSlaPct) * 2;
  s -= t.depositDisputes * 2.5;
  s -= t.openIncidents * 12;
  if (t.ratingAvg < 4.6) s -= (4.6 - t.ratingAvg) * 25;
  if (t.takeRatePct < 15) s -= (15 - t.takeRatePct) * 1.5;
  const score = Math.max(0, Math.min(100, Math.round(s)));
  if (score >= 80) return { score, label: "Healthy", tone: "ok" };
  if (score >= 60) return { score, label: "Watch", tone: "warn" };
  return { score, label: "At risk", tone: "bad" };
}

export type Totals = {
  tenants: number;
  gmvMinor: number;
  netMinor: number;
  blendedTakePct: number;
  activeReservations: number;
  reservations30d: number;
  openIncidents: number;
  depositDisputes: number;
  avgSla: number;
  supply: number;
};

export function totals(s: Snapshot): Totals {
  const t = s.tenants;
  const gmvMinor = t.reduce((a, x) => a + x.gmvMinor, 0);
  const netMinor = t.reduce((a, x) => a + platformNetMinor(x), 0);
  return {
    tenants: t.length,
    gmvMinor,
    netMinor,
    blendedTakePct: gmvMinor ? (netMinor / gmvMinor) * 100 : 0,
    activeReservations: t.reduce((a, x) => a + x.activeReservations, 0),
    reservations30d: t.reduce((a, x) => a + x.reservations30d, 0),
    openIncidents: t.reduce((a, x) => a + x.openIncidents, 0),
    depositDisputes: t.reduce((a, x) => a + x.depositDisputes, 0),
    avgSla: t.length ? t.reduce((a, x) => a + x.fulfilmentSlaPct, 0) / t.length : 0,
    supply: t.reduce((a, x) => a + supplyTotal(x.supply), 0),
  };
}

export type SnapshotSource = "live" | "sample";

/**
 * Load the metrics snapshot.
 *  1. If `VITE_CONVEX_URL` is set (e.g. http://127.0.0.1:3210), query the live
 *     backend's `metrics.opsSnapshot` (source: "live").
 *  2. Else if `VITE_METRICS_URL` is set, fetch that REST endpoint (same JSON shape).
 *  3. Else return the built-in sample (source: "sample").
 * Never throws — the console always renders.
 */
export async function loadSnapshot(): Promise<{ snapshot: Snapshot; source: SnapshotSource }> {
  const convexUrl = import.meta.env.VITE_CONVEX_URL as string | undefined;
  if (convexUrl) {
    try {
      const client = new ConvexHttpClient(convexUrl);
      const data = (await client.query(anyApi.metrics.opsSnapshot, {})) as Snapshot;
      if (data && Array.isArray(data.tenants) && data.tenants.length) {
        return { snapshot: data, source: "live" };
      }
    } catch {
      /* fall through */
    }
  }
  const url = import.meta.env.VITE_METRICS_URL as string | undefined;
  if (url) {
    try {
      const res = await fetch(url, { headers: { accept: "application/json" } });
      if (res.ok) {
        const data = (await res.json()) as Snapshot;
        if (data && Array.isArray(data.tenants) && data.tenants.length) {
          return { snapshot: data, source: "live" };
        }
      }
    } catch {
      /* fall through to the sample snapshot */
    }
  }
  return { snapshot: DEFAULT_SNAPSHOT, source: "sample" };
}
