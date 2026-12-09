ENV_DATA_PATH := $(shell [ -f .env ] && eval echo "$$(sed -n 's/^DATA_PATH=//p' .env | tail -1)")
DATA_PATH ?= $(or $(ENV_DATA_PATH),$(HOME)/data/postgres)
export DATA_PATH

all: up

up: check-env
	@mkdir -p "$(DATA_PATH)"
	docker compose up -d --build

dev: check-env
	@mkdir -p "$(DATA_PATH)"
	docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d --build

check-env:
	@test -f .env || (echo "Missing .env: copy .env.example to .env and fill it" && exit 1)

down:
	docker compose down

logs:
	docker compose logs -f

clean:
	docker compose down -v --rmi all --remove-orphans

fclean: clean
	@if [ -n "$(DATA_PATH)" ] && [ -d "$(DATA_PATH)" ]; then \
		docker run --rm -v "$(DATA_PATH)":/data alpine \
			sh -c '[ ! -f /data/PG_VERSION ] || find /data -mindepth 1 -delete'; \
		rmdir "$(DATA_PATH)" 2>/dev/null \
			|| echo "$(DATA_PATH) is not a postgres folder, not deleted"; \
	fi

re: fclean all

.PHONY: all up dev check-env down logs clean fclean re
