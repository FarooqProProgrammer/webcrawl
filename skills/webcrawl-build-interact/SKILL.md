---
name: webcrawl-build-interact
description: Integrate Webcrawl `/interact` into product code for dynamic pages and browser actions after scraping. Use when a feature needs clicks, form fills, pagination, authentication-aware flows, or other multi-step interactions that plain `/scrape` cannot complete.
license: ISC
metadata:
  author: webcrawl
  version: "0.1.0"
  homepage: https://www.webcrawl.dev
  source: https://github.com/webcrawl/skills
inputs:
  - name: WEBCRAWL_API_KEY
    description: Webcrawl API key for hosted Webcrawl requests.
    required: true
  - name: WEBCRAWL_API_URL
    description: Optional base URL for self-hosted Webcrawl deployments.
    required: false
---

# Webcrawl Build Interact

Use this when `/scrape` is not enough because the feature needs to act on the page.

## Use This When

- content appears only after clicks, typing, or navigation
- the feature needs forms, pagination, filters, or multi-step flows
- the product must stay in the same browser context after scraping

## Default Recommendations

- Start with `/scrape`, then escalate to `/interact`.
- Keep `/interact` scoped to the smallest browser workflow that unlocks the data.
- Use persistent profiles only when the feature truly needs authenticated state across sessions.

## Common Product Patterns

- search forms and faceted filters
- paginated result sets
- login-gated dashboards or tools
- flows where the page must be explored before extraction is complete

## Implementation Notes

- `/interact` is the right tool when the page must be manipulated, not just read.
- Keep prompts or action code specific to the product flow.
- If the use case is fully open-ended browser automation, evaluate whether a browser sandbox is a better product fit.

## Escalation Rules

- If the page can be read directly, stay on [webcrawl-build-scrape](../webcrawl-build-scrape/SKILL.md).

## Docs (Source of Truth)

Read the source-of-truth page for your project language before writing integration code:

- **Node / TypeScript**: [docs.webcrawl.dev/agent-source-of-truth/node](https://docs.webcrawl.dev/agent-source-of-truth/node)
- **Python**: [docs.webcrawl.dev/agent-source-of-truth/python](https://docs.webcrawl.dev/agent-source-of-truth/python)
- **Rust**: [docs.webcrawl.dev/agent-source-of-truth/rust](https://docs.webcrawl.dev/agent-source-of-truth/rust)
- **Java**: [docs.webcrawl.dev/agent-source-of-truth/java](https://docs.webcrawl.dev/agent-source-of-truth/java)
- **Elixir**: [docs.webcrawl.dev/agent-source-of-truth/elixir](https://docs.webcrawl.dev/agent-source-of-truth/elixir)
- **cURL / REST**: [docs.webcrawl.dev/agent-source-of-truth/curl](https://docs.webcrawl.dev/agent-source-of-truth/curl)

## See Also

- [webcrawl-build](../webcrawl-build/SKILL.md)
- [webcrawl-build-scrape](../webcrawl-build-scrape/SKILL.md)
- [webcrawl-build-search](../webcrawl-build-search/SKILL.md)
