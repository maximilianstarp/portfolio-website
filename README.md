# portfolio-website

Source of my personal website at [max-starp.de](https://max-starp.de): projects, academics and
policy work, in German and English.

## Stack

- [Astro](https://astro.build) as a static site generator, no client-side JavaScript framework
- Plain CSS, self-hosted variable fonts (Newsreader, Inter, JetBrains Mono)
- Charts and diagrams as hand-written SVG, rendered at build time
- Images optimised at build time via `astro:assets` (WebP, metadata stripped)
- Served by an unprivileged nginx container (strict CSP, no cookies, no tracking)

## Structure

```
web/
├── src/data/site.ts     CV, projects and page content (bilingual, typed)
├── src/data/graph.ts    life-thread graph: strands, nodes, edges (private nodes never rendered)
├── src/i18n.ts          language helpers and UI strings
├── src/views/           page templates, shared by both languages
├── src/pages/           routes: German at /, English at /en
├── src/components/      story graph, plain CV, chart, diagram, timeline, story, portrait
├── Dockerfile           multi-stage build → nginx
└── nginx.conf           headers, clean URLs, 404
deploy/                  branch sync, server update (cron), reverse-proxy template, uninstall
```

## Development

Requires Node.js 22+.

```bash
cd web
npm install
npm run dev       # http://localhost:4321
npm run check     # type check
npm run build     # static output in web/dist
```

Production image locally:

```bash
cp .env.example .env
docker compose up -d --build   # http://127.0.0.1:8080
```

## Configuration

| Variable         | Purpose                                                         |
| ---------------- | --------------------------------------------------------------- |
| `SITE_URL`       | Canonical URL, used for hreflang links and the sitemap          |
| `ALLOW_INDEXING` | `false` adds `noindex` and a blocking `robots.txt`; `true` enables the sitemap |

## Branches

`dev` is for work in progress, `prod` is what is live. `deploy/sync-branches.sh` runs the
checks and fast-forwards `prod` to `dev`.

## Content

The code is public so it can be read. The texts, photos and personal data on the site are
my own and may not be reused without permission.
