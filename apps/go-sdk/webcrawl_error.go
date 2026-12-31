package webcrawl

import "fmt"

// RequiresAction describes an out-of-band step the API requires before the request can succeed.
type RequiresAction struct {
	// Type identifies the step, such as "accept_terms".
	Type string `json:"type"`
	// Terms names the provider whose terms must be accepted.
	Terms string `json:"terms,omitempty"`
	// Version is the terms version awaiting acceptance.
	Version string `json:"version,omitempty"`
	// URL is where the step can be completed.
	URL string `json:"url,omitempty"`
}

// WebcrawlError represents an error returned by the Webcrawl API.
type WebcrawlError struct {
	// StatusCode is the HTTP status code (0 if not an HTTP error).
	StatusCode int
	// ErrorCode is the API error code, if any.
	ErrorCode string
	// Message is the human-readable error message.
	Message string
	// RequiresAction is set when the API needs an out-of-band step first, such as accepting provider terms.
	RequiresAction *RequiresAction

	cause error
}

func (e *WebcrawlError) Error() string {
	if e.ErrorCode != "" {
		return fmt.Sprintf("webcrawl: HTTP %d [%s]: %s", e.StatusCode, e.ErrorCode, e.Message)
	}
	if e.StatusCode != 0 {
		return fmt.Sprintf("webcrawl: HTTP %d: %s", e.StatusCode, e.Message)
	}
	return fmt.Sprintf("webcrawl: %s", e.Message)
}

// Unwrap returns the transport or body-read error that caused the request to fail, if any,
// so callers can match it with errors.Is and errors.As.
func (e *WebcrawlError) Unwrap() error {
	return e.cause
}

// AuthenticationError is returned when the API key is invalid (HTTP 401).
type AuthenticationError struct {
	WebcrawlError
}

// RateLimitError is returned when the rate limit is exceeded (HTTP 429).
type RateLimitError struct {
	WebcrawlError
}

// JobTimeoutError is returned when an async job exceeds its timeout.
type JobTimeoutError struct {
	WebcrawlError
	// JobID is the ID of the timed-out job.
	JobID string
	// TimeoutSeconds is the timeout that was exceeded.
	TimeoutSeconds int
}

func (e *JobTimeoutError) Error() string {
	return fmt.Sprintf("webcrawl: job %s timed out after %d seconds", e.JobID, e.TimeoutSeconds)
}
