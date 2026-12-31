<?php

declare(strict_types=1);

use Webcrawl\Laravel\Tools\WebcrawlCrawl;
use Webcrawl\Laravel\Tools\WebcrawlMap;
use Webcrawl\Laravel\Tools\WebcrawlScrape;
use Webcrawl\Laravel\Tools\WebcrawlSearch;
use Webcrawl\Laravel\Tools\WebcrawlTools;
use GuzzleHttp\Psr7\Response;
use Laravel\Ai\Tools\Request;

it('returns one instance of each core tool', function (): void {
    $tools = WebcrawlTools::all();

    expect($tools)->toHaveCount(4);
    expect($tools[0])->toBeInstanceOf(WebcrawlScrape::class);
    expect($tools[1])->toBeInstanceOf(WebcrawlSearch::class);
    expect($tools[2])->toBeInstanceOf(WebcrawlMap::class);
    expect($tools[3])->toBeInstanceOf(WebcrawlCrawl::class);
});

it('passes an explicit client through to every tool', function (): void {
    $client = fakeWebcrawlClient([
        new Response(200, [], json_encode(['success' => true, 'data' => ['markdown' => '# Hi']])),
        new Response(200, [], json_encode(['success' => true, 'data' => [
            'web' => [['title' => 'T', 'url' => 'https://a.com', 'description' => 'D']],
        ]])),
        new Response(200, [], json_encode(['success' => true, 'data' => [
            'links' => [['url' => 'https://a.com']],
        ]])),
        new Response(200, [], json_encode(['success' => true, 'id' => 'job-1'])),
        new Response(200, [], json_encode([
            'success' => true, 'status' => 'completed', 'total' => 0, 'completed' => 0, 'data' => [],
        ])),
    ]);

    [$scrape, $search, $map, $crawl] = WebcrawlTools::all($client);

    expect($scrape->handle(new Request(['url' => 'https://example.com'])))->toBe('# Hi');
    expect($search->handle(new Request(['query' => 'hi'])))->toContain('https://a.com');
    expect($map->handle(new Request(['url' => 'https://example.com'])))->toContain('https://a.com');
    expect(json_decode($crawl->handle(new Request(['url' => 'https://example.com'])), true)['status'])
        ->toBe('completed');
});
