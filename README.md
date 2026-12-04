# 1thing.org — static site

A static rebuild of the Framer site, made with [Astro](https://astro.build). Same pages, same URLs, same design.

This replaces the earlier React (Create React App) version of the site, which is still in this repo's git history
(last commit `6032081` on `main`).

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs the finished site to dist/
```

## Where to edit things

| What | File |
|---|---|
| Impact numbers ($72,494, 100+, 19, 900+, 15 Victims) | `src/data/site.ts` → `impact` |
| Open volunteer roles (home page + application form) | `src/data/site.ts` → `openRoles` |
| Donate link, email, social links, nav menu, Google Analytics | `src/data/site.ts` |
| Form destination (contact, newsletter, volunteer form) | `src/data/site.ts` → `formEndpoint` |
| Home page sections, members, Take Actions list | `src/pages/index.astro` |
| Project pages | `src/pages/our-work_*.astro`, `src/pages/our-work-speed-match-nyc.astro` |
| Volunteer application form | `src/pages/get-involved.astro` |
| Header / footer | `src/components/Header.astro`, `src/components/Footer.astro` |
| Colors and fonts | `src/styles/global.css` |
| Images | `src/assets/images/` (resized and converted to WebP at build time) |

## Pages

| URL | File |
|---|---|
| `/` | `src/pages/index.astro` |
| `/our-work_tracker` | `src/pages/our-work_tracker.astro` |
| `/our-work_victim_fund` | `src/pages/our-work_victim_fund.astro` |
| `/our-work-speed-match-nyc` | `src/pages/our-work-speed-match-nyc.astro` |
| `/our-work_project_together` | `src/pages/our-work_project_together.astro` |
| `/get-involved` | `src/pages/get-involved.astro` |

The six unlinked Framer draft pages (`/about`, `/1thingstory`, `/old-home`, `/getinvolved-victim-found`,
`/getinvolved-volunteer`, `/-our-projects-hate-crime-tracker`) redirect to the closest live page — see `public/_redirects`.

## Forms

Framer handled form submissions itself; a static site needs a form service. Until `formEndpoint` is set,
forms show "this form isn't connected yet — email info@1thing.org".

1. Create a free account at [formspree.io](https://formspree.io) and a new form.
2. Paste its URL (e.g. `https://formspree.io/f/abcdwxyz`) into `formEndpoint` in `src/data/site.ts`.
3. Rebuild. All three forms send there; each submission includes a `form` field
   (`Contact`, `Newsletter`, `Volunteer application`) so you can tell them apart.

## Deploy (Cloudflare Pages, free)

1. Push this folder to a GitHub repository.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → connect the repository.
3. Build command `npm run build`, output directory `dist`.
4. Check the `*.pages.dev` preview, then add the custom domain `www.1thing.org` (and redirect `1thing.org` to it).
5. Cancel the Framer plan only after the new site is live on the domain.

Netlify works the same way (same build command and output folder; `_redirects` is supported).
