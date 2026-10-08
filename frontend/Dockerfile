#stage 1 base

FROM node:20-alpine AS base

WORKDIR /app

COPY package*.json ./

RUN npm install 

# stage 2 development

FROM base AS development

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]

# 3 and 4 stage later 