import { describe, it, expect } from "vitest";
import { Webcrawl, WebcrawlClient } from "../../../index";

describe("V2 prototype discoverability", () => {
  const app = new Webcrawl({ apiKey: "fc-test", apiUrl: "http://localhost:9" });

  it("exposes V2 methods on immediate Webcrawl prototype", () => {
    const names = Object.getOwnPropertyNames(Object.getPrototypeOf(app));

    expect(names).toEqual(
      expect.arrayContaining([
        "scrape",
        "search",
        "map",
        "crawl",
        "startCrawl",
        "getCrawlStatus",
        "batchScrape",
        "v1",
      ])
    );
  });

  it("preserves v1 getter on Webcrawl prototype", () => {
    const desc = Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(app),
      "v1"
    );
    expect(desc).toBeDefined();
    expect(desc!.get).toBeDefined();
  });

  it("copied descriptors are identical to V2 prototype originals", () => {
    for (const name of ["scrape", "search", "crawl", "map", "startCrawl"]) {
      const webcrawlDesc = Object.getOwnPropertyDescriptor(Webcrawl.prototype, name);
      const v2Desc = Object.getOwnPropertyDescriptor(WebcrawlClient.prototype, name);
      expect(webcrawlDesc).toBeDefined();
      expect(webcrawlDesc!.value).toBe(v2Desc!.value);
    }
  });

  it("copied method resolves this to the Webcrawl instance", async () => {
    const method = Object.getOwnPropertyDescriptor(Webcrawl.prototype, "scrape")!.value;
    await expect(method.call(app, "https://example.com")).rejects.toThrow();
  });
});
