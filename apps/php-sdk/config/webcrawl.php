<?php

declare(strict_types=1);

return [
    /*
    |--------------------------------------------------------------------------
    | Webcrawl API Key
    |--------------------------------------------------------------------------
    |
    | Your Webcrawl API key. Get one at https://webcrawl.dev.
    | Falls back to the WEBCRAWL_API_KEY environment variable.
    |
    */
    'api_key' => env('WEBCRAWL_API_KEY'),

    /*
    |--------------------------------------------------------------------------
    | Webcrawl API URL
    |--------------------------------------------------------------------------
    |
    | The base URL for the Webcrawl API.
    | Falls back to the WEBCRAWL_API_URL environment variable or the default.
    |
    */
    'api_url' => env('WEBCRAWL_API_URL', 'https://api.webcrawl.dev'),

    /*
    |--------------------------------------------------------------------------
    | Request Timeout
    |--------------------------------------------------------------------------
    |
    | The timeout in seconds for HTTP requests to the Webcrawl API.
    |
    */
    'timeout' => (float) env('WEBCRAWL_TIMEOUT', 300),

    /*
    |--------------------------------------------------------------------------
    | Max Retries
    |--------------------------------------------------------------------------
    |
    | The maximum number of times to retry a failed request.
    | Retryable errors: 408, 409, 502, 5xx, and connection failures.
    |
    */
    'max_retries' => (int) env('WEBCRAWL_MAX_RETRIES', 3),

    /*
    |--------------------------------------------------------------------------
    | Backoff Factor
    |--------------------------------------------------------------------------
    |
    | The exponential backoff factor in seconds for retries.
    | Delay = backoff_factor * 2^(attempt - 1)
    |
    */
    'backoff_factor' => (float) env('WEBCRAWL_BACKOFF_FACTOR', 0.5),
];
