<?php

declare(strict_types=1);

namespace Webcrawl\Laravel;

use Webcrawl\Client\WebcrawlClient;
use Illuminate\Support\ServiceProvider;

class WebcrawlServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->mergeConfigFrom(__DIR__ . '/../../config/webcrawl.php', 'webcrawl');

        $this->app->singleton(WebcrawlClient::class, function ($app): WebcrawlClient {
            /** @var array<string, mixed> $config */
            $config = $app['config']->get('webcrawl', []);

            $apiKey = isset($config['api_key']) && is_string($config['api_key'])
                ? trim($config['api_key'])
                : null;

            if ($apiKey === '') {
                $apiKey = null;
            }

            return WebcrawlClient::create(
                apiKey: $apiKey,
                apiUrl: isset($config['api_url']) && is_string($config['api_url']) ? $config['api_url'] : null,
                timeoutSeconds: (float) ($config['timeout'] ?? 300),
                maxRetries: (int) ($config['max_retries'] ?? 3),
                backoffFactor: (float) ($config['backoff_factor'] ?? 0.5),
            );
        });

        $this->app->alias(WebcrawlClient::class, 'webcrawl');
    }

    public function boot(): void
    {
        if ($this->app->runningInConsole()) {
            $this->publishes([
                __DIR__ . '/../../config/webcrawl.php' => $this->app->configPath('webcrawl.php'),
            ], 'webcrawl-config');
        }
    }

    /** @return list<string> */
    public function provides(): array
    {
        return [WebcrawlClient::class, 'webcrawl'];
    }
}
