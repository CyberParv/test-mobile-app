# Build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY server/package.json ./
COPY server/tsconfig.json ./
COPY server/prisma ./prisma
RUN npm install
COPY server/src ./src
RUN npm run build

# Runtime stage
FROM node:18-alpine
WORKDIR /app
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/prisma ./prisma
ENV NODE_ENV=production
EXPOSE 4000
CMD ["node", "dist/index.js"]
