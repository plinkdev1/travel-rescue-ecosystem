import { useEffect, useState } from "react";
import { branding } from "./branding.config";
import { DEFAULT_SNAPSHOT, Snapshot, SnapshotSource, loadSnapshot } from "./lib/platformData";
import OpsInsights from "./tools/OpsInsights";
import TenantHealth from "./tools/TenantHealth";
import ReleaseConsole from "./tools/ReleaseConsole";
import IncidentCommander from "./tools/IncidentCommander";
import Settlements from "./tools/Settlements";

type TabId = "insights" | "health" | "settlements" | "release" | "incident";
const NAV: { id: TabId; label: string; icon: string; hint: string }[] = [
  { id: "insights", label: "Ops Insights", icon: "💬", hint: "Ask the platform anything" },
  { id: "health", label: "Tenant Health", icon: "🩺", hint: "GMV, take-rate, risk per tenant" },
  { id: "settlements", label: "Settlements", icon: "💸", hint: "Model the multi-party split" },
  { id: "release", label: "Release Console", icon: "🚀", hint: "Versions, checklist, git" },
  { id: "incident", label: "Incident Commander", icon: "🛟", hint: "Classify, respond, postmortem" },
];

export default function App() {
  const [tab, setTab] = useState<TabId>("insights");
  const [snapshot, setSnapshot] = useState<Snapshot>(DEFAULT_SNAPSHOT);
  const [source, setSource] = useState<SnapshotSource>("sample");
  const [loading, setLoading] = useState(false);

  const refresh = async () => {
    setLoading(true);
    const r = await loadSnapshot();
    setSnapshot(r.snapshot);
    setSource(r.source);
    setLoading(false);
  };

  useEffect(() => {
    void refresh();
  }, []);

  const active = NAV.find((n) => n.id === tab)!;

  return (
    <div className="flex min-h-screen bg-canvas text-ink">
      {/* Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 flex-none flex-col bg-panel px-4 py-5 text-white md:flex">
        <div className="flex items-center gap-3 px-1">
          {branding.logoSrc ? (
            <img src={branding.logoSrc} alt={branding.productName} className="h-9 w-9 rounded-pill" />
          ) : (
            <div className="flex h-9 w-9 items-center justify-center rounded-pill bg-brand text-sm font-extrabold">{branding.monogram}</div>
          )}
          <div>
            <p className="text-sm font-extrabold leading-none">{branding.productName}</p>
            <p className="text-xs text-white/60">{branding.appName}</p>
          </div>
        </div>

        <span className="mt-4 inline-flex w-fit items-center rounded-pill bg-confidential px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide">
          {branding.audience}
        </span>

        <nav className="mt-6 flex flex-col gap-1">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => setTab(n.id)}
              className={`flex items-start gap-3 rounded-tile px-3 py-2.5 text-left transition ${
                tab === n.id ? "bg-white/10" : "hover:bg-white/5"
              }`}
            >
              <span className="text-lg leading-none">{n.icon}</span>
              <span>
                <span className="block text-sm font-bold">{n.label}</span>
                <span className="block text-[11px] text-white/55">{n.hint}</span>
              </span>
            </button>
          ))}
        </nav>

        <div className="mt-auto px-1 pt-6 text-[11px] leading-snug text-white/45">
          Client-side console · no data leaves the page.
          <br />
          Client-facing equiv: operator-toolkit.
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 border-b border-line bg-white/90 px-5 py-3 backdrop-blur md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-lg font-extrabold">{active.label}</h1>
              <p className="text-xs text-subtle">{branding.tagline}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-subtle">
                {source === "live" ? "live data" : "sample snapshot"} · {new Date(snapshot.generatedAt).toLocaleDateString("en", { dateStyle: "medium" })}
              </span>
              <button
                onClick={() => void refresh()}
                disabled={loading}
                className="rounded-pill bg-brandsoft px-3 py-1 text-xs font-bold text-brand disabled:opacity-50"
              >
                {loading ? "Refreshing…" : "Refresh"}
              </button>
            </div>
          </div>

          {/* Mobile nav */}
          <nav className="mt-3 flex gap-2 overflow-auto md:hidden">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => setTab(n.id)}
                className={`whitespace-nowrap rounded-pill px-3 py-1.5 text-xs font-bold ${tab === n.id ? "bg-brand text-white" : "bg-canvas text-subtle"}`}
              >
                {n.icon} {n.label}
              </button>
            ))}
          </nav>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-6 md:px-8">
          {tab === "insights" ? <OpsInsights snapshot={snapshot} source={source} /> : null}
          {tab === "health" ? <TenantHealth snapshot={snapshot} /> : null}
          {tab === "settlements" ? <Settlements snapshot={snapshot} /> : null}
          {tab === "release" ? <ReleaseConsole /> : null}
          {tab === "incident" ? <IncidentCommander /> : null}
        </main>

        <footer className="px-5 py-6 text-xs text-subtle md:px-8">
          {branding.productName} {branding.appName} · internal &amp; confidential · {branding.supportEmail}
        </footer>
      </div>
    </div>
  );
}
