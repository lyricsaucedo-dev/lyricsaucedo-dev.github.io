# lyricsaucedo.dev

Static site for [lyricsaucedo.dev](https://lyricsaucedo.dev), hosted on Cloudflare Pages.

| Path | What it is |
| --- | --- |
| `/` | Link-in-bio for Instagram (`@lyricsaucedo.dev`) |
| `/portfolio` | Design and development portfolio |
| `/outis` | Outis product site |

`/portfolio` and `/outis` also work with a trailing slash.

## Edit the homepage links

Open [`links.js`](./links.js) and change the `window.SITE_LINKS` array. Each item needs a `title`, `subtitle`, and `href`. Set `external: true` for off-site URLs.

## Cloudflare Pages

1. In the Cloudflare dashboard, create a Pages project from this GitHub repository.
2. Use these build settings:
   - **Framework preset:** None
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/`
3. Attach the custom domain `lyricsaucedo.dev`.

`npm run build` copies the public site into `dist/` and skips any file over Cloudflare Pages' 25 MiB per-file limit. The unused `portfolio/assets/justhed.gif` source file is 32 MiB, so it stays in the repo and is left out of the Pages upload. The live portfolio uses `justhed.webp` and `justhed.png`.

Local preview:

```bash
npm run build
npm run preview
```

Then open `http://127.0.0.1:4173/`, `/portfolio`, and `/outis`.
