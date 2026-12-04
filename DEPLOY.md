# Deploy checklist: Framer → Cloudflare Pages

Ready in this repo: build settings (`npm run build` → `dist`), Node version (`.node-version`),
redirects for old draft pages (`public/_redirects`), cache headers (`public/_headers`), sitemap and robots.txt.

## Current DNS (recorded 2026-12-03, keep for rollback)

DNS is hosted at **Namecheap** (`dns1/dns2.registrar-servers.com`).

| Record | Value | Note |
|---|---|---|
| `www` CNAME | `sites.framer.app` | Framer site |
| `@` A | `31.43.161.6`, `31.43.160.6` | Framer site |
| `@` MX 1 | `aspmx.l.google.com` | **Google email — must keep** |
| `@` MX 5 | `alt1.aspmx.l.google.com` | **must keep** |
| `@` MX 5 | `alt2.aspmx.l.google.com` | **must keep** |
| `@` MX 10 | `aspmx2.googlemail.com` | **must keep** |
| `@` MX 10 | `aspmx3.googlemail.com` | **must keep** |

Also check Namecheap's Advanced DNS page for TXT records (Google site verification, SPF, DKIM).
Public lookups showed none, but copy anything listed there.

## 1. Code on GitHub

The site lives in `1thing-org/1thing.org` (branch `static-site-astro`, to be merged into `main`).
The repo is **public**, so never commit secrets. A Formspree form URL is fine to commit; it's public on the page anyway.

## 2. Create the Cloudflare Pages project (no effect on the live site)

1. Sign up or log in at dash.cloudflare.com.
2. **Workers & Pages → Create → Pages → Connect to Git →** pick `1thing-org/1thing.org`, production branch `main`.
   Until the branch is merged, Cloudflare builds a preview for `static-site-astro`, so you can check it first.
3. Framework preset **Astro**. Build command `npm run build`. Output directory `dist`.
4. Deploy. You get a preview URL like `https://1thing-org.pages.dev`.
5. Check it: every page, the Donate button, the phone menu, and the redirects
   (`/about` should go to `/#about-1-thing`).

## 3. Connect the forms (before going live)

1. Create a form at formspree.io, signed up with info@1thing.org.
2. Put its URL in `formEndpoint` in `src/data/site.ts`, then commit and push. Cloudflare rebuilds automatically.
3. Send a test from the contact form on the `pages.dev` preview, and confirm it arrives.

## 4. Switch the domain

Cloudflare Pages can only serve the bare domain `1thing.org` (not just `www`) when the domain's DNS is on Cloudflare.
Moving DNS to Cloudflare is free.

1. Cloudflare dashboard → **Add a domain** → `1thing.org` → Free plan. Cloudflare imports the existing records.
2. **Before continuing, check that all 5 Google MX records above were imported**, plus any TXT records. Add any that are missing.
3. Cloudflare shows two nameservers. In Namecheap: **Domain List → 1thing.org → Nameservers → Custom DNS** → enter them.
   The change takes from minutes to a few hours.
4. When Cloudflare says the domain is active: **Pages project → Custom domains** → add `www.1thing.org`, then `1thing.org`.
   Cloudflare replaces the old Framer records for you.
5. Optional: add a redirect from `1thing.org` to `https://www.1thing.org` (**Rules → Redirect Rules**).
6. Check it: https://www.1thing.org loads the new site with a padlock, and an email sent to info@1thing.org still arrives.

**Rollback:** in the Cloudflare DNS tab, set `www` back to CNAME `sites.framer.app` and `@` back to the two A records above.
Framer stays live until you cancel it.

## 5. After a week with no problems

- Remove the custom domain in Framer (Site Settings → Domains), then cancel the Framer plan.
- In Google Search Console, submit `https://www.1thing.org/sitemap.xml`.

---

### Alternative: keep DNS at Namecheap (use Netlify instead)

If you'd rather not move DNS: deploy on Netlify (it reads `netlify.toml`; `_redirects` and `_headers` work as-is).
In Namecheap, change only the website records. The MX records stay untouched:
- `www` CNAME → `<your-site>.netlify.app`
- `@` A → `75.2.60.5` (Netlify's load balancer, per Netlify docs; check their current value when you set it up)
