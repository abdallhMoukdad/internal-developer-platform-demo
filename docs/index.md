# Platform Portal

Platform Portal is a Backstage-based internal developer portal that demonstrates how a small platform team can:

- model platform systems and resources in a software catalog
- give engineers a golden path for new services
- connect delivery, infrastructure, and observability into one operating surface

This repository is intentionally opinionated. It treats the portal as a product for developers rather than a generic dashboard.

## What the Portal Represents

- Terraform-managed AWS networking as the platform foundation
- GitOps-based Kubernetes delivery as the standard deployment path
- Shared observability tooling for metrics, logs, traces, and alerting

The catalog entities in this repo describe those capabilities as resources and reference implementations that application teams can build on top of.
