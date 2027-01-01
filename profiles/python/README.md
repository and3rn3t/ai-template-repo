# Python profile

Baseline files and a small starter for pyproject-based Python CLIs / skills. `make new-repo TYPE=python`
copies all of it into a new repo and fills in the name; `make sync-apply` gives existing Python repos
only the managed files (`codeql.yml`, `.pre-commit-config.yaml`, `renovate.json`). Edit them here, not in `tools/`.

| File                      | Lands at                       | Notes                                                                  |
| ------------------------- | ------------------------------ | ---------------------------------------------------------------------- |
| `ci.yml`                  | `.github/workflows/ci.yml`     | calls `reusable-python-test.yml` (ruff, then pytest)                   |
| `codeql.yml`              | `.github/workflows/codeql.yml` | `languages: python`                                                    |
| `.pre-commit-config.yaml` | `.pre-commit-config.yaml`      | conventional-commit hook (`pre-commit install --hook-type commit-msg`) |
| `pyproject.toml`          | `pyproject.toml`               | `src/` layout, dev extras, ruff and pytest settings                    |
| `src/`, `tests/`          | same                           | an empty package and one test, so that CI passes from the first commit |
| `renovate.json`           | `renovate.json`                | standalone config; `make renovate-tier` adjusts per activity tier      |

Everything else (`.editorconfig`, `SECURITY.md`, community files, shared workflows)
comes from the repo root, same as every other repo type.
