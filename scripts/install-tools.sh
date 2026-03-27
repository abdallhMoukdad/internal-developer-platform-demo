#!/usr/bin/env bash
set -euo pipefail

missing=0

for tool in node yarn python3 helm actionlint; do
  if ! command -v "${tool}" >/dev/null 2>&1; then
    echo "missing: ${tool}"
    missing=1
  else
    echo "found: ${tool} -> $(command -v "${tool}")"
  fi
done

if [[ "${missing}" -ne 0 ]]; then
  echo "Install the missing tools and rerun this script."
  exit 1
fi

echo "Tooling looks ready."
