# Olet kotona Ky

The Finnish, English, and Russian site uses Vite, React, and TypeScript. The source copy and Finnish self-monitoring plan are in `content/`.

## Local development

Use Node.js 20.19 or later on the 20.x line, or Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

## Checks and preview

```sh
npm run typecheck
npm run lint
npm run build
npm run check:content
npm test
npm run preview
```

`npm test` rebuilds the site and starts its own preview on port 4173. It uses Microsoft Edge on Windows and Playwright's Chromium elsewhere. Install the browser with `npx playwright install msedge` on Windows if Edge is missing, or `npx playwright install chromium` elsewhere.

The content check compares the locale strings and rendered passages against their source files and verifies the original PDF. It allows only the English display changes approved in [PLAN.md](PLAN.md).

## Static hosting

The GitHub Pages workflow builds and publishes the site on pushes to `main`. The repository's Pages source must be set to **GitHub Actions**. The workflow reads the origin and base path from the repository's Pages settings.

Set `VITE_SITE_ORIGIN` to the final HTTP or HTTPS origin in the build environment, or in a local `.env.production` file. For example, `VITE_SITE_ORIGIN=https://example.com`. Leave out paths, query strings, and fragments. The default generated origin is `http://localhost:4173` for local preview.

For a site mounted under a path, set `VITE_BASE_PATH` with leading and trailing slashes, such as `/olet-kotona-ky/`. The default is `/`. Run `npm run build` and serve `dist/` at that path. Enable directory indexes for localized paths and configure the host to resolve slashless requests to the matching directory's `index.html`, or redirect to the trailing-slash URL. Serve these generated pages before any SPA fallback to the root index, so direct loads receive localized metadata. Serve `omavalvontasuunnitelma.pdf` as `application/pdf`.
