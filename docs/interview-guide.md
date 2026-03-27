# Interview Guide

## Why Backstage

Backstage is used here as the control plane for developer experience:

- cataloging ownership and dependencies
- standardizing service creation
- linking delivery and operations into one interface

## Why the Golden Path Matters

The strongest signal in this repo is not that a portal exists. It is that the portal reduces variation by creating a consistent service starting point with:

- CI defaults
- containerization defaults
- Kubernetes deployment defaults
- Argo CD integration
- catalog registration

## How This Complements the Other Repos

- Terraform repo: shared infrastructure foundation
- GitOps repo: deploy path and release automation
- Observability repo: post-deployment signals and incident response

Together they form a more credible platform story than four unrelated demos.
