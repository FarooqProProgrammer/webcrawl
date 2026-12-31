<?php

declare(strict_types=1);

namespace Webcrawl\Laravel\Tools;

use Webcrawl\Client\WebcrawlClient;

final class WebcrawlTools
{
    private function __construct() {}

    /**
     * All core Webcrawl tools, ready to spread into an agent's tools() array.
     *
     * @return list<WebcrawlTool>
     */
    public static function all(?WebcrawlClient $client = null): array
    {
        return [
            new WebcrawlScrape($client),
            new WebcrawlSearch($client),
            new WebcrawlMap($client),
            new WebcrawlCrawl($client),
        ];
    }
}
