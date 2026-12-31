namespace Webcrawl.Exceptions;

/// <summary>
/// Thrown when the API returns a 401 Unauthorized response.
/// </summary>
public class AuthenticationException : WebcrawlException
{
    public AuthenticationException(string message, string? errorCode = null, object? details = null)
        : base(message, 401, errorCode, details)
    {
    }
}
