// Placeholder v1 example (TypeScript)
// Mirrors the older SDK usage. Replace with your API key before running.

// import { Webcrawl } from 'webcrawl';
import Webcrawl from './webcrawl/src/index'

async function main() {
  const app = new Webcrawl({ apiKey: process.env.WEBCRAWL_API_KEY || 'fc-YOUR_API_KEY' });

  // Scrape a website (v1 style):
  const scrape = await app.v1.scrapeUrl('webcrawl.dev');
  if ((scrape as any).success) console.log((scrape as any).markdown);

  // Crawl a website (v1 style):
  const crawl = await app.v1.crawlUrl('mendable.ai', { excludePaths: ['blog/*'], limit: 3 });
  console.log(crawl);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

