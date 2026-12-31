# Webcrawl Build Skills

Source of truth for the Webcrawl **build skills** — agent skills for integrating Webcrawl APIs into product code (SDKs, REST, endpoint selection, API keys).

Edit them here. CI mirrors this directory into the [`webcrawl/skills`](https://github.com/webcrawl/skills) catalog under `skills/build/`, which is where users install from:

```bash
npx skills add webcrawl/skills --skill webcrawl-build
```

Routing rule for other skill types: CLI skills (including the research/developer index skills) → [`webcrawl/cli`](https://github.com/webcrawl/cli). Workflow skills → [`webcrawl/webcrawl-workflows`](https://github.com/webcrawl/webcrawl-workflows). The catalog ([`webcrawl/skills`](https://github.com/webcrawl/skills)) is read-only.

Note: cross-skill links inside SKILL.md files are sibling-relative (`../webcrawl-x/SKILL.md`) on purpose — installed skills live flat in one directory, so the links resolve at install time even though some targets (e.g. the reference-index skills) are not present in this repo's tree.
