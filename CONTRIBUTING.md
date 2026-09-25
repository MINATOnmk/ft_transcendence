# Contributing to ft_transcendence

Welcome to the `ft_transcendence` project! As a 5-person engineering team building a multi-container architecture, a strict DevOps pipeline is essential to prevent merge conflicts, broken builds, and messy repository history. 

<<<<<<< HEAD
## 2. Pull Request Titles
PR titles must follow one of these formats:
- Conventional Commits: `type(scope): concise description`
- Branch-style (for default branch-derived titles): `type/short description`

- **Allowed Types:** `feat`, `fix`, `test`, `chore`, `refactor`, `docs`
- **Aallowed sScopes:** `frontend`, `backend`, `database`, `nginx`,    `infra`, `rooot`
- **Example:** `feat(backend ): implement queue assignment logic`
=======
This repository is protected by automated Continuous Integration (CI) and Git hooks. Please read these guidelines carefully, as the server will automatically block any code that does not follow these rules.

## 🚀 Initial Setup (Required)
>>>>>>> eb585b5a652633eb483b67ed214743515160e67f

To keep our repository history clean and prevent blocked Pull Requests, we use local Git hooks to validate branch names before you push. 

**Before pushing any code to GitHub, you must activate these hooks on your local machine.** You only need to do this **once** after cloning the repository. 

<<<<<<< HEAD
git config core.hooksPath .githooks and ...
                
=======
Choose one of the following methods:

### Option A: Using Make (Recommended)
If you build the project using the Makefile, the hooks will be configured automatically. Simply run:
>>>>>>> eb585b5a652633eb483b67ed214743515160e67f

    make setup

*(Note: adjust `make setup` to just `make` if you tied it to your default `all` rule).*

### Option B: Manual Configuration
If you want to start branching and coding before building the project, run this command in the root of the repository:

    git config core.hooksPath .githooks
    chmod +x .githooks/*

⚠️ **Important:** If you skip this step and push an incorrectly named branch, our GitHub Actions server-side bouncer (`lint-branch.yml`) will permanently block your Pull Request from merging into `main`.

---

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
* ❌ `my-new-feature` (Will be rejected locally)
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

1. **Verify Setup:** Ensure you have run `make setup` so your local hooks are active.
2. **Branch Off:** Always create a new branch from the latest `main`.

       git checkout main
       git pull origin main
       git checkout -b feat/your-feature-name

3. **Develop & Commit:** Write your code and make your commits locally.
4. **Open a Pull Request:** Push your branch to GitHub and open a PR against `main`. Ensure the PR title perfectly matches the formatting rules.
5. **Pass CI/CD Checks:** GitHub Actions will automatically run:
   * **Lint PR Title:** Verifies your PR title matches the required type and scope.
   * **Branch Validation:** Acts as a server-side backup to ensure the branch name is correct.
6. **Code Review:** At least one teammate should review the PR.
7. **Squash and Merge:** Once all checks are green, squash and merge the PR. Delete your feature branch afterward to keep the repository clean.