# Naht site

The naht.dev landing page and documentation, built with **Svelte 5 (runes), TypeScript and Vite**,
on **bun 1.5.0** (`.bun-version`). The page shows a real three-way merge of `Jump.luau`
(`src/lib/landing/merge.ts`), the guarantees, the comparison with Rojo and Argon, and the three
commands to come from Rojo. A WebGL point field stitches the hero art together and stops when the
hero leaves the screen or the reader asks for reduced motion.

The docs pages are mdsvex files in `src/content/<locale>/<slug>.svx`, rendered under
`#/docs/<slug>`.

## Develop

```sh
cd site
bun install
bun run dev        # http://localhost:5173
```

## Checks

```sh
bun run format     # bun fmt
bun run lint       # bun fmt --check, then bun lint (oxlint, type-aware)
bun run check      # svelte-check
bun test           # merge, routes, search index, locale, dictionaries
bun run build      # static output in site/dist/
bun run verify     # all of the above, plus the bun version check
```

`vite.config.ts` sets `base: './'`, so `dist/` works from any path.

## Production (naht.dev)

The site is served **straight from disk** by the shared `edge` nginx reverse proxy (separate repo,
`EDGE_SITE=white`). There is **no per-site container** at runtime, no host port, and zero idle RAM.
The edge terminates TLS, enforces the Cloudflare-origin lock-down, and sets all security response
headers. **There is intentionally no deploy script, no webhook, and no CI publish step**: the build
is run by hand on the host.

```sh
# on the white production host, in /home/naht.dev (this directory)
docker compose up --build     # builds, copies ./dist onto the host, container exits 0
```

The edge mounts `/home/naht.dev/dist` read-only as `/var/www/naht` and serves it; rebuild to
publish a new version and the edge picks it up immediately (no reload needed).

- `Dockerfile`: **build-only** image (bun, pinned by digest). It builds the Vite SPA and
  pre-compresses every text asset (`gzip -9 -k`) so the edge serves the `.gz` via `gzip_static` with
  no request-time CPU. There is no runtime server stage.
- `docker-compose.yml`: a disposable `naht_build` service: it copies `/app/dist` (with the
  pre-compressed `.gz` alongside) onto the host `./dist`, then exits. No `web` network, no exposed
  port.
- `vite.config.ts` sets `build.sourcemap: false` so no original source or local paths ship.

The edge vhost (`nginx/white.conf` in the edge repo) owns the SPA fallback to `index.html`,
immutable caching for hashed assets, security headers, and the `naht/origin.{pem,key}` Cloudflare
Origin cert. Moving hosts also requires the naht.dev Cloudflare DNS to point at the white origin and
Authenticated Origin Pulls to stay enabled on the zone.

CI (`.github/workflows/ci.yml`) verifies the image builds and runs a Trivy scan (fails on
HIGH/CRITICAL), but never pushes it anywhere. TLS, the Cloudflare-origin lock-down, and DNS are
wired up at the edge (private infra), not described here.

## Language

The site speaks English or French, picked once from `navigator.languages`, English otherwise. There
is no toggle and nothing is stored. Every string lives in `src/i18n/en.ts` and `src/i18n/fr.ts`,
which share one shape, and the tests reject an empty string or a dash used as punctuation.

## Structure

| Path                           | Role                                                            |
| ------------------------------ | --------------------------------------------------------------- |
| `src/App.svelte`               | Routes the hash to the landing page, the docs or the legal page |
| `src/i18n/`                    | Dictionaries and the locale picked from the browser             |
| `src/lib/landing/`             | Hero, seam field, merge demo, guarantees, comparison, install   |
| `src/lib/docs/`                | Docs layout, sidebar, table of contents, search, callouts       |
| `src/lib/brand/`               | Logo, GitHub mark, stitch                                       |
| `src/app.css`                  | Colour tokens and base styles                                   |
| `scripts/check-bun-version.ts` | Keeps `.bun-version`, the Dockerfile and the local bun in step  |
