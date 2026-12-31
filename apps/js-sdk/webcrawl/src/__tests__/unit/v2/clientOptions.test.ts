import { describe, it, expect } from 'vitest';
import { Webcrawl, WebcrawlClient, type WebcrawlClientOptions } from '../../../index';

describe('Webcrawl v2 Client Options', () => {
  it('should accept v2 options including timeoutMs, maxRetries, and backoffFactor', () => {
    const options: WebcrawlClientOptions = {
      apiKey: 'test-key',
      timeoutMs: 300,
      maxRetries: 5,
      backoffFactor: 0.5,
    };

    // Should not throw any type errors
    const client = new Webcrawl(options);
    
    expect(client).toBeDefined();
    expect(client).toBeInstanceOf(Webcrawl);
  });

  it('should work with minimal options', () => {
    const options: WebcrawlClientOptions = {
      apiKey: 'test-key',
    };

    const client = new Webcrawl(options);
    
    expect(client).toBeDefined();
    expect(client).toBeInstanceOf(Webcrawl);
  });

  it('should work with all v2 options', () => {
    const options: WebcrawlClientOptions = {
      apiKey: 'test-key',
      apiUrl: 'https://custom-api.webcrawl.dev',
      timeoutMs: 60000,
      maxRetries: 3,
      backoffFactor: 1.0,
    };

    const client = new Webcrawl(options);
    
    expect(client).toBeDefined();
    expect(client).toBeInstanceOf(Webcrawl);
  });

  it('should export WebcrawlClientOptions type', () => {
    // This test ensures the type is properly exported
    const options: WebcrawlClientOptions = {
      apiKey: 'test-key',
      timeoutMs: 300,
    };

    expect(options.timeoutMs).toBe(300);
    expect(options.apiKey).toBe('test-key');
  });

  it('should accept a string API key in Webcrawl constructor', () => {
    const client = new Webcrawl('test-key');

    expect(client).toBeDefined();
    expect(client).toBeInstanceOf(Webcrawl);
  });

  it('should accept a string API key in WebcrawlClient constructor', () => {
    const client = new WebcrawlClient('test-key');

    expect(client).toBeDefined();
    expect(client).toBeInstanceOf(WebcrawlClient);
  });

  it('should construct without an API key for the keyless free tier', () => {
    // No key: scrape/search/interact use the keyless free tier; the SDK no
    // longer throws at construction.
    expect(() => new Webcrawl('')).not.toThrow();
    expect(() => new Webcrawl('   ')).not.toThrow();
  });

  it('should provide v1 accessor when constructed with string', () => {
    const client = new Webcrawl('test-key');

    expect(client.v1).toBeDefined();
  });
});
