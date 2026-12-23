# Stufe 1: statische Seite bauen
FROM node:22-alpine AS builder
WORKDIR /app
ENV ASTRO_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG SITE_URL=https://max-starp.de
ARG ALLOW_INDEXING=false
ENV SITE_URL=$SITE_URL ALLOW_INDEXING=$ALLOW_INDEXING
RUN npm run build

# Stufe 2: nur die fertigen Dateien ausliefern (nginx ohne root, Port 8080)
FROM nginxinc/nginx-unprivileged:1.28-alpine AS runner
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1:8080/ || exit 1
