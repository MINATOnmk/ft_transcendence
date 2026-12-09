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

# stage 3 build

FROM base AS build

COPY . .

RUN npm run build && npm prune --omit=dev

# stage 4 production

FROM node:22-alpine AS production

WORKDIR /app
ENV NODE_ENV=production

COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/main.js"]
