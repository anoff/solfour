# Sol Four

Studio landing page for [solfour.app](https://solfour.app).

A static [Astro](https://astro.build) + [Tailwind](https://tailwindcss.com) site. Game cards render from `data/games.json`. The studio mark appears in the hero (and as the favicon) via `public/favicon.svg`; it is not baked into the card or OG art, and it is not overlaid on the game cards.

The Areoid showcase card (`assets/games/areoid/card.png`, with `card.webp` and the landing-grid `card-512.webp`) is the art-approved 1024×1024 painting from December 2026. The page serves only `public/games/<slug>/card-512.webp`.

Runs-on icons on each card are a vendored monochrome Lucide (ISC; some paths also MIT/Feather) line set: browser, desktop, and phone or phone-and-tablet as the docs support, plus a users icon on Domes for 2-player multiplayer. There is no touch/hand icon. Paths and the license text live in `src/components/icons/lucide-LICENSE.txt` and `PlatformIcons.astro`. The play label is “Play in browser” with no Live status.


## Develop

```sh
npm install
npm run dev
```

## Check and build

```sh
npm test
npm run check
npm run build
npm run preview
```

CI runs the same test, `astro check`, and build on pull requests. A GitHub Pages deploy job still runs on pushes to `master` (this repo ships `public/CNAME` = `solfour.app`). That GitHub Pages job is a team default, not Andreas’s rule; he can override or remove it. Cloudflare Pages is meant to be connected natively to this GitHub repo (see below), not deployed from Actions. DNS for `solfour.app` and the game subdomains is Andreas’s.

## Placeholders

- The wordmark is typeset `SOL FOUR` in Outfit Bold. The studio name is not locked, and there is no drawn wordmark yet.
- The tagline “Four games on Mars.” is a placeholder until Andreas picks one.
- Every game card links to its planned `*.solfour.app` host. DNS for those subdomains is Andreas’s.
- The footer credits Andreas and links to [github.com/anoff](https://github.com/anoff). The page has no About section and no Source on GitHub link.

## Cloudflare Pages setup

Every game (and this landing) deploys through Cloudflare Pages’ native GitHub connection. Builds run in Cloudflare when this repository is connected; GitHub Actions does not deploy to Cloudflare, and no Cloudflare API tokens, account IDs, or project-name variables belong in this repo.

Andreas’s steps:

1. In the Cloudflare dashboard, open **Workers & Pages** (or **Pages**), then **Create** and **Connect to Git**.
2. Authorize GitHub if asked, and select the **anoff/solfour** repository.
3. Set the project name to `solfour`.
4. Set the production branch to `master` (the repository default).
5. Choose the **Astro** framework preset. Confirm the build command is `npm run build` and the output directory is `dist`.
6. Node version: this repo’s `package.json` engines field is `>=22.23.4`, and GitHub Actions CI uses Node 22. There is no `.nvmrc`. Cloudflare Pages’ v3 build image already defaults to Node 22.23.4, so no environment variables are required. If a build runs on an older image, set a `NODE_VERSION` environment variable to `22`.
7. No other environment variables.
8. After the first deploy, add the custom domain `solfour.app` (or the agreed host) and point DNS at Cloudflare.

Keeping the GitHub Pages deploy job in this repository is a team default, not Andreas’s rule. He can override or remove it.
