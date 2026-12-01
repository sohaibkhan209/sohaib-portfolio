# Sohaib Khan — Portfolio

Static portfolio site (no build step, no dependencies). Open `index.html` in a
browser, or serve the folder with any static host — GitHub Pages, Netlify, Vercel,
Cloudflare Pages, Firebase Hosting.

```bash
python3 -m http.server 8000    # then visit http://localhost:8000
```

## Editing content

**All text lives in [`portfolio.js`](portfolio.js).** Change it there and the page
updates — you never need to touch `index.html` for a content change.

| Key in `portfolio.js` | Controls |
| --- | --- |
| `personal` | Name, title, company, hero bio, About paragraphs |
| `stats` | The four headline metrics under the hero |
| `contact`, `social` | Email, phone, WhatsApp, location, GitHub, LinkedIn |
| `quickFacts` | Sidebar "Quick Facts" panel |
| `skillGroups`, `practices`, `marquee` | Skills section and the scrolling logo strip |
| `projects`, `projectFilters` | Work section cards and the filter tabs |
| `experience` | Experience timeline and the sidebar career list |
| `education`, `leadership`, `languages` | Sidebar panels |
| `meta` | Page title, résumé path, hero/about images |

### Adding a project

Append an object to `projects`. Set `categories` to any of `enterprise`, `ai`,
`mobile` (these drive the filter tabs), `live: true` for a green **Live** badge,
and `icon` to one of `truck`, `users`, `scale`, `heart`, `activity`, `wallet`,
`code`. `image` is optional — projects without one get a card backdrop with
their icon. The first project in the list is shown as the large featured card.
Add `links` to show store buttons, e.g.
`links: [{ label: "App Store", url: "…" }, { label: "Google Play", url: "…" }]`
(a label containing "App Store" or "Google Play" gets the matching logo);
`link` + `linkLabel` add a single text link.
Add `gallery` (a list of phone screenshot paths) to show a row of phones; with
`image` also set, the first phone sits on top of the web screenshot.

### Light and dark mode

The site follows the visitor's system setting, and the sun/moon button in the
header overrides it (remembered in `localStorage`). All colours are CSS
variables at the top of the `<style>` block in `index.html`: light values on
`:root`, dark values repeated in the `prefers-color-scheme: dark` block and the
`[data-theme="dark"]` block — change a dark colour in both.

### Skill and tech icons

`icon` values are [devicon](https://devicon.dev) paths, e.g.
`"react/react-original"`. Set `invert: true` for logos that are black by default
(Next.js, Apple). If an icon fails to load, the site falls back to a two-letter
monogram automatically — `null` is a valid `icon` value.

## Résumé

The site's "Download CV" and "Résumé" buttons serve the data-engineering CV
(`meta.resumePath` in `portfolio.js`):

- Published PDF: `assets/resume/Sohaib-Khan-Data-Engineer-CV.pdf`
- Source: `assets/resume/data-engineer-cv-source.html` (the QR code in its header
  links to https://www.sohaibkhan.dev/; a copy is in `assets/resume/portfolio-qr.svg`)
- Earlier full-stack CV, kept for reference: `assets/resume/Sohaib-Khan-Resume.pdf`
  from `assets/resume/resume-source.html`

To regenerate the PDF after editing the source (the budget lets the Inter web
font load before printing):

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --no-pdf-header-footer --virtual-time-budget=8000 \
  --print-to-pdf=assets/resume/Sohaib-Khan-Data-Engineer-CV.pdf \
  "file://$PWD/assets/resume/data-engineer-cv-source.html"
```

Keep the CV source and `portfolio.js` in sync so the CV and the site tell the
same story.

## SEO — read this before changing the headline

Page title, description, Open Graph/Twitter tags and the Person structured data
are **static in the `<head>` of `index.html`**, not generated from
`portfolio.js`. That is deliberate: LinkedIn, WhatsApp, X, Facebook and Slack
crawlers never execute JavaScript, so anything injected at runtime is invisible
to them and link previews fall back to stale cached data.

So when you change your title or pitch, update **both**:
1. `portfolio.js` — what visitors read on the page
2. the `<head>` of `index.html` — what search engines and link previews read

The share image is `assets/images/og-card.jpg` (1200×630). Regenerate it from
`assets/images/og-card-source.html`:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --screenshot=/tmp/og.png --window-size=1200,630 \
  --hide-scrollbars --virtual-time-budget=6000 \
  file://$PWD/assets/images/og-card-source.html
sips -s format jpeg -s formatOptions 88 /tmp/og.png --out assets/images/og-card.jpg
```

`sitemap.xml` and `robots.txt` also carry the domain — update all three if it
changes. They currently point at `https://www.sohaibkhan.dev/`.

The hero name line, heading and bio are also written statically in the
`<body>` of `index.html` so crawlers read them; keep them in sync with
`personal` in `portfolio.js`.

### After deploying a change to the title or description

Caches must be refreshed manually, or old previews persist for weeks:

- **Bing / Yandex / Seznam / Naver:** automated via IndexNow — resubmit with:

  ```bash
  KEY=010f446a4fea337c4bd83339fd363f94
  curl -X POST https://api.indexnow.org/indexnow -H "Content-Type: application/json" \
    -d "{\"host\":\"www.sohaibkhan.dev\",\"key\":\"$KEY\",
         \"keyLocation\":\"https://www.sohaibkhan.dev/$KEY.txt\",
         \"urlList\":[\"https://www.sohaibkhan.dev/\"]}"
  ```

  Do **not** delete `010f446a4fea337c4bd83339fd363f94.txt` from the repo root —
  IndexNow verifies ownership by fetching it. Google does not participate.
- **Google:** [Search Console](https://search.google.com/search-console) → URL
  Inspection → *Request Indexing*
- **LinkedIn:** [Post Inspector](https://www.linkedin.com/post-inspector/) →
  paste the URL → *Inspect* (clears their cache immediately)
- **Facebook/WhatsApp:** [Sharing Debugger](https://developers.facebook.com/tools/debug/)
  → *Scrape Again*

## Files

```
index.html      layout, static SEO tags, rendering logic
portfolio.js    all page content (single source of truth)
sitemap.xml     search engine sitemap
robots.txt      crawler directives
vercel.json     caching + security headers
favicon.svg     site icon
assets/images/  photos, project imagery, OG share card + its source
assets/resume/  résumé PDF + its HTML source
```
