<?php

declare(strict_types=1);

use Webcrawl\Laravel\Tools\WebcrawlSearch;
use GuzzleHttp\Psr7\Response;
use Illuminate\JsonSchema\JsonSchemaTypeFactory;
use Laravel\Ai\ObjectSchema;
use Laravel\Ai\Tools\Request;

it('searches the web and returns JSON results', function (): void {
    $history = new ArrayObject();
    $client = fakeWebcrawlClient([
        new Response(200, [], json_encode([
            'success' => true,
            'data' => [
                'web' => [
                    ['title' => 'Webcrawl', 'url' => 'https://webcrawl.dev', 'description' => 'Web data API', 'position' => 1],
                ],
            ],
        ])),
    ], $history);

    $result = (new WebcrawlSearch($client))->handle(new Request(['query' => 'webcrawl']));

    expect(json_decode($result, true))->toBe([
        ['title' => 'Webcrawl', 'url' => 'https://webcrawl.dev', 'description' => 'Web data API'],
    ]);

    $body = json_decode((string) $history[0]['request']->getBody(), true);
    expect($body['query'])->toBe('webcrawl');
    expect($body['limit'])->toBe(5);
    expect($body['integration'])->toBe('_laravel-ai');
});

it('clamps the limit between 1 and 20', function (): void {
    $history = new ArrayObject();
    $client = fakeWebcrawlClient([
        new Response(200, [], json_encode(['success' => true, 'data' => ['web' => []]])),
    ], $history);

    (new WebcrawlSearch($client))->handle(new Request(['query' => 'x', 'limit' => 99]));

    $body = json_decode((string) $history[0]['request']->getBody(), true);
    expect($body['limit'])->toBe(20);
});

it('reports when no results were found', function (): void {
    $client = fakeWebcrawlClient([
        new Response(200, [], json_encode(['success' => true, 'data' => ['web' => []]])),
    ]);

    $result = (new WebcrawlSearch($client))->handle(new Request(['query' => 'x']));

    expect($result)->toBe('No results found.');
});

it('surfaces a success:false envelope as an error instead of empty results', function (): void {
    $client = fakeWebcrawlClient([
        new Response(200, [], json_encode([
            'success' => false,
            'error' => 'DNS resolution failed for host: nosuchdomain.example',
        ])),
    ]);

    $result = (new WebcrawlSearch($client))->handle(new Request(['query' => 'nosuchdomain.example']));

    expect($result)->toStartWith('Webcrawl request failed: DNS resolution failed');
});

it('exposes name and a schema with required query and optional limit', function (): void {
    $tool = new WebcrawlSearch(fakeWebcrawlClient([]));

    expect($tool->name())->toBe('webcrawl_search');

    $types = $tool->schema(new JsonSchemaTypeFactory());
    expect($types)->toHaveKeys(['query', 'limit']);

    $jsonSchema = (new ObjectSchema($types))->toSchema();
    expect($jsonSchema['required'])->toContain('query');
    expect($jsonSchema['required'])->not->toContain('limit');
});
