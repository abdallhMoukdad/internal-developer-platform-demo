# ${{ values.name }}

${{ values.description }}

## Local Development

```sh
python3 -m venv .venv
source .venv/bin/activate
make install
make run
```

## Platform Assets

- `catalog-info.yaml`: service metadata for Backstage
- `charts/service/`: Helm chart for Kubernetes deployment
- `argocd/application.yaml`: Argo CD application manifest
- `.github/workflows/ci.yaml`: baseline CI workflow
- `docs/runbook.md`: operator notes and rollback path
