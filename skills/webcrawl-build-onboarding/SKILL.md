---
name: webcrawl-build-onboarding
description: Get Webcrawl credentials and SDK setup into a project. Use when an application needs `WEBCRAWL_API_KEY`, when an agent should add Webcrawl to `.env`, when the user wants to authenticate Webcrawl for app code, or when choosing the first SDK and docs for a new Webcrawl integration. This skill includes its own browser auth flow, so it does not depend on the website onboarding skill.
license: ISC
metadata:
  author: webcrawl
  version: "0.1.0"
  homepage: https://www.webcrawl.dev
  source: https://github.com/webcrawl/skills
inputs:
  - name: WEBCRAWL_API_KEY
    description: Webcrawl API key used for hosted Webcrawl API requests.
    required: true
  - name: WEBCRAWL_API_URL
    description: Optional base URL for self-hosted Webcrawl deployments.
    required: false
references:
  - references/auth-flow.md
  - references/sdk-installation.md
  - references/project-setup.md
---

# Webcrawl Build Onboarding

Use this skill for the application-integration path from Webcrawl's onboarding flow.

## Install

If you haven't installed yet, one command sets up both the CLI tools
(for live web work) and the build skills (for app integration):

```bash
npx -y webcrawl-cli@latest init --all --browser
```

This installs the Webcrawl CLI, the CLI skills, and these build skills
together. It also opens browser auth so the human can sign in or create
an account. No separate `npx skills add` step is needed.

## Use This When

- a project needs `WEBCRAWL_API_KEY`
- the user wants Webcrawl wired into `.env`
- you are adding Webcrawl to an app for the first time
- you need to choose the first SDK or REST path

If the human still needs to sign up, sign in, or authorize access in the browser, use the auth flow reference in this skill.

If the project already uses [Stripe Projects](https://docs.webcrawl.dev/integrations/stripe-projects) (a `.projects/` directory, or `stripe projects status` succeeds), the key can come from there instead of the browser flow:

```bash
stripe projects add webcrawl/api --name webcrawl
stripe projects env --pull
```

`--name webcrawl` is what puts the key in `WEBCRAWL_API_KEY`; without it the CLI writes `WEBCRAWL_API_API_KEY`, which the SDKs do not read. Ignore the `WEBCRAWL_API_BASE_URL` the CLI also writes: the SDKs read `WEBCRAWL_API_URL`, and only for self-hosted deployments, so leave it unset for a hosted account. Paid plans are the human's call, since `stripe projects upgrade webcrawl` charges their card. The docs page carries the catalog and troubleshooting.

## Quick Start

If the user already has an API key, place it in `.env`:

```dotenv
WEBCRAWL_API_KEY=fc-...
```

If the project is self-hosted, also set:

```dotenv
WEBCRAWL_API_URL=https://your-webcrawl-instance.example.com
```

Then decide which integration path applies:

- **Fresh project** -> choose the target stack, install the SDK, add the first Webcrawl call, and run a smoke test
- **Existing project** -> inspect the repo first, then integrate Webcrawl where the project already handles third-party APIs and env vars

## What Do You Need?

| Task | Reference |
|---|---|
| **Run the browser auth flow and save `WEBCRAWL_API_KEY`** | [references/auth-flow.md](references/auth-flow.md) |
| **Provision the key through Stripe Projects** | [docs.webcrawl.dev/integrations/stripe-projects](https://docs.webcrawl.dev/integrations/stripe-projects) |
| **Install the right SDK** | [references/sdk-installation.md](references/sdk-installation.md) |
| **Put credentials into `.env` or project config** | [references/project-setup.md](references/project-setup.md) |
| **Choose the right endpoint after setup** | [webcrawl-build](../webcrawl-build/SKILL.md) |
| **Need live web tooling during this task** | The CLI skills are already installed from the same command |
| **Start implementation from a known URL** | [webcrawl-build-scrape](../webcrawl-build-scrape/SKILL.md) |
| **Start implementation from a query** | [webcrawl-build-search](../webcrawl-build-search/SKILL.md) |

## Docs (Source of Truth)

Read the source-of-truth page for your project language for SDK usage, schemas, and examples:

- **Node / TypeScript**: [docs.webcrawl.dev/agent-source-of-truth/node](https://docs.webcrawl.dev/agent-source-of-truth/node)
- **Python**: [docs.webcrawl.dev/agent-source-of-truth/python](https://docs.webcrawl.dev/agent-source-of-truth/python)
- **Rust**: [docs.webcrawl.dev/agent-source-of-truth/rust](https://docs.webcrawl.dev/agent-source-of-truth/rust)
- **Java**: [docs.webcrawl.dev/agent-source-of-truth/java](https://docs.webcrawl.dev/agent-source-of-truth/java)
- **Elixir**: [docs.webcrawl.dev/agent-source-of-truth/elixir](https://docs.webcrawl.dev/agent-source-of-truth/elixir)
- **cURL / REST**: [docs.webcrawl.dev/agent-source-of-truth/curl](https://docs.webcrawl.dev/agent-source-of-truth/curl)

## After Setup

Once the key is present:

1. decide whether this is a fresh project or an existing codebase
2. ask what Webcrawl should do in the product
3. pick the narrowest endpoint that matches that behavior
4. read the source-of-truth page for the project language before writing code
5. add the SDK or REST call in code
6. run a smoke test that proves one real Webcrawl request succeeds
7. use the endpoint-specific skills in this repo for implementation guidance
8. if you also need live web tooling during the current task, the CLI skills are already installed — use `webcrawl/cli`
