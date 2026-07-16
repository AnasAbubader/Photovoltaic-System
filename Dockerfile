# Build frontend assets in a separate stage
FROM node:20-slim AS frontend-build
WORKDIR /usr/src/app/view/frontend
COPY view/frontend/package*.json ./
RUN npm install
COPY view/frontend/ .
RUN npm run build

# Build backend image and copy frontend build artifacts
FROM node:20-slim AS backend
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install --production
COPY . .
COPY --from=frontend-build /usr/src/app/view/frontend/build ./view/frontend/build

ENV NODE_ENV=production
ENV PORT=5000
EXPOSE 5000
CMD ["node", "app.js"]
