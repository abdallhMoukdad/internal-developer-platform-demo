# Internal Developer Platform Demo

A production-minded [Backstage](https://backstage.io) portal that demonstrates how a platform team can centralize service ownership, golden path templates, delivery workflows, and operational guidance.

## What This Repo Shows

- A curated software catalog for platform systems, services, and shared resources
- A Backstage portal configured for local development and production-oriented deployment
- TechDocs-backed platform documentation for architecture and operating model
- A foundation for scaffolder templates, GitHub integration, and developer self-service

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
- `packages/app`: frontend shell and navigation branding
- `packages/backend`: backend plugin composition

The next phases in this repo add a golden path service template, example generated service output, CI automation, and local verification tooling.
