# Sol Four

Studio landing page for [solfour.app](https://solfour.app).

A static [Astro](https://astro.build) + [Tailwind](https://tailwindcss.com) site. Game cards render from `data/games.json`. The studio mark appears in the hero (and as the favicon) via `public/favicon.svg`; it is not baked into the card or OG art, and it is not overlaid on the game cards.

The Areoid showcase card (`assets/games/areoid/card.png`, with `card.webp` and the landing-grid `card-512.webp`) is the art-approved 1024×1024 painting from December 2026. The page serves only `public/games/<slug>/card-512.webp`.

Runs-on icons on each card are a vendored monochrome Lucide (ISC; some paths also MIT/Feather) line set: browser, desktop, and phone or phone-and-tablet as the docs support, plus a users icon on Dust & Domes for 2-player multiplayer. There is no touch/hand icon. Paths and the license text live in `src/components/icons/lucide-LICENSE.txt` and `PlatformIcons.astro`. The play label is “Play in browser” with no Live status.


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

CI runs the same test, `astro check`, and build on pull requests. Pushes to `master` can deploy in two ways: a GitHub Pages job (this repo still ships `public/CNAME` = `solfour.app`) and a Cloudflare Pages job. DNS for `solfour.app` and the game subdomains is Andreas’s.

## Placeholders

- The wordmark is typeset `SOL FOUR` in Outfit Bold. The studio name is not locked, and there is no drawn wordmark yet.
- The tagline “Four games on Mars.” is a placeholder until Andreas picks one.
- Every game card links to its planned `*.solfour.app` host. DNS for those subdomains is Andreas’s.
- The footer credits Andreas and links to [github.com/anoff](https://github.com/anoff). The page has no About section and no Source on GitHub link.

## Cloudflare Pages setup

The deploy job runs only on a push to `master`. It is skipped (and does not fail the workflow) if the secrets below are missing, so pull-request checks stay green before the account is wired up.

Andreas needs to create and add:

1. A Cloudflare account. Copy the **Account ID** from the dashboard (Workers & Pages, or any domain’s overview).
2. An **API token** with the **Cloudflare Pages: Edit** permission (Account → Cloudflare Pages → Edit is enough).
3. A **Pages project** named `solfour` (or another name; see the variable below). The first successful deploy can also create a project of that name.
4. Two **GitHub repository secrets** on [anoff/solfour](https://github.com/anoff/solfour):
   - `CLOUDFLARE_API_TOKEN` — the API token
   - `CLOUDFLARE_ACCOUNT_ID` — the account ID
5. Optional **GitHub Actions variable** `CLOUDFLARE_PAGES_PROJECT` if the Pages project is not named `solfour`. The workflow defaults to `solfour`.
6. Optional **custom domain** on the Pages project (for example `solfour.app`) once DNS is pointed at Cloudflare. Do not put tokens or account IDs in this repo.

The project name used by the action is `wrangler.toml`’s `name` / the `--project-name` flag, not a secret.
