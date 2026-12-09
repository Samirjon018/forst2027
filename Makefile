.PHONY: dev build start docker-build docker-run lint

dev:
npm run dev

build:
npm run build

start:
npm run start

docker-build:
docker build -t frost27:latest .

docker-run:
docker run -p 3000:3000 frost27:latest

lint:
npm run lint
