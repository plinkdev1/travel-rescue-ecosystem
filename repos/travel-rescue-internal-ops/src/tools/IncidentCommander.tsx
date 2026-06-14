import { useMemo, useState } from "react";
import {
  Impact,
  Scope,
  IMPACT_LABEL,
  SCOPE_LABEL,
  SEV_META,
  severity,
  runbook,
  comms,
  postmortem,
} from "../lib/incident";
import { Card, Pill, Field, Select, CopyButton, CodeBlock, downloadText } from "../components/ui";

const IMPACTS = Object.keys(IMPACT_LABEL).map((k) => ({ value: k as Impact, label: IMPACT_LABEL[k as Impact] }));
const SCOPES = Object.keys(SCOPE_LABEL).map((k) => ({ value: k as Scope, label: SCOPE_LABEL[k as Scope] }));

export default function IncidentCommander() {
  const [impact, setImpact] = useState<Impact>("availability");
  const [scope, setScope] = useState<Scope>("several");
  const [service, setService] = useState("the customer app");
  const [eta, setEta] = useState("in 30 minutes");
  const [title, setTitle] = useState("");

  const sev = useMemo(() => severity(impact, scope), [impact, scope]);
  const meta = SEV_META[sev];
  const steps = useMemo(() => runbook(sev, impact), [sev, impact]);
  const commsText = useMemo(() => comms(sev, service, eta), [sev, service, eta]);
  const pm = useMemo(() => postmortem(title, sev), [title, sev]);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[20rem_1fr]">
        <Card title="Classify">
          <div className="space-y-3">
            <Select label="Impact" value={impact} onChange={setImpact} options={IMPACTS} />
            <Select label="Scope" value={scope} onChange={setScope} options={SCOPES} />
            <Field label="Affected service" value={service} onChange={setService} placeholder="e.g. checkout, the partner app" />
            <Field label="Next update / ETA" value={eta} onChange={setEta} placeholder="e.g. in 30 minutes" />
            <div className="rounded-tile bg-canvas p-3 text-center">
              <Pill tone={meta.tone}>{sev}</Pill>
              <p className="mt-2 text-sm font-extrabold">{meta.label}</p>
              <p className="text-xs text-subtle">{meta.target}</p>
            </div>
          </div>
        </Card>

        <Card title="Response runbook">
          <ol className="space-y-2">
            {steps.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-pill bg-brandsoft text-[11px] font-bold text-brand">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Status / comms draft" right={<CopyButton text={commsText} />}>
          <CodeBlock text={commsText} max="16rem" />
        </Card>
        <Card
          title="Postmortem scaffold"
          right={
            <div className="flex gap-2">
              <CopyButton text={pm} />
              <button
                onClick={() => downloadText(`postmortem-${sev.toLowerCase()}.md`, pm, "text/markdown")}
                className="rounded-pill bg-brand px-3 py-1 text-xs font-bold text-white"
              >
                Download .md
              </button>
            </div>
          }
        >
          <div className="mb-3">
            <Field label="Incident title" value={title} onChange={setTitle} placeholder="e.g. Payout reconciliation lag" />
          </div>
          <CodeBlock text={pm} max="16rem" />
        </Card>
      </div>
    </div>
  );
}
