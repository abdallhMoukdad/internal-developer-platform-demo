# Runbook

## Health Checks

- `GET /healthz`
- `GET /readyz`
- `GET /version`

## Rollback

1. Revert the problematic release in Git.
2. Restore the previous image tag in Helm values.
3. Allow Argo CD to resync the prior desired state.
