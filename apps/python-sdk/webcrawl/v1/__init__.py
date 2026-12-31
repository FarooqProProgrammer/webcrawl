"""
Webcrawl v1 API (Legacy)

This module provides the legacy v1 API for backward compatibility.

Usage:
    from webcrawl.v1 import V1WebcrawlApp
    app = V1WebcrawlApp(api_key="your-api-key")
    result = app.scrape_url("https://example.com")
"""

from .client import V1WebcrawlApp, AsyncV1WebcrawlApp, V1JsonConfig, V1ScrapeOptions, V1ChangeTrackingOptions

__all__ = ['V1WebcrawlApp', 'AsyncV1WebcrawlApp', 'V1JsonConfig', 'V1ScrapeOptions', 'V1ChangeTrackingOptions']