# Architecture

Platform Portal is built on Backstage and organized around a few core concerns:

## Catalog

The catalog models:

- the platform engineering team
- the developer platform system
- shared resources such as networking, delivery, and observability
- reference services that demonstrate the expected platform contracts

## Portal Runtime

- `packages/app` provides the frontend shell and navigation
- `packages/backend` wires together catalog, scaffolder, search, auth, kubernetes, and techdocs plugins
- `app-config.yaml` is tuned for local development with SQLite and guest auth
- `app-config.production.yaml` switches the backend database to PostgreSQL for deployment

## Documentation

TechDocs is used to keep platform documentation close to the portal source. That makes the portal itself a cataloged, documented product rather than a one-off UI.
