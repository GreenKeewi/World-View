# World View

World View is a public, investor-focused geopolitical intelligence dashboard built as an npm workspace monorepo.

## Database

This project is configured for **Neon only**.

Set the following variable in your local environment:

- `NEON_DATABASE_URL`

The Drizzle configuration and runtime DB client both read from that variable exclusively.
