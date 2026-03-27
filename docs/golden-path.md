# Golden Path

The primary workflow in Platform Portal is a paved path for creating a new service with consistent defaults.

## What the Template Produces

- a FastAPI service with health endpoints
- a Docker image build definition
- a Helm chart with deployment and ingress toggles
- an Argo CD application manifest
- a GitHub Actions CI workflow
- a catalog descriptor and service runbook

## Operator View

Platform teams use the template to standardize:

- repository structure
- deployment path
- ownership metadata
- local build and test commands
- release and rollback expectations

## Developer View

The expected flow is:

1. Open the scaffolder in Platform Portal.
2. Fill in service name, description, owner, system, port, and GitHub repo target.
3. Publish the new service repository to GitHub.
4. Register the service automatically in the catalog.
5. Use the generated Helm and Argo CD assets to promote the service into the delivery path.

The `examples/generated-service/` directory shows what a generated repository looks like after the template is applied.
