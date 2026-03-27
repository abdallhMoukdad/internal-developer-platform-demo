#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

cd "${ROOT_DIR}"

corepack enable >/dev/null 2>&1 || true

if [[ "${SKIP_WORKSPACE:-0}" != "1" ]]; then
  echo "==> Installing workspace dependencies"
  yarn install --immutable

  echo "==> Checking formatting and lint"
  yarn prettier:check
  CI=1 yarn lint:all

  echo "==> Running Backstage tests"
  CI=1 yarn test --watch=false

  echo "==> Building backend"
  yarn build:backend
else
  echo "==> Skipping Backstage workspace validation"
fi

echo "==> Validating generated service example"
(
  cd examples/generated-service
  python3 -m venv .venv
  source .venv/bin/activate
  python -m pip install --upgrade pip >/dev/null
  pip install -r requirements.txt -r requirements-dev.txt >/dev/null
  PYTHONPATH=. pytest
)

if command -v helm >/dev/null 2>&1; then
  echo "==> Linting Helm chart"
  helm lint examples/generated-service/charts/service
fi

if command -v actionlint >/dev/null 2>&1; then
  echo "==> Validating GitHub Actions"
  actionlint
fi

echo "==> Verification complete"
