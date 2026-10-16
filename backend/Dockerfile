#stage 1 base

FROM node:20-alpine AS base

WORKDIR /app

COPY package*.json ./

RUN npm install 


# stage 2 development

FROM base AS development

COPY . .

EXPOSE 3000

CMD ["npm", "run", "start:dev"]


# 3 and 4 stage later 