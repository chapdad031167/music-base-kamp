# Music Base Kamp — Next Steps (as of July 30, 2026)

## Live site: https://musicbasekamp.netlify.app

Deployed via Netlify (project `musicbasekamp`, team ChapDad), auto-deploys on
every push to `main` at https://github.com/chapdad031167/music-base-kamp.
Site verified live: content, assets, structured data, thanks page all good.
SEO pass done against the netlify.app URL (canonical, og:url, absolute
og:image, JSON-LD url, robots.txt, sitemap.xml).

## Remaining — Josh, in Netlify (new UI: click the project, then left sidebar)

1. **Forms → Enable form detection**, then **Deploys → Trigger deploy →
   Deploy project** (the rebuild is what registers the form)
2. **Project configuration → Notifications → Form submission notifications →
   Add notification → Email** → mckamper@gmail.com
3. Submit a **test message** through the live contact form → confirm it shows
   under Forms and the email arrives (check spam the first time)
4. Housekeeping: delete the duplicate project `musicbasekampold`
   (open it → Project configuration → General → Danger zone → Delete project)

## Remaining — decisions/marketing

- **Custom domain** (Mike's call): buy → attach in Netlify (Domain management,
  free HTTPS) → then find-and-replace `musicbasekamp.netlify.app` in
  index.html, robots.txt, sitemap.xml (see README)
- **Google Business Profile** (biggest local-SEO win): business.google.com,
  service-area business, phone 814-558-6074, URL musicbasekamp.netlify.app —
  same details everywhere. Bing Places as a bonus.
- Optional later: Google Search Console (submit the sitemap), testimonials
  section, privacy-friendly analytics.

## Working from the Claude mobile app

claude.ai/code (or the Claude app's Code tab) → connect GitHub → select
`music-base-kamp` → cloud sessions edit the repo; every push auto-deploys.
This file + README.md carry project context for those sessions.
