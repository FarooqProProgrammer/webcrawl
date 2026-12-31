"""
Webcrawl Python SDK

"""

import logging
import os

from .client import Webcrawl, AsyncWebcrawl, WebcrawlApp, AsyncWebcrawlApp
from .v2.utils.v1_compat import ScrapeOptions
from .v2.methods.feedback import collect_feedback_tokens
from .v2.watcher import Watcher
from .v2.watcher_async import AsyncWatcher
from .v2.types import (
    AuditMetadata,
    DiscoveredTool,
    FindToolsData,
    AlexandriaCall,
    AlexandriaError,
    AlexandriaCallRating,
    AlexandriaCapabilityFeedback,
    AlexandriaFeedbackRequest,
    AlexandriaFeedbackResponse,
    AlexandriaProviderFeedback,
    AlexandriaRequestedWebsite,
    AlexandriaScrapeData,
    AlexandriaScrapeResult,
    ExchangeSearchResult,
)
from .v2.utils.error_handler import (
    CrawlJobTimeoutError,
    WebcrawlError,
    BadRequestError,
    UnauthorizedError,
    PaymentRequiredError,
    WebsiteNotSupportedError,
    ProviderTermsRequiredError,
    RequestTimeoutError,
    RateLimitError,
    InternalServerError,
    DNSResolutionError,
    TLSError,
)
from .v1 import (
    V1WebcrawlApp,
    AsyncV1WebcrawlApp,
    V1JsonConfig,
    V1ScrapeOptions,
    V1ChangeTrackingOptions,
)

__version__ = "4.63.0"

# Define the logger for the Webcrawl project
logger: logging.Logger = logging.getLogger("webcrawl")


def _configure_logger() -> None:
    """
    Configure the webcrawl logger for console output.

    The function attaches a handler for console output with a specific format and date
    format to the webcrawl logger.
    """
    try:
        formatter = logging.Formatter(
            "[%(asctime)s - %(name)s:%(lineno)d - %(levelname)s] %(message)s",
            datefmt="%Y-%m-%d %H:%M:%S",
        )

        console_handler = logging.StreamHandler()
        console_handler.setFormatter(formatter)

        logger.addHandler(console_handler)
    except Exception as e:
        logger.error("Failed to configure logging: %s", e)


def setup_logging() -> None:
    """Set up logging based on the WEBCRAWL_LOGGING_LEVEL environment variable."""
    if logger.hasHandlers():
        return

    if not (env := os.getenv("WEBCRAWL_LOGGING_LEVEL", "").upper()):
        logger.addHandler(logging.NullHandler()) 
        return

    _configure_logger()

    if env == "DEBUG":
        logger.setLevel(logging.DEBUG)
    elif env == "INFO":
        logger.setLevel(logging.INFO)
    elif env == "WARNING":
        logger.setLevel(logging.WARNING)
    elif env == "ERROR":
        logger.setLevel(logging.ERROR)
    elif env == "CRITICAL":
        logger.setLevel(logging.CRITICAL)
    else:
        logger.setLevel(logging.INFO)
        logger.warning("Unknown logging level: %s, defaulting to INFO", env)

setup_logging()
logger.debug("Debugging logger setup")

__all__ = [
    'Webcrawl',
    'AsyncWebcrawl',
    'WebcrawlApp',
    'AsyncWebcrawlApp',
    'ScrapeOptions',
    'Watcher',
    'AsyncWatcher',
    'AuditMetadata',
    'DiscoveredTool',
    'FindToolsData',
    'AlexandriaCall',
    'AlexandriaError',
    'AlexandriaCallRating',
    'AlexandriaCapabilityFeedback',
    'AlexandriaFeedbackRequest',
    'AlexandriaFeedbackResponse',
    'AlexandriaProviderFeedback',
    'AlexandriaRequestedWebsite',
    'AlexandriaScrapeData',
    'collect_feedback_tokens',
    'AlexandriaScrapeResult',
    'ExchangeSearchResult',
    'CrawlJobTimeoutError',
    'WebcrawlError',
    'BadRequestError',
    'UnauthorizedError',
    'PaymentRequiredError',
    'WebsiteNotSupportedError',
    'ProviderTermsRequiredError',
    'RequestTimeoutError',
    'RateLimitError',
    'InternalServerError',
    'DNSResolutionError',
    'TLSError',
    'V1WebcrawlApp',
    'AsyncV1WebcrawlApp',
    'V1JsonConfig',
    'V1ScrapeOptions',
    'V1ChangeTrackingOptions',
]
