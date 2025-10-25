
# Build frontend
FROM node:18-alpine AS build-frontend
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install --legacy-peer-deps
COPY client ./
RUN npm run build

# Runtime image
FROM node:18-alpine
WORKDIR /app
# Copy built frontend
COPY --from=build-frontend /app/client/dist ./client/dist
# Copy server and install deps
COPY server/package*.json ./server/
RUN npm install --prefix server --legacy-peer-deps
COPY server ./server

EXPOSE 8080
CMD ["node", "server/index.js"]
