# syntax=docker/dockerfile:1
FROM oven/bun:1.5.0-alpine@sha256:7e147893b5d516a55e86dddb9e2613c9ff255533f43d88ae870f5fc86e897645 AS build
WORKDIR /app
COPY package.json bun.lock bunfig.toml ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build \
    && find dist -type f \
        \( -name '*.html' -o -name '*.css' -o -name '*.js' -o -name '*.mjs' \
           -o -name '*.json' -o -name '*.svg' -o -name '*.xml' -o -name '*.txt' \
           -o -name '*.webmanifest' \) \
        -exec gzip -9 -k {} +

FROM alpine:3.24@sha256:f59abe656b692d901e184be3445e084786602108599d2a51d229c0f5a48c71bf AS runtime
RUN apk upgrade --no-cache
WORKDIR /app
COPY --from=build /app/dist /app/dist
