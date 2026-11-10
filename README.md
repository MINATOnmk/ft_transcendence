# ft_transcendence

Run `make up` to create the PostgreSQL data directory and start the application.
By default, data is stored in `$HOME/data/postgres` on both macOS and Linux.

If you use a different directory, set `DATA_PATH` once in your local `.env`:

```dotenv
DATA_PATH=/goinfre/${USER}/data/postgres
```

Use the directory that contains your existing database files. For example, if
your goinfre directory is under your home directory, use
`DATA_PATH=${HOME}/goinfre/data/postgres` instead.

The `.env` file is ignored by Git, so teammates can choose their own paths without
editing the Makefile or Compose file. Both tools read the same setting. Run
`make data-path` to see the resolved path.

An existing Docker volume keeps its original bind path. Keep `DATA_PATH` set to
that path if you want to keep using the same database. Changing it does not move
existing data; an existing volume must be recreated to use a different bind path.
