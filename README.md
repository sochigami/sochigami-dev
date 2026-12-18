# sochigami website

Static site built with [Astro](https://astro.build), published to GitHub Pages. Bookings are handled by Zoho Bookings. See [PLAN.md](PLAN.md) for the design plan.

## Editing content

Everything lives in `src/content/`. Edit a file on GitHub (pencil icon) and commit to `main`: the site rebuilds in a couple of minutes. If something is missing or wrong, the build stops and the live site stays as it was. The error is shown under the repo's **Actions** tab.

| What | Where | Notes |
|---|---|---|
| Therapy session types | `sessions.json` | `zohoUrl` = that service's link from Zoho Bookings. Empty shows "Booking opens soon". |
| Therapists | `therapists/*.md` | One file per person. Text below the `---` is the bio. `draft: true` hides it. |
| Events | `events/*.md` | One file per event. `start`/`end` like `2027-01-24T10:30:00+05:30`. `venue` is required unless online. |
| Inspirations | `inspirations/*.md` | `evidence`: `well-researched`, `promising`, `personal-view` or `unsure`. |
| Moodboard | `moodboard.json` | `kind`: `image` (needs `image` and `alt`), `quote` (needs `text`) or `swatch` (needs `colour`). |
| Main booking page | `src/config/booking.ts` | `pageUrl`. Only `https://…zohobookings.in` / `.com` links are accepted. |

Never put clients' personal details in this repo. Booking data stays in Zoho.

Finished events move to "Past events" at the next build; the site also rebuilds daily at 01:00 IST.

## Running locally

Needs Node 22.23.4 or newer.

```powershell
npm install
```

```powershell
npm run dev
```

Then open http://localhost:4321. Use `npm run check` for type checks and `npm run build` for a production build in `dist/`.

## Holding page ("unfolding soon")

Until launch, www.sochigami.com shows only the holding page in `public/holding/index.html` (for every address). The full site is still checked and built on every push, just not published. Preview both locally with `npm run dev`: the holding page is at http://localhost:4321/holding/index.html.

**To launch the full site:** repo **Settings → Secrets and variables → Actions → Variables → New repository variable** `SITE_LIVE` = `true`, then re-run the "Deploy to GitHub Pages" workflow. Set it back to `false` (or delete it) to return to the holding page.

## Going live (one time, already done)

1. Push this folder to a GitHub repository.
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. Push to `main`; the site appears at `https://[user].github.io/[repo]/`.
4. Add the custom domain in **Settings → Pages**, set the Hostinger DNS records (see PLAN.md §3), verify the domain, and tick **Enforce HTTPS**.
