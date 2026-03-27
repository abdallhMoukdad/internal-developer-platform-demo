# Runbook

## Local Startup

1. Run `corepack enable`.
2. Run `yarn install`.
3. Export `GITHUB_TOKEN` if you want GitHub-backed scaffolder publishing.
4. Run `yarn start`.

## Common Issues

### Template does not appear in the catalog

- confirm `templates/service-golden-path/template.yaml` exists
- restart the backend after changing `catalog.locations`
- check backend logs for catalog processing errors

### Generated service is missing ownership metadata

- verify the selected owner exists in `catalog/org.yaml`
- make sure the chosen system exists in `catalog/systems.yaml`

### TechDocs does not render

- confirm Docker is available locally because TechDocs generation is configured with `runIn: docker`
- verify `mkdocs.yml` and `docs/` exist in the cataloged entity
