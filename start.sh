#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "$0")"

# * choose the data path
if [ -n "${1:-}" ]; then
  MAKE_PATH="$1"
  COMPOSE_PATH="$1"
elif [ "$(uname -s)" = "Darwin" ]; then
  MAKE_PATH='/Users/$(USER)/data/postgres'
  COMPOSE_PATH='/Users/${USER}/data/postgres'
elif [ -d "/home/$USER/goinfre" ]; then
  MAKE_PATH='/home/$(USER)/goinfre/data/postgres'
  COMPOSE_PATH='/home/${USER}/goinfre/data/postgres'
else
  MAKE_PATH='/home/$(USER)/data/postgres'
  COMPOSE_PATH='/home/${USER}/data/postgres'
fi
REAL_PATH="${COMPOSE_PATH//'${USER}'/$USER}"

# * write it into the Makefile and docker-compose.yml (only the active lines, not the comments)
sed -i.bak -E "s#^DATA_PATH = .*#DATA_PATH = ${MAKE_PATH}#" Makefile
sed -i.bak -E "s#^([[:space:]]*)device: .*#\1device: ${COMPOSE_PATH}#" docker-compose.yml
rm -f Makefile.bak docker-compose.yml.bak

echo "data path: $REAL_PATH"

# * an existing volume keeps its old path, and compose refuses to reuse it if it changed
VOLUME="$(basename "$PWD" | tr '[:upper:]' '[:lower:]')_pg_data"
if docker volume inspect "$VOLUME" >/dev/null 2>&1; then
  OLD_PATH="$(docker volume inspect "$VOLUME" --format '{{ index .Options "device" }}')"
  if [ "$OLD_PATH" != "$REAL_PATH" ]; then
    echo "volume $VOLUME already exists with the path: $OLD_PATH"
    echo "to switch to the new path (the data in the old folder is kept on disk):"
    echo "  docker compose down && docker volume rm $VOLUME && ./start.sh"
    exit 1
  fi
fi

make ${2:-}
