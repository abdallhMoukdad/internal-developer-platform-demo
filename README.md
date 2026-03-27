# Internal Developer Platform Demo

A production-minded [Backstage](https://backstage.io) portal that demonstrates how a platform team can centralize service ownership, golden path templates, delivery workflows, and operational guidance.

## What This Repo Shows

- A curated software catalog for platform systems, services, and shared resources
- A Backstage portal configured for local development and production-oriented deployment
- TechDocs-backed platform documentation for architecture and operating model
- A golden path scaffolder template for new services
- Example generated service output with Docker, Helm, Argo CD, and CI

## Local Development

```sh
corepack enable
yarn install
yarn start
```

The frontend runs on `http://localhost:3000` and the backend runs on `http://localhost:7007`.

## Current Platform Scope

- `catalog/`: platform entities for systems, teams, services, and resources
- `docs/`: TechDocs content for the portal itself
- `templates/service-golden-path/`: Backstage scaffolder template for a standard service
- `examples/generated-service/`: sample service generated from the golden path
- `packages/app`: frontend shell and navigation branding
- `packages/backend`: backend plugin composition
