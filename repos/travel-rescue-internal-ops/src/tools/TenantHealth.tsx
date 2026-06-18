import { useMemo } from "react";
import {
  Snapshot,
  PROVIDER_LABEL,
  money,
  compactMoney,
  pct,
  num,
  platformNetMinor,
  health,
  totals,
  supplyTotal,
} from "../lib/platformData";
import { Card, Pill, Stat } from "../components/ui";

export default function TenantHealth({ snapshot }: { snapshot: Snapshot }) {
  const t = useMemo(() => totals(snapshot), [snapshot]);
  const rows = useMemo(
    () => [...snapshot.tenants].sort((a, b) => health(a).score - health(b).score),
    [snapshot],
  );
  const alerts = rows.filter((x) => health(x).label !== "Healthy" || x.openIncidents > 0);
  const maxGmv = Math.max(...snapshot.tenants.map((x) => x.gmvMinor), 1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Stat label="Tenants" value={num(t.tenants)} />
        <Stat label="GMV / month" value={money(t.gmvMinor, snapshot.currency)} />
        <Stat label="Platform net" value={money(t.netMinor, snapshot.currency)} tone="ok" />
        <Stat label="Blended take" value={pct(t.blendedTakePct)} />
        <Stat label="Open incidents" value={num(t.openIncidents)} tone={t.openIncidents ? "warn" : "ok"} />
        <Stat label="Avg SLA" value={pct(t.avgSla)} tone={t.avgSla >= 95 ? "ok" : "warn"} />
      </div>

      {alerts.length > 0 && (
        <Card title={`Needs attention (${alerts.length})`}>
          <ul className="space-y-2">
            {alerts.map((x) => {
              const h = health(x);
              const reasons: string[] = [];
              if (x.fulfilmentSlaPct < 95) reasons.push(`${pct(x.fulfilmentSlaPct)} SLA`);
              if (x.openIncidents) reasons.push(`${x.openIncidents} incident(s)`);
              if (x.depositDisputes >= 5) reasons.push(`${x.depositDisputes} disputes`);
              if (x.ratingAvg < 4.5) reasons.push(`${x.ratingAvg.toFixed(1)}★`);
              return (
                <li key={x.id} className="flex flex-wrap items-center justify-between gap-2 rounded-tile bg-canvas px-3 py-2">
                  <span className="text-sm font-bold">
                    {x.name} <span className="font-medium text-subtle">· {x.market}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-xs text-subtle">{reasons.join(" · ") || "watch"}</span>
                    <Pill tone={h.tone}>{h.label} {h.score}</Pill>
                  </span>
                </li>
              );
            })}
          </ul>
        </Card>
      )}

      <Card title="Tenant board" right={<span className="text-xs text-subtle">sorted by health, lowest first</span>}>
        <div className="scroll-thin overflow-auto">
          <table className="w-full min-w-[52rem] text-left text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wide text-subtle">
                <th className="px-2 py-2 font-bold">Tenant</th>
                <th className="px-2 py-2 font-bold">Provider</th>
                <th className="px-2 py-2 text-right font-bold">GMV</th>
                <th className="px-2 py-2 text-right font-bold">Net</th>
                <th className="px-2 py-2 text-right font-bold">Active</th>
                <th className="px-2 py-2 text-right font-bold">SLA</th>
                <th className="px-2 py-2 text-right font-bold">★</th>
                <th className="px-2 py-2 text-right font-bold">Disp.</th>
                <th className="px-2 py-2 text-right font-bold">Inc.</th>
                <th className="px-2 py-2 text-right font-bold">Supply</th>
                <th className="px-2 py-2 text-right font-bold">Health</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x) => {
                const h = health(x);
                return (
                  <tr key={x.id} className="border-t border-line/70">
                    <td className="px-2 py-2">
                      <div className="font-bold">{x.name}</div>
                      <div className="text-xs text-subtle">{x.market}</div>
                      <div className="mt-1 h-1 w-24 rounded-pill bg-line">
                        <div className="h-1 rounded-pill bg-brand" style={{ width: `${(x.gmvMinor / maxGmv) * 100}%` }} />
                      </div>
                    </td>
                    <td className="px-2 py-2">
                      <Pill tone="brand">{PROVIDER_LABEL[x.provider]}</Pill>
                    </td>
                    <td className="px-2 py-2 text-right font-semibold">{compactMoney(x.gmvMinor, x.currency)}</td>
                    <td className="px-2 py-2 text-right font-semibold text-ok">{compactMoney(platformNetMinor(x), x.currency)}</td>
                    <td className="px-2 py-2 text-right">{num(x.activeReservations)}</td>
                    <td className={`px-2 py-2 text-right ${x.fulfilmentSlaPct < 95 ? "text-warn" : ""}`}>{pct(x.fulfilmentSlaPct)}</td>
                    <td className="px-2 py-2 text-right">{x.ratingAvg.toFixed(1)}</td>
                    <td className={`px-2 py-2 text-right ${x.depositDisputes >= 5 ? "text-warn" : ""}`}>{x.depositDisputes}</td>
                    <td className={`px-2 py-2 text-right ${x.openIncidents ? "text-danger font-bold" : ""}`}>{x.openIncidents}</td>
                    <td className="px-2 py-2 text-right">{num(supplyTotal(x.supply))}</td>
                    <td className="px-2 py-2 text-right">
                      <Pill tone={h.tone}>{h.score}</Pill>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-subtle">
          Health = composite of SLA, deposit disputes, open incidents, rating and take-rate. Every tenant runs exactly one
          payment provider (single-provider rule, enforced server-side).
        </p>
      </Card>
    </div>
  );
}
