# Rename `firecrawl` to `webcrawl` Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rename all occurrences of `firecrawl` (preserving case) to `webcrawl` across tracked file contents, file/directory names, and project rules in `D:\work\webcrawl`.

**Architecture:** Use a Python script in the scratch directory with unit tests to perform (1) deepest-first `git mv` renames for files/directories containing `firecrawl`, and (2) case-preserving text replacement across tracked text files while skipping binary/media files. Afterward, sync `GEMINI.md`, `AGENTS.md`, and `CLAUDE.md` and run verification checks.

**Tech Stack:** Python 3.15, Git, Node.js / `pnpm.cmd` (when dependencies are installed).

**Spec:** `docs/superpowers/specs/2026-12-31-rename-firecrawl-to-webcrawl-design.md`

## Global Constraints

- Preserve case conventions: `firecrawl` → `webcrawl`, `Firecrawl` → `Webcrawl`, `FireCrawl` → `WebCrawl`, `FIRECRAWL` → `WEBCRAWL`.
- Never modify binary/media files (`.png`, `.jpg`, `.jpeg`, `.webp`, `.ico`, `.pdf`, `.woff*`, `.zip`, `.node`, etc.) or `.git/` internals.
- Use `git mv` for renaming tracked files and directories so Git history is preserved.
- Keep `GEMINI.md`, `AGENTS.md`, and `CLAUDE.md` synced at the repository root.
- Do not leave temporary helper scripts inside the repository; place any one-off scripts in the conversation scratch directory.

## Review Focus

- **Mixed/camelCase variants** (e.g. `fireCrawl`, `FireCrawl`, `FIRECRAWL_API_KEY`, `firecrawlClient`) — must map cleanly without corrupting surrounding casing.
- **Directory + file rename collisions on Windows (case-insensitive filesystem)** — renaming `FirecrawlClient.java` or nested `apps/api/native/crates/firecrawl-core/...` must happen deepest-first and handle Windows path case-insensitivity cleanly.
- **Binary files accidentally read as UTF-8** — must be detected and skipped by extension and null-byte check so no binary asset is corrupted.
- **Spec/plan files themselves** — `docs/superpowers/specs/2026-12-31-rename-firecrawl-to-webcrawl-design.md` and this plan document the rename from `firecrawl` to `webcrawl`, so they should not be blindly rewritten or should be excluded from the text replacement pass.
- **Remaining references** — after both passes, `git grep -i firecrawl` (excluding the spec/plan docs) must be audited so no unintended code, config, or doc references remain.

---

### Task 1: Create and Test the Case-Preserving Rename Script

**Files:**
- Create (in scratch): `C:\Users\Hp\.gemini\antigravity-cli\brain\ba12d5e6-b464-474e-930b-5b377ae354f4\scratch\rename_firecrawl.py`
- Create (in scratch): `C:\Users\Hp\.gemini\antigravity-cli\brain\ba12d5e6-b464-474e-930b-5b377ae354f4\scratch\test_rename_firecrawl.py`

**Interfaces:**
- Produces:
  - `replace_case_preserving(text: str) -> str`
  - `is_binary_bytes(data: bytes, path: str) -> bool`
  - `compute_renamed_path(path: str) -> str`

- [ ] **Step 1: Write the failing unit tests in `test_rename_firecrawl.py`**

```python
import unittest
from rename_firecrawl import replace_case_preserving, is_binary_bytes, compute_renamed_path

class TestRenameFirecrawl(unittest.TestCase):
    def test_case_preserving_variants(self):
        self.assertEqual(replace_case_preserving("firecrawl"), "webcrawl")
        self.assertEqual(replace_case_preserving("Firecrawl"), "Webcrawl")
        self.assertEqual(replace_case_preserving("FireCrawl"), "WebCrawl")
        self.assertEqual(replace_case_preserving("FIRECRAWL"), "WEBCRAWL")
        self.assertEqual(replace_case_preserving("fireCrawl"), "webCrawl")
        self.assertEqual(
            replace_case_preserving("FirecrawlClient and FIRECRAWL_API_KEY in firecrawl-core"),
            "WebcrawlClient and WEBCRAWL_API_KEY in webcrawl-core",
        )

    def test_binary_detection(self):
        self.assertTrue(is_binary_bytes(b"\x89PNG\r\n\x1a\n\x00", "logo.png"))
        self.assertTrue(is_binary_bytes(b"hello\x00world", "data.bin"))
        self.assertFalse(is_binary_bytes(b"const x = 'firecrawl';\n", "index.ts"))

    def test_compute_renamed_path(self):
        self.assertEqual(
            compute_renamed_path("apps/java-sdk/src/main/java/com/firecrawl/client/FirecrawlClient.java"),
            "apps/java-sdk/src/main/java/com/webcrawl/client/WebcrawlClient.java",
        )
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `python -m unittest C:\Users\Hp\.gemini\antigravity-cli\brain\ba12d5e6-b464-474e-930b-5b377ae354f4\scratch\test_rename_firecrawl.py`
Expected: FAIL with `ModuleNotFoundError` / `ImportError`.

- [ ] **Step 3: Implement `rename_firecrawl.py` in scratch**

Implement `replace_case_preserving(text: str) -> str` using case-insensitive regex matching `firecrawl` with per-match casing mapping (`FIRECRAWL` -> `WEBCRAWL`, `FireCrawl` -> `WebCrawl`, `Firecrawl` -> `Webcrawl`, `fireCrawl` -> `webCrawl`, `firecrawl` -> `webcrawl`, and fallback character-wise/prefix mapping), `is_binary_bytes(data: bytes, path: str) -> bool`, `compute_renamed_path(path: str) -> str`, plus CLI modes `--rename-paths` and `--replace-contents`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `python -m unittest C:\Users\Hp\.gemini\antigravity-cli\brain\ba12d5e6-b464-474e-930b-5b377ae354f4\scratch\test_rename_firecrawl.py`
Expected: `OK` (3 tests passed).

---

### Task 2: Rename `firecrawl`-Named Files and Directories via `git mv`

**Files:**
- Modify: All tracked files/directories matching `*firecrawl*` (case-insensitive) in `D:\work\webcrawl`.

**Interfaces:**
- Consumes: `compute_renamed_path(path: str) -> str` from `rename_firecrawl.py`.

- [ ] **Step 1: Dry-run path renames**

Run: `python C:\Users\Hp\.gemini\antigravity-cli\brain\ba12d5e6-b464-474e-930b-5b377ae354f4\scratch\rename_firecrawl.py --repo D:\work\webcrawl --rename-paths --dry-run`
Expected: Lists planned `git mv` operations cleanly with no collisions.

- [ ] **Step 2: Execute path renames**

Run: `python C:\Users\Hp\.gemini\antigravity-cli\brain\ba12d5e6-b464-474e-930b-5b377ae354f4\scratch\rename_firecrawl.py --repo D:\work\webcrawl --rename-paths`
Expected: Exit code 0; `git -C D:\work\webcrawl ls-files "*firecrawl*"` returns empty (excluding `docs/superpowers/`).

---

### Task 3: Replace `firecrawl` Inside Tracked Text Files

**Files:**
- Modify: All tracked text files in `D:\work\webcrawl` containing `firecrawl` (excluding `docs/superpowers/`).

**Interfaces:**
- Consumes: `replace_case_preserving(text: str) -> str` and `is_binary_bytes(data: bytes, path: str) -> bool` from `rename_firecrawl.py`.

- [ ] **Step 1: Execute content replacement**

Run: `python C:\Users\Hp\.gemini\antigravity-cli\brain\ba12d5e6-b464-474e-930b-5b377ae354f4\scratch\rename_firecrawl.py --repo D:\work\webcrawl --replace-contents`
Expected: Exit code 0; prints count of updated files and skipped binary files.

- [ ] **Step 2: Verify zero unintended `firecrawl` references remain**

Run: `git -C D:\work\webcrawl grep -i -l "firecrawl" -- ":!docs/superpowers/*"`
Expected: Empty output (or only binary/non-text files if any).

---

### Task 4: Sync Project Rules and Run Verification Checks

**Files:**
- Create: `D:\work\webcrawl\GEMINI.md`
- Modify: `D:\work\webcrawl\AGENTS.md`
- Modify: `D:\work\webcrawl\CLAUDE.md`

- [ ] **Step 1: Create `GEMINI.md` and sync `AGENTS.md` and `CLAUDE.md`**

Ensure all three files reflect `Webcrawl` (not `Firecrawl`), preserve all existing repo conventions (E2E `snips`, `scrapeTimeout`, `pnpm harness`, `knip` rule), and record the Windows `pnpm.cmd` PowerShell execution-policy learning.

- [ ] **Step 2: Verify repository state and available checks**

Run:
- `git -C D:\work\webcrawl status --short | Measure-Object -Line`
- `git -C D:\work\webcrawl grep -i -c "firecrawl" -- ":!docs/superpowers/*"`
- Check if `apps/api/node_modules` or `apps/js-sdk/node_modules` exists and run `pnpm.cmd` typecheck/tests if installed.
Expected: Clean `git grep` (0 matches outside `docs/superpowers/`), synced rule files, and passing checks for any installed packages.
