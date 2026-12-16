# resume-nextjs-static

A statically-exported Next.js (App Router) site.

This repo is configured for static output via `output: "export"` in [next.config.js](next.config.js).
That means `npm run build` produces a static site in the `out/` folder that you can deploy to any static host.

## Prereqs

- Node.js 24 (run `nvm use 24` if you use nvm)
- npm (or your preferred package manager)

## Develop

Install deps:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Then open http://localhost:3000

## Build a static export

```bash
npm run build
```

This generates a static site in `out/`.

### Preview the static build locally

Because this project is a static export, you typically preview by serving `out/` with a simple static file server:

```bash
npx serve out
```

(Alternatively: `cd out && python3 -m http.server 3000`.)

## Deploy

Deploy the contents of `out/` to any static hosting provider.

### Option A: Drag-and-drop / upload `out/`

- Netlify: deploy the `out/` folder (Build command: `npm run build`, Publish directory: `out`)
- Cloudflare Pages: Build command `npm run build`, Output directory `out`
- S3 / GCS / any static host: upload everything inside `out/`

### Option B: GitHub Pages (recommended for a simple resume site)

Two common approaches:

1. **Manual**

- Run `npm run build`
- Publish the generated `out/` folder to a `gh-pages` branch (or whatever your Pages source is)

2. **GitHub Actions**

- Add a workflow that installs deps, runs `npm run build`, and publishes `out/` to GitHub Pages.

Note: if you deploy under a subpath (e.g. `https://user.github.io/repo/`), you may need a `basePath` in `next.config.js`.

## Scripts

- `npm run dev`: start Next.js dev server
- `npm run build`: build + export to `out/`
- `npm run lint`: the existing script invokes `next lint`, which was removed in Next.js 16

## Notes

- `images.unoptimized = true` is set because Next Image Optimization is not available in a pure static export.
- `trailingSlash = true` is enabled to make the export friendlier for static hosts.
