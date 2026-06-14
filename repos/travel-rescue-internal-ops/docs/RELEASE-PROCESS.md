# Release process

## Versioning
- Each repo carries its own SemVer in `package.json` + a `CHANGELOG.md`.
- The canonical repo (`travel-rescue-customer`) owns the backend; bump it when backend or customer-app code changes.
- The `travel-rescue-ecosystem` hub is re-bundled (snapshot of all repos) after a batch of changes lands.

## Branching
- Develop on the active feature branch; fast-forward `main` and push both (direct-to-main authorised during build).
- Commit footer: the session link.

## Per-push checklist
1. `pnpm --filter @rebound/backend test` + `typecheck` green (backend).
2. `tsc --noEmit` green for any touched app; web apps `build` clean.
3. Bump version + update `CHANGELOG.md`.
4. `bash scripts/make-release.sh` → versioned ZIP in `releases/` (git-ignored).
5. Refresh screenshots if UI changed.
6. Push branch + `main`.

## What ships where
- **In-scope repos** (customer, admin, partner) — pushed directly.
- **Manual repos** (servicer, driver, website, toolkit, ecosystem, internal-ops) — delivered as ZIPs; the
  operator pushes them. Use one self-contained command block per repo with a `git remote -v` verification
  step (a swapped remote once put driver code on the servicer repo — verification prevents recurrence).

## Tagging
- Tag `vX.Y.Z` per repo where the host allows tag pushes (some proxies reject tag refs — branches/main still carry the version).
