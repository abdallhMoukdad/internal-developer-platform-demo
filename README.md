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

## Verification

```sh
bash ./scripts/verify.sh
```

This verifies the Backstage workspace plus the generated-service example.

If your local network is too flaky for a full Backstage dependency install, you can still validate the generated-service example and workflow assets with:

```sh
SKIP_WORKSPACE=1 bash ./scripts/verify.sh
```

## Current Platform Scope

- `catalog/`: platform entities for systems, teams, services, and resources
- `docs/`: TechDocs content for the portal itself
- `templates/service-golden-path/`: Backstage scaffolder template for a standard service
- `examples/generated-service/`: sample service generated from the golden path
- `packages/app`: frontend shell and navigation branding
- `packages/backend`: backend plugin composition

## Platform Story

This portal intentionally connects the other portfolio repos into one platform narrative:

- `terraform-aws-network-foundation` models the infrastructure baseline
- `gitops-k8s-delivery` models the delivery path and GitOps workflow
- `observability-sre-lab` models the operational surface after deployment

The golden path template turns those building blocks into a repeatable starting point for new services.
