#stage 1 base

FROM node:26-alpine AS base

WORKDIR /app

RUN apk add --no-cache python3 make g++
RUN npm install -g npm@12

COPY package.json ./
RUN npm install 

# stage 2 development

FROM base AS development

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]

# stage 3 build

FROM base AS build

COPY . .
RUN npm run build

# stage 4 production

FROM nginx:alpine AS production

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 5173
