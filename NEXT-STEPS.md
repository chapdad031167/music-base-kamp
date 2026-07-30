# Music Base Kamp — Next Steps (as of July 30, 2026)

## Where things stand

Site is content-complete and client-approved. **Deploy prep is done:**

- Contact form is wired for Netlify Forms (honeypot + redirect to `thanks.html`)
- `.gitignore` excludes the unreferenced source files
- Git repo initialized with the initial commit
- Hosting decision: Netlify free tier (account created)

## Step 1 — Josh, from your phone: create the GitHub repo

1. In a mobile browser: github.com → **+** → **New repository**
2. Name: `music-base-kamp` · visibility: **Private** is fine
3. **Do NOT check** "Add a README" or any other init option — the repo must be empty
4. Create it, then send Claude the repo URL (looks like
   `https://github.com/YOUR-USERNAME/music-base-kamp`)

Claude will push the site to it from the PC (GitHub credentials are already
cached on this machine).

## Step 2 — Josh, from your phone: connect Netlify

1. app.netlify.com → **Add new site → Import an existing project → GitHub**
2. Authorize Netlify's GitHub access when prompted, pick `music-base-kamp`
3. Leave build command **empty**, publish directory **root** — just Deploy
4. Then two form settings (Site configuration → Forms):
   - **Enable form detection**, then trigger a redeploy
     (Deploys → Trigger deploy) so Netlify registers the form
   - **Form notifications** → add email notification to `mckamper@gmail.com`
5. Optional: Site configuration → Change site name to pick the subdomain
   (e.g. `musicbasekamp.netlify.app`)
6. Send Claude the live URL

## Step 3 — Claude: post-deploy checks

- Fetch the live site, confirm assets/meta load correctly
- Josh sends a test form submission → confirm it lands in Netlify → Forms
  and the email notification arrives
- Test call/text links from a real phone
- Lighthouse pass

## Step 4 — Domain (in Mike's court)

If Mike buys a domain: attach in Netlify (Domain management, free HTTPS), then
Claude does the SEO pass: `og:url`, absolute `og:image`, canonical, JSON-LD
`url`, `robots.txt`, `sitemap.xml`.

## Step 5 — Local discoverability (Mike, after launch)

Google Business Profile + Bing Places, same phone (814-558-6074) and site URL.

## Working from the Claude mobile app

Once the repo is on GitHub, site edits can be made away from the PC:
claude.ai/code (or the Code tab in the Claude app) → connect GitHub → select
`music-base-kamp` → cloud sessions edit the repo directly, and every push
auto-deploys via Netlify. This file + README.md carry the project context for
those sessions.

## Parked / future

- Mike may want bio copy tweaks later
- Testimonials section once quotes exist (fits between About and How It Works)
- Optional privacy-friendly analytics (GoatCounter / Plausible)
