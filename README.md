# Music Base Kamp — Website

Single-page static site for Music Base Kamp: private in-home guitar, bass, and
piano lessons with Mike Kamper, serving Grove City, OH and the greater Columbus
area.

No frameworks, no build step. Semantic HTML + modern CSS + a small vanilla JS
file. Deployable as-is to any static host.

## File structure

```
index.html            The whole site (single page, anchor navigation)
css/styles.css        All styles (mobile-first)
js/main.js            Nav toggle, section highlighting, reveal animation, form handler
thanks.html           Contact-form success page (Netlify redirects here)
.gitignore            Excludes unreferenced source files from the repo
NEXT-STEPS.md         Working launch checklist
assets/
  mike-kamper-480.jpg    Responsive photo sizes (srcset)
  mike-kamper-800.jpg
  mike-kamper-1200.jpg
  mike-kamper-1600.jpg
  guitar-480.{avif,jpg}  Lesson-card photos, 4:3 crops
  guitar-800.{avif,jpg}    (AVIF with JPEG fallback)
  bass-480.{avif,jpg}
  bass-800.{avif,jpg}
  piano-480.{avif,jpg}
  piano-800.{avif,jpg}
  favicon.svg
mike-kamper.jpg                  Original source photos — not referenced
guitar.avif / bass.avif / piano.avif             by the site
music-base-kamp-site-prompt.md   Build spec — not referenced by the site
```

The original source photos and the build spec aren't part of the site. Delete
them (or add them to a `.gitignore`) before deploying, otherwise `git add .`
publishes them too.

**Photo credits:** the three lesson-card photos (guitar, bass, piano) are from
Unsplash's free tier. The Unsplash license permits commercial use and does not
require attribution, so no visible credit is needed on the site.

## Email address

The site uses `mckamper@gmail.com` in 5 places, all in `index.html`: the
JSON-LD `email` field, plus the contact-section and footer `mailto:` links
(each counts twice — the address is in both the `href` and the visible link
text). If it ever changes, find-and-replace the old address in `index.html`.

## Deploying

### Netlify (primary — the contact form depends on it)

1. Sign in at [netlify.com](https://www.netlify.com/) (free tier is fine).
2. Push this repo to GitHub, then in Netlify: **Add new site → Import an
   existing project → GitHub**, authorize, and select the repo. (Drag-and-drop
   deploys also work but lose the push-to-deploy automation.)
3. No build command and no publish-directory settings needed — leave the build
   command empty and the publish directory as the repo root.
4. Every push to `main` auto-deploys after that.

### GitHub Pages (fallback — form needs rework, see above)

1. Push the repo to GitHub.
2. On GitHub: **Settings → Pages → Source**, choose **Deploy from a branch**,
   select `main` and `/ (root)`, and save.
3. The site goes live at `https://YOUR-USERNAME.github.io/music-base-kamp/` in a
   minute or two. Switch the form to Formspree first (see the form section).

The site's canonical URL (`https://musicbasekamp.netlify.app`) is baked into
`index.html` (canonical tag, `og:url`, `og:image`, JSON-LD `url`/`image`),
`robots.txt`, and `sitemap.xml`. If a custom domain is added later,
find-and-replace `musicbasekamp.netlify.app` across those three files.

## Contact form (wired for Netlify Forms)

The form posts natively to Netlify Forms, with a hidden honeypot field for spam
and a redirect to `thanks.html` on success. Free tier: 100 submissions/month.

Two one-time steps in the Netlify dashboard:

1. **Before the first deploy** (or redeploy after): Site configuration →
   Forms → **Enable form detection**. Netlify only registers HTML forms during
   a build when detection is on.
2. **Notifications:** Site configuration → Forms → Form notifications → add an
   email notification to `mckamper@gmail.com` so submissions arrive by email.

Note: the form only works on Netlify. If the site ever moves hosts (e.g. GitHub
Pages), switch to [Formspree](https://formspree.io/) — create a free form, set
`action="https://formspree.io/f/YOUR_FORM_ID"` on the `<form>`, and remove the
`data-netlify` / `netlify-honeypot` attributes and hidden `form-name` input.
Free tier: 50 submissions/month.

## Local preview

Any static server works, e.g.:

```bash
python -m http.server 8080
```

then open `http://localhost:8080`. (Opening `index.html` directly from disk
also works — there are no absolute paths.)
