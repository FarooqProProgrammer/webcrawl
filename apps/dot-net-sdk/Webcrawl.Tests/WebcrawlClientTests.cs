using Webcrawl.Exceptions;
using Webcrawl.Models;
using Xunit;

namespace Webcrawl.Tests;

public class WebcrawlClientTests
{
    [Fact]
    public void Constructor_AllowsEmptyApiKey_ForKeylessFreeTier()
    {
        // Clear env variable in case it's set
        Environment.SetEnvironmentVariable("WEBCRAWL_API_KEY", null);

        // No key: scrape/search use the keyless free tier; no longer throws.
        var client = new WebcrawlClient(apiKey: "");
        Assert.NotNull(client);
    }

    [Fact]
    public void Constructor_AllowsNullApiKey_ForKeylessFreeTier()
    {
        Environment.SetEnvironmentVariable("WEBCRAWL_API_KEY", null);

        var client = new WebcrawlClient(apiKey: null);
        Assert.NotNull(client);
    }

    [Fact]
    public void Constructor_AcceptsApiKey()
    {
        var client = new WebcrawlClient(apiKey: "fc-test-key");
        Assert.NotNull(client);
    }

    [Fact]
    public void Constructor_AcceptsCustomHttpClient()
    {
        var httpClient = new HttpClient { Timeout = TimeSpan.FromSeconds(10) };

        var client = new WebcrawlClient(
            apiKey: "fc-test-key",
            httpClient: httpClient);
        Assert.NotNull(client);
    }

    [Fact]
    public void Constructor_AcceptsCustomApiUrl()
    {
        var client = new WebcrawlClient(
            apiKey: "fc-test-key",
            apiUrl: "https://custom-api.webcrawl.dev");
        Assert.NotNull(client);
    }

    [Fact]
    public void Constructor_ReadsFromEnvironmentVariable()
    {
        Environment.SetEnvironmentVariable("WEBCRAWL_API_KEY", "fc-env-key");
        try
        {
            var client = new WebcrawlClient();
            Assert.NotNull(client);
        }
        finally
        {
            Environment.SetEnvironmentVariable("WEBCRAWL_API_KEY", null);
        }
    }

    [Fact]
    public async Task ScrapeAsync_RequiresUrl()
    {
        var client = new WebcrawlClient(apiKey: "fc-test-key");

        await Assert.ThrowsAsync<ArgumentNullException>(
            () => client.ScrapeAsync(null!));
    }

    [Fact]
    public async Task StartCrawlAsync_RequiresUrl()
    {
        var client = new WebcrawlClient(apiKey: "fc-test-key");

        await Assert.ThrowsAsync<ArgumentNullException>(
            () => client.StartCrawlAsync(null!));
    }

    [Fact]
    public async Task MapAsync_RequiresUrl()
    {
        var client = new WebcrawlClient(apiKey: "fc-test-key");

        await Assert.ThrowsAsync<ArgumentNullException>(
            () => client.MapAsync(null!));
    }

    [Fact]
    public async Task SearchAsync_RequiresQuery()
    {
        var client = new WebcrawlClient(apiKey: "fc-test-key");

        await Assert.ThrowsAsync<ArgumentNullException>(
            () => client.SearchAsync(null!));
    }

    [Fact]
    public async Task StartBatchScrapeAsync_RequiresUrls()
    {
        var client = new WebcrawlClient(apiKey: "fc-test-key");

        await Assert.ThrowsAsync<ArgumentNullException>(
            () => client.StartBatchScrapeAsync(null!));
    }

    [Fact]
    public async Task CancelCrawlAsync_RequiresJobId()
    {
        var client = new WebcrawlClient(apiKey: "fc-test-key");

        await Assert.ThrowsAsync<ArgumentNullException>(
            () => client.CancelCrawlAsync(null!));
    }

    [Fact]
    public async Task GetCrawlStatusAsync_RequiresJobId()
    {
        var client = new WebcrawlClient(apiKey: "fc-test-key");

        await Assert.ThrowsAsync<ArgumentNullException>(
            () => client.GetCrawlStatusAsync(null!));
    }
}
