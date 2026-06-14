import { useMemo, useState } from "react";
import { REPOS, Bump, bumpVersion, checklist, changelogStub, gitCommands, today } from "../lib/release";
import { Card, Pill, Select, CopyButton, CodeBlock } from "../components/ui";

const BUMPS: { value: Bump; label: string }[] = [
  { value: "patch", label: "patch" },
  { value: "minor", label: "minor" },
  { value: "major", label: "major" },
];

export default function ReleaseConsole() {
  const [repoId, setRepoId] = useState(REPOS[0].repo);
  const [bump, setBump] = useState<Bump>("patch");
  const [notes, setNotes] = useState("");

  const repo = useMemo(() => REPOS.find((r) => r.repo === repoId) ?? REPOS[0], [repoId]);
  const next = useMemo(() => bumpVersion(repo.version, bump), [repo, bump]);
  const steps = useMemo(() => checklist(repo, next), [repo, next]);
  const changelog = useMemo(() => changelogStub(next, today(), notes), [next, notes]);
  const commands = useMemo(() => gitCommands(repo, next), [repo, next]);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[20rem_1fr]">
        <Card title="Cut a release">
          <div className="space-y-3">
            <Select
              label="Repo"
              value={repoId}
              onChange={setRepoId}
              options={REPOS.map((r) => ({ value: r.repo, label: r.repo }))}
            />
            <p className="text-xs text-subtle">{repo.role}</p>
            <div>
              <p className="text-xs font-semibold text-subtle">Bump</p>
              <div className="mt-1 flex gap-1">
                {BUMPS.map((b) => (
                  <button
                    key={b.value}
                    onClick={() => setBump(b.value)}
                    className={`flex-1 rounded-pill px-3 py-1.5 text-xs font-bold ${bump === b.value ? "bg-brand text-white" : "bg-canvas text-subtle"}`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between rounded-tile bg-canvas px-3 py-2">
              <span className="text-xs font-semibold text-subtle">{repo.version} →</span>
              <Pill tone="brand">v{next}</Pill>
            </div>
            <label className="block text-xs font-semibold text-subtle">
              Release notes (Markdown)
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="- What changed in this release"
                className="mt-1 h-24 w-full rounded-tile border border-line bg-canvas p-2 text-sm text-ink outline-none focus:border-brand"
              />
            </label>
          </div>
        </Card>

        <Card title="Release checklist">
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
        <Card title="CHANGELOG entry" right={<CopyButton text={changelog} />}>
          <CodeBlock text={changelog} max="14rem" />
        </Card>
        <Card title="Git commands" right={<CopyButton text={commands} />}>
          <CodeBlock text={commands} max="14rem" />
        </Card>
      </div>

      <Card title="Version matrix" right={<span className="text-xs text-subtle">{REPOS.length} repos</span>}>
        <div className="scroll-thin overflow-auto">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wide text-subtle">
                <th className="px-2 py-2 font-bold">Repo</th>
                <th className="px-2 py-2 font-bold">Version</th>
                <th className="px-2 py-2 font-bold">Role</th>
              </tr>
            </thead>
            <tbody>
              {REPOS.map((r) => (
                <tr key={r.repo} className={`border-t border-line/70 ${r.repo === repoId ? "bg-brandsoft/40" : ""}`}>
                  <td className="px-2 py-2 font-bold">{r.repo}</td>
                  <td className="px-2 py-2"><Pill tone="neutral">v{r.version}</Pill></td>
                  <td className="px-2 py-2 text-subtle">{r.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
