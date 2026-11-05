NAME = clinicflow
DATA_PATH = /home/$(USER)/goinfre/data/postgres
# DATA_PATH = /Users/mohammedali/Desktop/data

all: up

up:
	@mkdir -p $(DATA_PATH)
	docker compose up -d --build

down:
	docker compose down

logs:
	docker compose logs -f


clean:
	docker compose down -v --rmi all --remove-orphans

fclean: clean
	docker system prune -a --volumes -f
# 	docker run --rm -v /home/mboulagh/goinfre/data/postgres:/data alpine sh -c "rm -rf /data/*"
	@rm -rf $(DATA_PATH)

re: fclean all

.PHONY: all up down logs clean fclean re
