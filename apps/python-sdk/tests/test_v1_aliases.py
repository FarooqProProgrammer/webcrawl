import pytest
from unittest.mock import patch


ALIAS_MAP = {
    "scrape_url": "scrape",
    "crawl_url": "crawl",
    "map_url": "map",
    "async_crawl_url": "start_crawl",
    "check_crawl_status": "get_crawl_status",
    "check_crawl_errors": "get_crawl_errors",
    "batch_scrape_urls": "batch_scrape",
    "async_batch_scrape_urls": "start_batch_scrape",
    "check_batch_scrape_status": "get_batch_scrape_status",
    "check_batch_scrape_errors": "get_batch_scrape_errors",
}


class TestV2ClientAliases:
    def test_aliases_exist(self):
        from webcrawl.v2.client import WebcrawlClient
        client = WebcrawlClient(api_key="fc-test", api_url="http://localhost:9")
        for alias in ALIAS_MAP:
            assert hasattr(client, alias), f"Missing alias: {alias}"

    def test_aliases_delegate(self):
        from webcrawl.v2.client import WebcrawlClient
        client = WebcrawlClient(api_key="fc-test", api_url="http://localhost:9")
        sentinel = object()
        for alias, target in ALIAS_MAP.items():
            with patch.object(client, target, return_value=sentinel) as mock:
                result = getattr(client, alias)("arg1")
                mock.assert_called_once()
                assert result is sentinel


class TestTopLevelWebcrawlAliases:
    def test_aliases_exposed(self):
        from webcrawl import Webcrawl
        client = Webcrawl(api_key="fc-test", api_url="http://localhost:9")
        for alias in ALIAS_MAP:
            assert hasattr(client, alias), f"Missing on Webcrawl: {alias}"

    def test_aliases_delegate(self):
        from webcrawl import Webcrawl
        client = Webcrawl(api_key="fc-test", api_url="http://localhost:9")
        sentinel = object()
        for alias, target in ALIAS_MAP.items():
            with patch.object(client._v2_client, target, return_value=sentinel) as mock:
                result = getattr(client, alias)("arg1")
                mock.assert_called_once()
                assert result is sentinel


class TestAsyncWebcrawlAliases:
    def test_aliases_exposed(self):
        from webcrawl import AsyncWebcrawl
        client = AsyncWebcrawl(api_key="fc-test", api_url="http://localhost:9")
        for alias in ALIAS_MAP:
            assert hasattr(client, alias), f"Missing on AsyncWebcrawl: {alias}"
