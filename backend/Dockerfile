#stage 1 base

FROM node:22-alpine AS base

WORKDIR /app

RUN apk add --no-cache python3 make g++
RUN npm install -g npm@11

COPY package.json ./
RUN npm install 
# stage 2 development

FROM base AS development

COPY . .

EXPOSE 3000

CMD ["npm", "run", "start:dev"]


# 3 and 4 stage later 