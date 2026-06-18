/**
 * Multi-party settlement model — a faithful mirror of the backend fee engine
 * (`packages/backend/convex/lib/fees.ts`) so staff can model any rental's split
 * without a backend round-trip. Money in integer minor units.
 *
 * Roles: handler · returner · delivery · pickup · storage(/day) · servicer; the
 * platform keeps the remainder. (A renting-spot host earns the handler+returner
 * cut, so toggle both for a host walk-in.)
 */

export type FeeRule = { kind: "bps" | "fixed"; value: number };

export type FeeConfig = {
  platformCommissionBps: number;
  handlerFee: FeeRule;
  returnerFee: FeeRule;
  deliveryFee: FeeRule;
  pickupFee: FeeRule;
  storageFeePerDay: FeeRule;
  servicerFee: FeeRule;
};

export const DEFAULT_FEE_CONFIG: FeeConfig = {
  platformCommissionBps: 2000,
  handlerFee: { kind: "bps", value: 1500 },
  returnerFee: { kind: "bps", value: 1000 },
  deliveryFee: { kind: "fixed", value: 400 },
  pickupFee: { kind: "fixed", value: 400 },
  storageFeePerDay: { kind: "fixed", value: 100 },
  servicerFee: { kind: "bps", value: 1200 },
};

export type Role = "handler" | "returner" | "delivery" | "pickup" | "storage" | "servicer";

export const ROLE_LABEL: Record<Role, string> = {
  handler: "Handler",
  returner: "Returner",
  delivery: "Delivery driver",
  pickup: "Return driver",
  storage: "Storage",
  servicer: "Servicer",
};

export const ROLE_COLOR: Record<Role | "platform", string> = {
  handler: "#4F46E5",
  returner: "#7A5AF8",
  delivery: "#1E8A5F",
  pickup: "#12A594",
  storage: "#B45309",
  servicer: "#9A2C2C",
  platform: "#16161A",
};

export type Parties = {
  handler: boolean;
  returner: boolean;
  delivery: boolean;
  pickup: boolean;
  servicer: boolean;
  storageDays: number;
};

export type Line = { role: Role; label: string; amountMinor: number };

export type Split = {
  rentalMinor: number;
  lines: Line[];
  providerTotalMinor: number;
  platformNetMinor: number;
  takeRatePct: number;
  overAllocated: boolean;
};

function bps(value: number, base: number): number {
  return Math.round((base * value) / 10000);
}

function applyRule(rule: FeeRule, base: number): number {
  return rule.kind === "bps" ? bps(rule.value, base) : Math.round(rule.value);
}

export function computeSplit(rentalMinor: number, config: FeeConfig, parties: Parties): Split {
  const rental = Math.max(0, Math.round(rentalMinor));
  const lines: Line[] = [];
  const add = (role: Role, amt: number) => {
    if (amt > 0) lines.push({ role, label: ROLE_LABEL[role], amountMinor: amt });
  };
  if (parties.handler) add("handler", applyRule(config.handlerFee, rental));
  if (parties.returner) add("returner", applyRule(config.returnerFee, rental));
  if (parties.delivery) add("delivery", applyRule(config.deliveryFee, rental));
  if (parties.pickup) add("pickup", applyRule(config.pickupFee, rental));
  if (parties.storageDays > 0) add("storage", applyRule(config.storageFeePerDay, rental) * parties.storageDays);
  if (parties.servicer) add("servicer", applyRule(config.servicerFee, rental));

  const providerTotalMinor = lines.reduce((s, l) => s + l.amountMinor, 0);
  const platformNetMinor = Math.max(0, rental - providerTotalMinor);
  return {
    rentalMinor: rental,
    lines,
    providerTotalMinor,
    platformNetMinor,
    takeRatePct: rental ? (platformNetMinor / rental) * 100 : 0,
    overAllocated: providerTotalMinor > rental,
  };
}
