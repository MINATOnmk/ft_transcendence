NAME = clinicflow

# Let Compose parse .env so both tools use the same storage path.
define resolve_data_path
compose_env="$$(docker compose config --environment)" && \
data_path="$$(printf '%s\n' "$$compose_env" | sed -n 's/^DATA_PATH=//p')" && \
compose_home="$$(printf '%s\n' "$$compose_env" | sed -n 's/^HOME=//p')" && \
data_path="$${data_path:-$$compose_home/data/postgres}"
endef

all: up

up:
	@$(resolve_data_path) && mkdir -p "$$data_path"
	docker compose up -d --build

data-path:
	@$(resolve_data_path) && printf '%s\n' "$$data_path"

down:
	docker compose down

logs:
	docker compose logs -f


clean:
	docker compose down -v --rmi all --remove-orphans

fclean: clean
	docker system prune -a --volumes -f
	@$(resolve_data_path) && rm -rf -- "$$data_path"

re: fclean all

.PHONY: all up data-path down logs clean fclean re
