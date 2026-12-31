import { generateURLPermutations } from "./crawl-redis";

describe("generateURLPermutations", () => {
  it("generates permutations correctly", () => {
    const bareHttps = generateURLPermutations("https://webcrawl.dev").map(
      x => x.href,
    );
    expect(bareHttps.length).toBe(12);
    expect(bareHttps.includes("https://webcrawl.dev/")).toBe(true);
    expect(bareHttps.includes("https://webcrawl.dev/index.html")).toBe(true);
    expect(bareHttps.includes("https://webcrawl.dev/index.php")).toBe(true);
    expect(bareHttps.includes("https://www.webcrawl.dev/")).toBe(true);
    expect(bareHttps.includes("https://www.webcrawl.dev/index.html")).toBe(
      true,
    );
    expect(bareHttps.includes("https://www.webcrawl.dev/index.php")).toBe(
      true,
    );
    expect(bareHttps.includes("http://webcrawl.dev/")).toBe(true);
    expect(bareHttps.includes("http://webcrawl.dev/index.html")).toBe(true);
    expect(bareHttps.includes("http://webcrawl.dev/index.php")).toBe(true);
    expect(bareHttps.includes("http://www.webcrawl.dev/")).toBe(true);
    expect(bareHttps.includes("http://www.webcrawl.dev/index.html")).toBe(
      true,
    );
    expect(bareHttps.includes("http://www.webcrawl.dev/index.php")).toBe(true);

    const bareHttp = generateURLPermutations("http://webcrawl.dev").map(
      x => x.href,
    );
    expect(bareHttp.length).toBe(12);
    expect(bareHttp.includes("https://webcrawl.dev/")).toBe(true);
    expect(bareHttp.includes("https://webcrawl.dev/index.html")).toBe(true);
    expect(bareHttp.includes("https://webcrawl.dev/index.php")).toBe(true);
    expect(bareHttp.includes("https://www.webcrawl.dev/")).toBe(true);
    expect(bareHttp.includes("https://www.webcrawl.dev/index.html")).toBe(
      true,
    );
    expect(bareHttp.includes("https://www.webcrawl.dev/index.php")).toBe(true);
    expect(bareHttp.includes("http://webcrawl.dev/")).toBe(true);
    expect(bareHttp.includes("http://webcrawl.dev/index.html")).toBe(true);
    expect(bareHttp.includes("http://webcrawl.dev/index.php")).toBe(true);
    expect(bareHttp.includes("http://www.webcrawl.dev/")).toBe(true);
    expect(bareHttp.includes("http://www.webcrawl.dev/index.html")).toBe(true);
    expect(bareHttp.includes("http://www.webcrawl.dev/index.php")).toBe(true);

    const wwwHttps = generateURLPermutations("https://www.webcrawl.dev").map(
      x => x.href,
    );
    expect(wwwHttps.length).toBe(12);
    expect(wwwHttps.includes("https://webcrawl.dev/")).toBe(true);
    expect(wwwHttps.includes("https://webcrawl.dev/index.html")).toBe(true);
    expect(wwwHttps.includes("https://webcrawl.dev/index.php")).toBe(true);
    expect(wwwHttps.includes("https://www.webcrawl.dev/")).toBe(true);
    expect(wwwHttps.includes("https://www.webcrawl.dev/index.html")).toBe(
      true,
    );
    expect(wwwHttps.includes("https://www.webcrawl.dev/index.php")).toBe(true);
    expect(wwwHttps.includes("http://webcrawl.dev/")).toBe(true);
    expect(wwwHttps.includes("http://webcrawl.dev/index.html")).toBe(true);
    expect(wwwHttps.includes("http://webcrawl.dev/index.php")).toBe(true);
    expect(wwwHttps.includes("http://www.webcrawl.dev/")).toBe(true);
    expect(wwwHttps.includes("http://www.webcrawl.dev/index.html")).toBe(true);
    expect(wwwHttps.includes("http://www.webcrawl.dev/index.php")).toBe(true);

    const wwwHttp = generateURLPermutations("http://www.webcrawl.dev").map(
      x => x.href,
    );
    expect(wwwHttp.length).toBe(12);
    expect(wwwHttp.includes("https://webcrawl.dev/")).toBe(true);
    expect(wwwHttp.includes("https://webcrawl.dev/index.html")).toBe(true);
    expect(wwwHttp.includes("https://webcrawl.dev/index.php")).toBe(true);
    expect(wwwHttp.includes("https://www.webcrawl.dev/")).toBe(true);
    expect(wwwHttp.includes("https://www.webcrawl.dev/index.html")).toBe(true);
    expect(wwwHttp.includes("https://www.webcrawl.dev/index.php")).toBe(true);
    expect(wwwHttp.includes("http://webcrawl.dev/")).toBe(true);
    expect(wwwHttp.includes("http://webcrawl.dev/index.html")).toBe(true);
    expect(wwwHttp.includes("http://webcrawl.dev/index.php")).toBe(true);
    expect(wwwHttp.includes("http://www.webcrawl.dev/")).toBe(true);
    expect(wwwHttp.includes("http://www.webcrawl.dev/index.html")).toBe(true);
    expect(wwwHttp.includes("http://www.webcrawl.dev/index.php")).toBe(true);
  });
});
