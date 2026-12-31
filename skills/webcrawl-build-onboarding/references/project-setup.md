# Project Setup

For hosted Webcrawl, add this to `.env`:

```dotenv
WEBCRAWL_API_KEY=fc-...
```

For self-hosted Webcrawl, add:

```dotenv
WEBCRAWL_API_KEY=fc-...
WEBCRAWL_API_URL=https://your-webcrawl-instance.example.com
```

Project setup guidance:

- Keep the key in environment variables or the platform secret manager.
- Do not hardcode credentials in source files.
- If the app has separate environments, mirror the key setup across development, preview, and production as needed.
