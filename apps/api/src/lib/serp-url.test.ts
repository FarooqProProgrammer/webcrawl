import { beforeEach, describe, expect, it, vi } from "vitest";

const mockConfig = vi.hoisted(() => ({
  SERP_SCRAPE_WARNING: undefined as boolean | undefined,
  SERP_SCRAPE_WARNING_TEAM_IDS: undefined as Array<string> | undefined,
  SERP_SCRAPE_WARNING_ROLLOUT_PERCENT: 0,
}));

vi.mock("../config", () => ({ config: mockConfig }));

import {
  detectSerpPage,
  serpScrapeWarning,
  serpScrapeWarningEnabled,
} from "./serp-url";

describe("detectSerpPage", () => {
  it.each([
    ["https://www.google.com/search?q=webcrawl", "Google"],
    ["https://google.com/search?q=webcrawl&hl=en", "Google"],
    ["https://www.google.co.uk/search?q=webcrawl", "Google"],
    ["https://www.google.com/search/?q=webcrawl", "Google"],
    ["https://www.bing.com/search?q=webcrawl", "Bing"],
    ["https://duckduckgo.com/?q=webcrawl", "DuckDuckGo"],
    ["https://html.duckduckgo.com/html/?q=webcrawl", "DuckDuckGo"],
    ["https://search.brave.com/search?q=webcrawl", "Brave"],
    ["https://search.yahoo.com/search?p=webcrawl", "Yahoo"],
    ["https://search.yahoo.co.jp/search?p=webcrawl", "Yahoo"],
    ["https://search.yahoo.com/search;_ylt=abc?p=webcrawl", "Yahoo"],
    ["https://lite.duckduckgo.com/lite/?q=webcrawl", "DuckDuckGo"],
    ["https://www.baidu.com/s?wd=webcrawl", "Baidu"],
    ["https://yandex.ru/search/?text=webcrawl", "Yandex"],
    ["https://www.ecosia.org/search?q=webcrawl", "Ecosia"],
    ["https://www.startpage.com/sp/search?query=webcrawl", "Startpage"],
  ])("detects %s as %s", (url, engine) => {
    expect(detectSerpPage(url)).toEqual({ engine, query: "webcrawl" });
  });

  it("decodes the query and caps its length", () => {
    expect(
      detectSerpPage("https://www.google.com/search?q=web+scraping%20api"),
    ).toEqual({ engine: "Google", query: "web scraping api" });
    const long = "a".repeat(500);
    expect(
      detectSerpPage(`https://www.bing.com/search?q=${long}`)?.query,
    ).toHaveLength(200);
  });

  it.each([
    // Other pages on search engine domains
    "https://www.google.com/",
    "https://www.google.com/maps/place/Paris",
    "https://www.google.com/search",
    "https://www.google.com/search?q=",
    "https://scholar.google.com/scholar?q=webcrawl",
    "https://docs.google.com/document/d/abc/edit",
    "https://www.bing.com/maps?q=paris",
    "https://duckduckgo.com/about",
    "https://www.baidu.com/s",
    "https://duckduckgo.com/about?q=webcrawl",
    "https://search.yahoo.com/searchfoo?p=webcrawl",
    // Look-alike hosts
    "https://google.example.com/search?q=webcrawl",
    "https://notgoogle.com/search?q=webcrawl",
    "https://example.com/search?q=webcrawl",
    // Not a URL
    "not a url",
    "ftp://www.google.com/search?q=webcrawl",
  ])("ignores %s", url => {
    expect(detectSerpPage(url)).toBeNull();
  });
});

describe("serpScrapeWarning", () => {
  it("names the engine and points to /search", () => {
    const warning = serpScrapeWarning("Google");
    expect(warning).toContain("Google search results page");
    expect(warning).toContain("/search endpoint");
    expect(warning).toContain("https://docs.webcrawl.dev/features/search");
  });
});

describe("serpScrapeWarningEnabled", () => {
  beforeEach(() => {
    mockConfig.SERP_SCRAPE_WARNING = undefined;
    mockConfig.SERP_SCRAPE_WARNING_TEAM_IDS = undefined;
    mockConfig.SERP_SCRAPE_WARNING_ROLLOUT_PERCENT = 0;
  });

  it("is off by default", () => {
    expect(serpScrapeWarningEnabled("team-a")).toBe(false);
  });

  it("is on for every team when SERP_SCRAPE_WARNING is set", () => {
    mockConfig.SERP_SCRAPE_WARNING = true;
    expect(serpScrapeWarningEnabled("team-a")).toBe(true);
  });

  it("is on only for listed teams", () => {
    mockConfig.SERP_SCRAPE_WARNING_TEAM_IDS = ["team-a"];
    expect(serpScrapeWarningEnabled("team-a")).toBe(true);
    expect(serpScrapeWarningEnabled("team-b")).toBe(false);
  });

  it("follows the rollout percent", () => {
    mockConfig.SERP_SCRAPE_WARNING_ROLLOUT_PERCENT = 100;
    expect(serpScrapeWarningEnabled("team-a")).toBe(true);
  });
});
