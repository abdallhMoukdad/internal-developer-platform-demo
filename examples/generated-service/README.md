# employee-ops-api

Internal employee operations API generated from the platform service golden path.

## Local Development

```sh
python3 -m venv .venv
source .venv/bin/activate
make install
make run
```

## Included Platform Assets

- FastAPI application with health and version endpoints
- GitHub Actions workflow for CI and image build
- Helm chart for Kubernetes deployment
- Argo CD application manifest
- Backstage catalog descriptor and service docs
