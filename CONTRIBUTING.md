# Contributing to ft_transcendence

This file explains how to run the project and how we work together on it.
Read it once before your first pull request.

## Running the project

You need Docker with Docker Compose, and `make`.

1. Create your `.env` file from the example and fill in the values:

       cp .env.example .env

2. Start everything:

       make

3. Open https://localhost:5666 in your browser. The certificate is
   self-signed, so the browser will show a warning the first time. Accept it.

### Make commands

| Command      | What it does                                                    |
| :----------- | :-------------------------------------------------------------- |
| `make`       | Builds and starts all containers                                |
| `make down`  | Stops the containers. Your data is kept                         |
| `make logs`  | Shows the logs of all containers                                |
| `make clean` | Removes the containers, volumes and images of this project. The database files are kept |
| `make fclean`| Same as `clean`, and also deletes the database files            |
| `make re`    | `fclean` then `make`: a full restart with an empty database     |

`make fclean` and `make re` delete your local database. Only use them when you
want to start from zero.

### Where the database is stored

Postgres saves its files in a folder on your machine, so the data is kept when
the containers stop. The folder is set by `DATA_PATH` in `.env`:

    DATA_PATH=${HOME}/data/postgres

You can change it to any folder you want. At 42, the home folder is small, so
you may want to use goinfre:

    DATA_PATH=${HOME}/goinfre/data/postgres

You can also set it for one command only:

    make DATA_PATH=/some/other/folder

If `DATA_PATH` is missing, `~/data/postgres` is used.

## Branch names

Name your branch like this: `<type>/<short-description>`

The type is one of:

- `feat` for a new feature
- `fix` for a bug fix
- `test` for adding or updating tests
- `chore` for maintenance: dependencies, Docker, config
- `refactor` for code changes that do not add a feature or fix a bug
- `docs` for documentation

Good: `feat/user-login-api`, `fix/nginx-routing-error`

Bad: `my-new-feature` (no type), `feat_login` (use `/`, not `_`)

## Pull request titles

We merge pull requests with "Squash and merge", so the PR title becomes the
commit message on `main`. The `lint-pr.yml` check blocks the merge if the title
has the wrong format.

Format: `<type>(<scope>): <description in lowercase>`

The type is the same list as for branch names. The scope is required, but you
can choose any word that says what you changed, like `chat` or `auth`. These are
the common ones:

| Scope      | Use it for                                           |
| :--------- | :--------------------------------------------------- |
| `frontend` | UI, pages, components                                |
| `backend`  | API, auth, server logic                              |
| `database` | Schema, Postgres config                              |
| `nginx`    | Proxy rules, SSL, routing                            |
| `infra`    | Dockerfiles, `docker-compose.yml`, GitHub workflows  |
| `root`     | Files at the top of the repo, like `README.md` or `Makefile` |

Good:

- `feat(frontend): add two factor authentication modal`
- `fix(database): resolve timeout on user query`
- `chore(infra): update node version in github actions`

Bad:

- `feat: add login` (no scope)
- `Update nginx config` (no type and no scope)
- `fix(api): Fix route` (description not lowercase)

## Workflow

1. Start from the latest `main`:

       git checkout main
       git pull origin main
       git checkout -b feat/your-feature-name

2. Write your code and commit.
3. Push your branch and open a pull request to `main`.
4. Wait for the checks to pass:
   - `lint-pr.yml` checks the PR title.
   - `code-checks.yml` builds and lints the frontend and the backend.
   - `codeql.yml` scans the code for security problems.
   - `team-approval.yml` checks that a team member approved the PR.
5. Ask another team member to review it. You need 1 approval.
6. When the checks are green and the review is done, use "Squash and merge",
   then delete your branch.

Only the team can change the code: @youssefnjm, @itachiutchiha, @MINATOnmk,
@Captainbou and @mgarouj. Pull requests from anyone else are refused.