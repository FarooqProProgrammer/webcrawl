<h3 align="center">
  <a name="readme-top"></a>
  <img
    src="https://raw.githubusercontent.com/webcrawl/webcrawl/main/img/webcrawl_logo.png"
    height="200"
  >
</h3>

<div align="center">
  <a href="https://github.com/webcrawl/webcrawl/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/webcrawl/webcrawl" alt="License">
  </a>
  <a href="https://pepy.tech/project/webcrawl-py">
    <img src="https://static.pepy.tech/badge/webcrawl-py" alt="Downloads">
  </a>
  <a href="https://GitHub.com/webcrawl/webcrawl/graphs/contributors">
    <img src="https://img.shields.io/github/contributors/webcrawl/webcrawl.svg" alt="GitHub Contributors">
  </a>
  <a href="https://webcrawl.dev">
    <img src="https://img.shields.io/badge/Visit-webcrawl.dev-orange" alt="Visit webcrawl.dev">
  </a>
</div>

<div>
  <p align="center">
    <a href="https://twitter.com/webcrawl">
      <img src="https://img.shields.io/badge/Follow%20on%20X-000000?style=for-the-badge&logo=x&logoColor=white" alt="Follow on X" />
    </a>
    <a href="https://www.linkedin.com/company/104100957">
      <img src="https://img.shields.io/badge/Follow%20on%20LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="Follow on LinkedIn" />
    </a>
    <a href="https://discord.gg/webcrawl">
      <img src="https://img.shields.io/badge/Join%20our%20Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Join our Discord" />
    </a>
  </p>
</div>

---

# **🔥 Webcrawl**

**Knowledge infrastructure to make your agents smarter.**

Webcrawl connects your agents to the web, and to [Alexandria](#alexandria), our library of everything else. On the web, your agent can search, read any page and act on it. In Alexandria, it calls data providers for company filings, court records, research papers and more, and gets the answer from the source. It's one key, and it works in the tools your agents already use.

You can use Webcrawl three ways. This repo holds the code for Webcrawl Local and the self-hosted server, along with SDKs that work with all three.

- **[Webcrawl Local](#webcrawl-local).** One binary on your own machine. Clean Markdown, an MCP server for your agent, and the Webcrawl API on localhost.
- **[Webcrawl Cloud](#webcrawl-cloud).** Everything Local does, at scale, with nothing to run. Cloud adds search and [Alexandria](https://alexandria.webcrawl.dev).
- **[Self-hosting](#self-hosting).** Deploy the full Webcrawl server from `apps/api` on your own infrastructure.

Try it now, with no signup or API key:

```bash
npx -y webcrawl-cli@latest scrape https://webcrawl.dev
```

_Pst. Hey, you, join our stargazers :)_

<a href="https://github.com/webcrawl/webcrawl">
  <img src="https://img.shields.io/github/stars/webcrawl/webcrawl.svg?style=social&label=Star&maxAge=2592000" alt="GitHub stars">
</a>

---

## Webcrawl Cloud

Webcrawl Cloud runs everything Webcrawl Local does at scale, with no browser or machine of your own to look after. It also adds search, [Alexandria](#alexandria), Interact and Agent, all through a single API.

- **Works on the real web.** Handles JavaScript-heavy pages and dynamic apps.
- **Fast.** Built for real-time AI agents.
- **From the source.** With [Alexandria](#alexandria), your agent calls data providers for company filings, court records, research papers and more.
- **Clean Markdown or structured data.** Plus screenshots and more, so your AI agents spend fewer tokens.

[Webcrawl Keyless](https://www.webcrawl.dev/blog/webcrawl-keyless-launch) works with no API key or signup across MCP, the CLI and the API, capped per IP address per day. A free account adds 1,000 credits a month. For an API key, sign up at [webcrawl.dev](https://webcrawl.dev) and try it in the [playground](https://webcrawl.dev/playground).

### Search

Search the web and get full content from results.

```python
from webcrawl import Webcrawl

app = Webcrawl(api_key="fc-YOUR_API_KEY")

search_result = app.search("webcrawl", limit=5)
```

<details>
<summary><b>Node.js / cURL / CLI</b></summary>

**Node.js**
```javascript
import { Webcrawl } from 'webcrawl';

const app = new Webcrawl({apiKey: "fc-YOUR_API_KEY"});

app.search("webcrawl", { limit: 5 })
```

**cURL**
```bash
curl -X POST 'https://api.webcrawl.dev/v2/search' \
-H 'Authorization: Bearer fc-YOUR_API_KEY' \
-H 'Content-Type: application/json' \
-d '{
  "query": "webcrawl",
  "limit": 5
}'
```

**CLI**
```bash
webcrawl search "webcrawl" --limit 5
```
</details>

```json
[
  {
    "url": "https://webcrawl.dev",
    "title": "Webcrawl",
    "markdown": "Turn websites into..."
  },
  {
    "url": "https://docs.webcrawl.dev",
    "title": "Webcrawl Docs",
    "markdown": "# Getting Started..."
  }
]
```

### Scrape

Get clean Markdown, structured JSON, screenshots and more from any page.

```python
from webcrawl import Webcrawl

app = Webcrawl(api_key="fc-YOUR_API_KEY")

result = app.scrape('webcrawl.dev')
```

<details>
<summary><b>Node.js / cURL / CLI</b></summary>

**Node.js**
```javascript
import { Webcrawl } from 'webcrawl';

const app = new Webcrawl({ apiKey: "fc-YOUR_API_KEY" });

app.scrape('webcrawl.dev')
```

**cURL**
```bash
curl -X POST 'https://api.webcrawl.dev/v2/scrape' \
-H 'Authorization: Bearer fc-YOUR_API_KEY' \
-H 'Content-Type: application/json' \
-d '{
  "url": "webcrawl.dev"
}'
```

**CLI**
```bash
webcrawl scrape https://webcrawl.dev
webcrawl https://webcrawl.dev --only-main-content
```
</details>

```
# Webcrawl

Webcrawl helps AI agents search, scrape, and interact with the web.

## Features
- Search: Find information across the web
- Scrape: Clean data from any page
- Interact: Click, navigate, and operate pages
- Agent: Autonomous data gathering
```

### Interact

Scrape a page, then interact with it using AI prompts or code.

```python
from webcrawl import Webcrawl

app = Webcrawl(api_key="fc-YOUR_API_KEY")

result = app.scrape("https://amazon.com")
scrape_id = result.metadata.scrape_id

app.interact(scrape_id, prompt="Search for 'mechanical keyboard'")
app.interact(scrape_id, prompt="Click the first result")
```

<details>
<summary><b>Node.js / cURL / CLI</b></summary>

**Node.js**
```javascript
import { Webcrawl } from 'webcrawl';

const app = new Webcrawl({apiKey: "fc-YOUR_API_KEY"});

const result = await app.scrape("https://amazon.com");

await app.interact(result.metadata.scrapeId, {
  prompt: "Search for 'mechanical keyboard'"
});
await app.interact(result.metadata.scrapeId, {
  prompt: "Click the first result"
});
```

**cURL**
```bash
# 1. Scrape the page
curl -X POST 'https://api.webcrawl.dev/v2/scrape' \
-H 'Authorization: Bearer fc-YOUR_API_KEY' \
-H 'Content-Type: application/json' \
-d '{"url": "https://amazon.com"}'

# 2. Interact with the page (use scrapeId from step 1)
curl -X POST 'https://api.webcrawl.dev/v2/scrape/SCRAPE_ID/interact' \
-H 'Authorization: Bearer fc-YOUR_API_KEY' \
-H 'Content-Type: application/json' \
-d '{"prompt": "Search for mechanical keyboard"}'
```

**CLI**
```bash
webcrawl scrape https://amazon.com
webcrawl interact exec --prompt "Search for 'mechanical keyboard'"
webcrawl interact exec --prompt "Click the first result"
```
</details>

```json
{
  "success": true,
  "output": "Keyboard available at $100",
  "liveViewUrl": "https://liveview.webcrawl.dev/..."
}
```

### Agent

Describe what you need, and our AI agent searches, navigates and retrieves it with no URLs required.

```bash
curl -X POST 'https://api.webcrawl.dev/v2/agent' \
  -H 'Authorization: Bearer fc-YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "prompt": "Find the pricing plans for Notion"
  }'
```

```json
{
  "success": true,
  "data": {
    "result": "Notion offers the following pricing plans:\n\n1. Free - $0/month...\n2. Plus - $10/seat/month...\n3. Business - $18/seat/month...",
    "sources": ["https://www.notion.so/pricing"]
  }
}
```

Pass a schema to get structured data back.

```python
from webcrawl import Webcrawl
from pydantic import BaseModel, Field
from typing import List, Optional

app = Webcrawl(api_key="fc-YOUR_API_KEY")

class Founder(BaseModel):
    name: str = Field(description="Full name of the founder")
    role: Optional[str] = Field(None, description="Role or position")

class FoundersSchema(BaseModel):
    founders: List[Founder] = Field(description="List of founders")

result = app.agent(
    prompt="Find the founders of Webcrawl",
    schema=FoundersSchema
)

print(result.data)
```

The [Agent documentation](https://docs.webcrawl.dev/features/agent) covers starting URLs, effort levels and the `spark-2` model.

### Crawl

Crawl an entire website and get content from all pages.

```bash
curl -X POST 'https://api.webcrawl.dev/v2/crawl' \
  -H 'Authorization: Bearer fc-YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "url": "https://docs.webcrawl.dev",
    "limit": 100,
    "scrapeOptions": {
      "formats": ["markdown"]
    }
  }'
```

It returns a job ID, and the [SDKs](#sdks) poll it for you until the crawl finishes.

```json
{
  "success": true,
  "id": "123-456-789",
  "url": "https://api.webcrawl.dev/v2/crawl/123-456-789"
}
```

### Map

Discover all URLs on a website instantly.

```python
from webcrawl import Webcrawl

app = Webcrawl(api_key="fc-YOUR_API_KEY")

result = app.map("https://webcrawl.dev", search="pricing")
# Returns URLs ordered by relevance to "pricing"
```

### Batch Scrape

Scrape many URLs at once.

```python
from webcrawl import Webcrawl

app = Webcrawl(api_key="fc-YOUR_API_KEY")

job = app.batch_scrape([
    "https://webcrawl.dev",
    "https://docs.webcrawl.dev",
    "https://webcrawl.dev/pricing"
], formats=["markdown"])

for doc in job.data:
    print(doc.metadata.source_url)
```

### Alexandria

[Webcrawl Alexandria](https://alexandria.webcrawl.dev) is a library of data providers your agents can call. Available on Webcrawl Cloud. The best answer usually lives at the source, like a company's filings, a court's opinion, a research paper or a flight's live status. So your agent goes to the source instead of a page about it, and every answer shows where it came from. Data providers get paid when agents use their data. It all runs on the Webcrawl account, key and credits you already have. Already using the Webcrawl plugin or MCP? You already have Alexandria.

Your agent discovers a data tool, checks its inputs and price, then runs it. Discovery is free, and running a tool uses the credits listed on it. Install it in your AI agent from [alexandria.webcrawl.dev](https://alexandria.webcrawl.dev), or see the [Alexandria documentation](https://docs.webcrawl.dev/features/alexandria) for CLI, MCP, SDK and API usage. Webcrawl Local can use it once you sign in with `webcrawl-local login`.

### Connect your AI agent

The Webcrawl CLI gives your AI agent every Cloud tool with one command. It works with [Claude Code](https://claude.ai/code), [Antigravity](https://antigravity.google), [OpenCode](https://opencode.ai) and more, so restart your agent after installing.

```bash
npx -y webcrawl-cli@latest init --all --browser
```

Any MCP client can connect with this config.

```json
{
  "mcpServers": {
    "webcrawl-mcp": {
      "command": "npx",
      "args": ["-y", "webcrawl-mcp"],
      "env": {
        "WEBCRAWL_API_KEY": "fc-YOUR_API_KEY"
      }
    }
  }
}
```

An AI agent can sign up its user and get an API key by fetching the onboarding skill.

```bash
curl -s https://webcrawl.dev/agent-onboarding/SKILL.md
```

See the [Skill and CLI documentation](https://docs.webcrawl.dev/sdks/cli) for every command, and [webcrawl-mcp-server](https://github.com/webcrawl/webcrawl-mcp-server) for MCP.

### SDKs

The SDKs cover every Webcrawl feature and poll async jobs for you. They work with Webcrawl Cloud, and with Webcrawl Local once you set the API URL to `http://localhost:3002`.

#### Python

```bash
pip install webcrawl
```

```python
from webcrawl import Webcrawl

app = Webcrawl(api_key="fc-YOUR_API_KEY")

# Scrape a single URL
doc = app.scrape("https://webcrawl.dev", formats=["markdown"])
print(doc.markdown)

# Use the Agent for autonomous data gathering
result = app.agent(prompt="Find the founders of Stripe")
print(result.data)

# Crawl a website (automatically waits for completion)
docs = app.crawl("https://docs.webcrawl.dev", limit=50)
for doc in docs.data:
    print(doc.metadata.source_url, doc.markdown[:100])

# Search the web
results = app.search("best AI data tools 2024", limit=10)
print(results)
```

#### Node.js

```bash
npm install webcrawl
```

```javascript
import { Webcrawl } from 'webcrawl';

const app = new Webcrawl({ apiKey: 'fc-YOUR_API_KEY' });

// Scrape a single URL
const doc = await app.scrape('https://webcrawl.dev', { formats: ['markdown'] });
console.log(doc.markdown);

// Use the Agent for autonomous data gathering
const result = await app.agent({ prompt: 'Find the founders of Stripe' });
console.log(result.data);

// Crawl a website (automatically waits for completion)
const docs = await app.crawl('https://docs.webcrawl.dev', { limit: 50 });
docs.data.forEach(doc => {
    console.log(doc.metadata.sourceURL, doc.markdown.substring(0, 100));
});

// Search the web
const results = await app.search('best AI data tools 2024', { limit: 10 });
results.data.web.forEach(result => {
    console.log(`${result.title}: ${result.url}`);
});
```

#### More languages

| Language | Install | Guide |
|----------|---------|-------|
| Go | `go get github.com/webcrawl/webcrawl/apps/go-sdk` | [Go SDK](https://docs.webcrawl.dev/sdks/go) |
| Java | `com.webcrawl:webcrawl-java` from Maven Central | [Java SDK](https://docs.webcrawl.dev/sdks/java) |
| Rust | `cargo add webcrawl` | [Rust SDK](https://docs.webcrawl.dev/sdks/rust) |
| Ruby | `gem install webcrawl-sdk` | [Ruby SDK](https://docs.webcrawl.dev/sdks/ruby) |
| .NET | `dotnet add package webcrawl-sdk` | [.NET SDK](https://docs.webcrawl.dev/sdks/dotnet) |
| PHP | `composer require webcrawl/webcrawl-sdk` | [PHP SDK](https://docs.webcrawl.dev/sdks/php) |
| Elixir | `{:webcrawl, "~> 1.0"}` in `mix.exs` | [Elixir SDK](https://docs.webcrawl.dev/sdks/elixir) |

### Integrations

**AI agents and tools**
- [Webcrawl Skills Catalog](https://github.com/webcrawl/skills), installed with `npx skills add webcrawl/skills`
- [Webcrawl CLI](https://docs.webcrawl.dev/sdks/cli)
- [Webcrawl MCP](https://github.com/webcrawl/webcrawl-mcp-server)

The build skills for integrating Webcrawl into product code live in this repo under [`skills/`](./skills), and CI mirrors them into the catalog. To contribute a skill, send CLI skills (including the research and developer index skills) to [`webcrawl/cli`](https://github.com/webcrawl/cli), build and SDK skills to this repo's `skills/` folder, and workflow skills to [`webcrawl/webcrawl-workflows`](https://github.com/webcrawl/webcrawl-workflows). The catalog at [`webcrawl/skills`](https://github.com/webcrawl/skills) is read-only, so never open a PR against it directly.

**Platforms**
- [Lovable](https://docs.lovable.dev/integrations/webcrawl)
- [Zapier](https://zapier.com/apps/webcrawl/integrations)
- [n8n](https://n8n.io/integrations/webcrawl/)

[View all integrations →](https://www.webcrawl.dev/integrations)

**Missing your favorite tool?** [Open an issue](https://github.com/webcrawl/webcrawl/issues) and let us know!

### Resources

- [Documentation](https://docs.webcrawl.dev)
- [API Reference](https://docs.webcrawl.dev/api-reference/introduction)
- [Playground](https://webcrawl.dev/playground)
- [Changelog](https://webcrawl.dev/changelog)

---

## Webcrawl Local

[Webcrawl Local](apps/local) scrapes, crawls and maps from your own machine without a database, queue or container, and it reaches Webcrawl Cloud when your AI agents need search or Alexandria. It installs from crates.io. You need Rust and a C compiler, which on macOS means `xcode-select --install` and on Debian or Ubuntu means `build-essential`.

```bash
cargo install webcrawl-local
```

If you don't have Rust, [Webcrawl Cloud](#webcrawl-cloud) runs the same scrape with nothing to build and no signup.

```bash
npx -y webcrawl-cli@latest scrape https://webcrawl.dev
```

Scrape a page and print its markdown.

```bash
webcrawl-local scrape https://webcrawl.dev --markdown
```

Crawl a site and save one markdown file per page.

```bash
webcrawl-local crawl https://docs.webcrawl.dev --limit 50 --out ./pages
```

List every URL on a site.

```bash
webcrawl-local map https://webcrawl.dev
```

Pages that need JavaScript render in the Chrome or Chromium already on your machine, and PDFs and Office documents are parsed locally too. Without a browser, static pages still work and a page that needed one comes back with a warning.

### Add it to your AI agent

`init` finds Claude Code, Claude Desktop, Cursor, Windsurf, Gemini CLI and Codex on your machine and adds Webcrawl Local to each one as an MCP server. It backs up every config file first, and the MCP server itself needs Node.js 22 or newer.

```bash
webcrawl-local init
```

Restart your AI tool afterwards. Its scrape, crawl, map and batch scrape tools run on your machine, and the other Webcrawl tools go to Webcrawl Cloud.

### Run the Webcrawl API on localhost

`serve` answers the Webcrawl v2 API on port 3002, so code written for Webcrawl runs against it unchanged and local routes need no API key.

```bash
webcrawl-local serve
```

Point any Webcrawl SDK at it by setting the API URL.

```python
from webcrawl import Webcrawl

app = Webcrawl(api_url="http://localhost:3002")
print(app.scrape("https://webcrawl.dev").markdown)
```

The [Webcrawl Local README](apps/local) covers every command and option, the security defaults for `serve` and running it in Docker. Move to [Webcrawl Cloud](#webcrawl-cloud) when you need structured JSON, Interact, the Agent or scale beyond one machine.

---

## What runs where

| Feature | Webcrawl Local | Webcrawl Cloud |
|---------|-----------------|-----------------|
| [Scrape](#scrape) | Markdown, HTML, raw HTML and links | Adds structured JSON, summaries, screenshots and browser actions |
| [Crawl](#crawl), [Map](#map) and [Batch Scrape](#batch-scrape) | ✅ | ✅ |
| PDFs and Office documents | ✅ | ✅, plus [Parse](https://docs.webcrawl.dev/features/parse) for uploaded files |
| [Search](#search) | Through Webcrawl Cloud, no account needed | ✅ |
| [Alexandria](#alexandria) | Through Webcrawl Cloud after `webcrawl-local login` | ✅ |
| [Interact](#interact), [Agent](#agent) and [Monitor](https://docs.webcrawl.dev/features/monitoring) | | ✅ |

Scraping, crawling and mapping run on your machine. By default a single-page scrape that won't load there is fetched by Webcrawl Cloud instead and marked `"source": "webcrawl-cloud"` in the result. Those Cloud calls work without an account at a limited rate, and `webcrawl-local login` puts them on your Webcrawl account. Set `WEBCRAWL_CLOUD=off` to keep everything on your machine.

---

## Self-hosting

![Open Source vs Cloud](https://raw.githubusercontent.com/webcrawl/webcrawl/main/img/open-source-cloud.png)

[Webcrawl Local](#webcrawl-local) is the easiest way to run Webcrawl yourself. If you really want the full Webcrawl server with its own queues, workers and databases, all of it still lives in this repo and you can run it on your own infrastructure. If you'd rather not run anything yourself, [Webcrawl Cloud](#webcrawl-cloud) gives you every feature with no setup.

The server runs with Docker Compose alongside Redis, PostgreSQL and a browser service, and the [self-hosting guide](https://docs.webcrawl.dev/contributing/self-host) takes you from checkout to your first scrape.

[SELF_HOST.md](SELF_HOST.md) lists the services and settings for the revision you checked out, and larger deployments can start from the [Kubernetes manifests](examples/kubernetes/cluster-install) or the [Helm chart](examples/kubernetes/webcrawl-helm). Alexandria runs on Webcrawl Cloud, so the self-hosted server does not include it.

---

## Contributing

Webcrawl is open source because the infrastructure agents depend on should be open. Issues and pull requests are welcome. Please read the [Contributing Guide](https://github.com/webcrawl/webcrawl/blob/main/CONTRIBUTING.md) before you open one.

### Contributors

<a href="https://github.com/webcrawl/webcrawl/graphs/contributors">
  <img alt="contributors" src="https://contrib.rocks/image?repo=webcrawl/webcrawl"/>
</a>

---

## License

This project is primarily licensed under the GNU Affero General Public License v3.0 (AGPL-3.0). The SDKs and some UI components are licensed under the MIT License. See the LICENSE files in specific directories for details.

---

**It is the sole responsibility of end users to respect websites' policies when scraping.** Users are advised to adhere to applicable privacy policies and terms of use. By default, Webcrawl respects robots.txt directives. By using Webcrawl, you agree to comply with these conditions.

<p align="right" style="font-size: 14px; color: #555; margin-top: 20px;">
  <a href="#readme-top" style="text-decoration: none; color: #007bff; font-weight: bold;">
    ↑ Back to Top ↑
  </a>
</p>
