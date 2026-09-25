# Team Contributing Guidelines

## 1. Branch Naming Convention
Branches must start with an approved prefix followed by a short, hyphen-separated name:
- `feat/feature-name` (Building a new part of the website or API)
- `fix/bug-name` (Fixing broken code, errors, or crashes)
- `test/test-name` (Adding missing tests or correcting existing ones)
- `chore/task-name` (Updating Dockerfiles, the Makefile, .env, or package installations)
- `refactor/component` (Rewriting messy code to make it cleaner before the final evaluation, without changing how it works)
- `docs/doc-topic` (Updating the README.md or adding comments)

## 2. Pull Request Titles
PR titles must follow one of these formats:
- Conventional Commits: `type(scope): concise description`
- Branch-style (for default branch-derived titles): `type/short description`

- **Allowed Types:** `feat`, `fix`, `test`, `chore`, `refactor`, `docs`
- **Aallowed sScopes:** `frontend`, `backend`, `database`, `nginx`,    `infra`, `rooot`
- **Example:** `feat(backend ): implement queue assignment logic`

## 3. Workflow Steps
1. Always branch from an updated `main`.
2. Keep commits concise and meaningful.
3. Pull `main` into your feature branch before opening your PR to avoid merge conflicts.
4. Open your PR against `main`. Ensure all automated checks turn green.
5. Merge your PR and delete the remote branch.


git config core.hooksPath .githooks and ...
                

before push you have to do make or run this 
git config core.hooksPath .githooks
