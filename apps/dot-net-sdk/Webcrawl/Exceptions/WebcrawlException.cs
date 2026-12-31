namespace Webcrawl.Exceptions;

/// <summary>
/// Base exception for all Webcrawl SDK errors.
/// </summary>
public class WebcrawlException : Exception
{
    /// <summary>
    /// HTTP status code (0 if not an HTTP error).
    /// </summary>
    public int StatusCode { get; }

    /// <summary>
    /// Error code returned by the API, if any.
    /// </summary>
    public string? ErrorCode { get; }

    /// <summary>
    /// Additional error details from the API response.
    /// </summary>
    public object? Details { get; }

    public WebcrawlException(string message)
        : base(message)
    {
    }

    public WebcrawlException(string message, int statusCode)
        : base(message)
    {
        StatusCode = statusCode;
    }

    public WebcrawlException(string message, int statusCode, string? errorCode, object? details)
        : base(message)
    {
        StatusCode = statusCode;
        ErrorCode = errorCode;
        Details = details;
    }

    public WebcrawlException(string message, Exception innerException)
        : base(message, innerException)
    {
    }
}
