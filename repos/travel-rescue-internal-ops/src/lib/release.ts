/**
 * Release Console logic — the per-push release ritual as data: the repo/version
 * matrix, a semver bump, the checklist, a CHANGELOG stub and the exact git
 * commands. Mirrors docs/RELEASE-PROCESS.md so the doc and the tool can't drift.
 */

export type Repo = { repo: string; version: string; role: string; kind: "backend" | "app" | "web" | "tool" | "bundle" };

/** Current ecosystem versions (keep in sync on each release). */
export const REPOS: Repo[] = [
  { repo: "travel-rescue-customer", version: "0.28.1", role: "Canonical — customer Expo app + the Convex backend + shared packages", kind: "backend" },
  { repo: "travel-rescue-admin", version: "0.11.0", role: "Next.js admin & merchant console", kind: "web" },
  { repo: "travel-rescue-partner", version: "0.6.0", role: "Expo agent / spot / host app", kind: "app" },
  { repo: "travel-rescue-servicer", version: "0.5.0", role: "Expo maintenance app", kind: "app" },
  { repo: "travel-rescue-driver", version: "0.5.0", role: "Expo courier app", kind: "app" },
  { repo: "travel-rescue-website", version: "0.2.1", role: "Brandable marketing landing site", kind: "web" },
  { repo: "travel-rescue-operator-toolkit", version: "0.1.1", role: "B2B client toolkit (revenue · import · handbook)", kind: "tool" },
  { repo: "travel-rescue-internal-ops", version: "0.2.0", role: "Creators' internal ops console (this app)", kind: "tool" },
  { repo: "travel-rescue-ecosystem", version: "0.3.1", role: "Distribution bundle — full source of every repo", kind: "bundle" },
];

export const BRANCH = "claude/funny-pascal-w7i21n";

export type Bump = "patch" | "minor" | "major";

export function bumpVersion(v: string, kind: Bump): string {
  const [a, b, c] = v.split(".").map((n) => parseInt(n, 10) || 0);
  if (kind === "major") return `${a + 1}.0.0`;
  if (kind === "minor") return `${a}.${b + 1}.0`;
  return `${a}.${b}.${c + 1}`;
}

/** Whether this repo ships an installable backend / has a test suite to gate on. */
function hasBackend(repo: Repo): boolean {
  return repo.kind === "backend";
}

export function checklist(repo: Repo, to: string): string[] {
  const steps: string[] = [];
  if (hasBackend(repo)) {
    steps.push("pnpm --filter @rebound/backend test — suite green (84+ tests)");
    steps.push("pnpm --filter @rebound/backend typecheck — no errors");
  } else if (repo.kind === "tool" || repo.kind === "web") {
    steps.push("npm run build — compiles clean");
    steps.push("npm run typecheck — no errors (where present)");
  } else {
    steps.push("App boots on web export / Expo without runtime errors");
  }
  steps.push(`Bump version → ${to} in package.json`);
  steps.push("Update CHANGELOG.md with the entry below");
  steps.push("Capture/refresh screenshots if the UI changed");
  if (repo.kind === "bundle") steps.push("Re-vendor repos/ + refresh gallery/ + VERSIONS.md");
  steps.push("Build the delivered ZIP (npm run release / scripts/make-release.sh)");
  steps.push(`Commit, push ${BRANCH}, then fast-forward + push main`);
  steps.push(`Tag v${to}`);
  return steps;
}

export function changelogStub(to: string, date: string, notes: string): string {
  const body = notes.trim() || "_Describe what changed in this release._";
  return `## [${to}] — ${date}\n\n${body}\n`;
}

export function gitCommands(repo: Repo, to: string): string {
  return [
    `# ${repo.repo} → v${to}`,
    `git add -A`,
    `git commit -m "${repo.repo} v${to}"`,
    `git push -u origin ${BRANCH}`,
    `# fast-forward main to the same commit and push it:`,
    `git push origin ${BRANCH}:main`,
    `# tag the release:`,
    `git tag v${to} && git push origin v${to}`,
  ].join("\n");
}

export function today(): string {
  return new Date().toISOString().slice(0, 10);
}
