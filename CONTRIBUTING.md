# Contributing to ft_transcendence

Welcome to the `ft_transcendence` project! As a 5-person engineering team building a multi-container architecture, a strict DevOps pipeline is essential to prevent merge conflicts, broken builds, and messy repository history. 

This repository is protected by automated Continuous Integration (CI) and Git hooks. Please read these guidelines carefully, as the server will automatically block any code that does not follow these rules.

## 1. Branch Naming Conventions

All feature branches must follow a strict naming format. Our local Git hooks and server-side CI will reject pushes from incorrectly named branches.

**Format:** `<type>/<short-description>`

**Allowed Types:**
* `feat/` - Developing a new feature
* `fix/` - Patching a bug
* `test/` - Adding or updating tests
* `chore/` - Maintenance tasks, dependency updates
* `refactor/` - Code changes that neither fix a bug nor add a feature
* `docs/` - Updating documentation

**Examples:**
* ✅ `feat/user-login-api`
* ✅ `fix/nginx-routing-error`
* ❌ `my-new-feature` (Will be rejected)
* ❌ `feat_login` (Must use a forward slash)

## 2. Commit & Pull Request Titles

We use **Squash and Merge** for all Pull Requests. This means your Pull Request Title will become the final, permanent commit on the `main` branch. 

Pull Request titles must strictly adhere to the Conventional Commits format and **must include a valid scope in parentheses**. Our GitHub Actions (`lint-pr.yml`) will fail and block the merge if the title is formatted incorrectly.

**Format:** `<type>(<scope>): <description in lowercase>`

### Allowed Types & Scopes

| Type | Description |
| :--- | :--- |
| **feat** | A new feature for the user |
| **fix** | A bug fix for the user |
| **test** | Adding missing tests or correcting existing tests |
| **chore** | Updating build tasks, package manager configs, etc. |
| **refactor** | A code change that neither fixes a bug nor adds a feature |
| **docs** | Documentation only changes |

| Mandatory Scope | Usage Area |
| :--- | :--- |
| **(frontend)** | Changes inside the frontend container (UI, components) |
| **(backend)** | Changes inside the backend container (API, auth, logic) |
| **(database)** | Schema updates, Postgres configurations, seeds |
| **(nginx)** | Reverse proxy rules, SSL certificates, routing |
| **(infra)** | Dockerfiles, `docker-compose.yml`, CI/CD workflows |
| **(root)** | Top-level repository files (e.g., `README.md`, `Makefile`) |

**Examples:**
* ✅ `feat(frontend): add two factor authentication modal`
* ✅ `fix(database): resolve timeout on user query`
* ✅ `chore(infra): update node version in github actions`
* ❌ `feat: add login` (Missing scope)
* ❌ `Update nginx config` (Missing type and scope)
* ❌ `fix(API): Fix Route` (Scope must be from the allowed list, description should be lowercase)

## 3. The Development Workflow

To ensure `main` remains stable, all code must pass through the following pipeline:

1. **Branch Off:** Always create a new branch from the latest `main`.
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/your-feature-name