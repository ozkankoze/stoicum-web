# stoicum.net — official STOICUM website

Static marketing site for the STOICUM app. Separate from the mobile app repo (`~/Developer/stoicum`).

- Next.js 16 (App Router, static export) · TypeScript · Tailwind CSS v4
- Local fonts (Cormorant Garamond, Inter), no external requests, no cookies, no analytics
- Output: plain HTML/CSS/JS in `out/` — hostable for free on Cloudflare Pages

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export → out/
npm start          # serve out/ at http://localhost:3000 (production preview)
npm run typecheck
```

## Pages

| Path | Content |
| --- | --- |
| `/` | Hero, Philosophy, 90-Day Journey (9 chapters), Academy (4 AI mentors), Listen to Wisdom, Daily Practice, Membership, final CTA |
| `/privacy/` | Privacy Policy — **DRAFT**, `[OWNER]` gaps marked |
| `/terms/` | Terms of Use — **DRAFT**, `[OWNER]` gaps marked |
| `/support/` | Contact + FAQ |
| `/journal/` | Article index (empty; see `src/lib/articles.ts`) |
| `/sitemap.xml`, `/robots.txt`, `/og.jpg` | SEO |

Content facts (chapters, mentors, audio titles) live in `src/lib/site.ts` and mirror the app's data. App Store and web sign-in are
rendered as "Coming soon" (never links) until `SITE.appStoreUrl` / `SITE.webAppUrl` are set.

## Deploy (Cloudflare Pages, free) — NOT done yet

1. Push this folder to a GitHub repo (e.g. `stoicum-web`).
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Framework preset: *None*. Build command: `npm run build`. Output directory: `out`. Env: `NODE_VERSION=22`.
4. Check the `*.pages.dev` preview.
5. Only after approval: Custom domains → add `stoicum.net` (and `www`). Cloudflare adds the CNAME itself; existing MX/SPF/DKIM/DMARC
   records for Email Routing and Resend are not touched.

## Before going live

- Owner + legal review of `/privacy` and `/terms`; remove the draft banner (`draft` prop in `LegalPage`).
- Fill `[OWNER]` items: controller name/address, legal bases, US transfers, KVKK notice, minimum age, refund wording, governing law.
- Schedule `ai_prune_requests(30)` in the backend (the 30-day metadata promise depends on it).
