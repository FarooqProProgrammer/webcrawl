/**
 * Webcrawl Java SDK: a type-safe client for the Webcrawl v2 API, the context API for AI agents.
 *
 * <p>Quick start:
 * <pre>{@code
 * import com.webcrawl.client.WebcrawlClient;
 * import com.webcrawl.models.*;
 *
 * WebcrawlClient client = WebcrawlClient.builder()
 *     .apiKey("fc-your-api-key")
 *     .build();
 *
 * Document doc = client.scrape("https://example.com",
 *     ScrapeOptions.builder()
 *         .formats(List.of("markdown"))
 *         .build());
 *
 * System.out.println(doc.getMarkdown());
 * }</pre>
 *
 * @see com.webcrawl.client.WebcrawlClient
 */
package com.webcrawl;
