# Rename `firecrawl` to `webcrawl` Design

## Intent & Why
Rebrand the repository from `firecrawl` to `webcrawl` as a standalone fork across code, packages, configuration, documentation, and file/directory names.

## Goals
- Replace `firecrawl` with `webcrawl` across tracked files while preserving case:
  - `firecrawl` → `webcrawl`
  - `Firecrawl` → `Webcrawl`
  - `FireCrawl` → `WebCrawl`
  - `FIRECRAWL` → `WEBCRAWL`
- Rename `firecrawl`-named files and directories using `git mv` (e.g. Rust crates `firecrawl-core` / `firecrawl-kinded-macro`, SDK modules/classes, `firecrawl-cli*`, `firecrawl-skills`, `firecrawl-workflows`, `skills/firecrawl-*`, `examples/*`).
- Keep `GEMINI.md`, `AGENTS.md`, and `CLAUDE.md` synced at the root with the updated project name and rules.
- Verify builds/checks (TypeScript, Rust `cargo check`, and available tests) pass after the rename.

## Non-Goals
- Rewriting or altering functional behavior beyond the rename.
- Changing binary/media asset pixels (e.g. `.png`, `.webp` images) — only filenames/references if applicable.

## Anti-Goals
- Breaking case sensitivity (e.g. turning `FirecrawlClient` into `webcrawlClient`).
- Corrupting binary files or `.git` internals by running blind text replacement on non-text files.

## Approaches
1. **Staged case-preserving monorepo rename (Chosen):**
   - Pass 1: Rename `firecrawl`-named files and directories (deepest paths first via `git mv`).
   - Pass 2: Run case-preserving text replacement on tracked text files (skipping binaries/media).
   - Pass 3: Verify Rust (`cargo check`), TypeScript/Node (`apps/api`), and SDK/skill references; fix any edge cases (such as `knip`, imports, or lockfiles).
   - Trade-off: Touches ~988+ files in one coordinated effort, but keeps all cross-references (crates, SDKs, CI, docs) consistent.
2. **Partial rename (docs/branding only):**
   - Leaves code symbols, crate names, and env vars as `firecrawl`. Rejected because the user approved the full monorepo rename.
3. **Manual per-package rename without scripting:**
   - Error-prone and slow across 988+ files. Rejected in favor of deterministic scripted replacement + verification.

## What's Left to the Builder
- Handle any case-insensitive edge cases, lockfile/workspace references, and `knip` / `cargo` / `tsc` verification.
