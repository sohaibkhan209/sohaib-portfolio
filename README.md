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
`code`. `image` is optional — projects without one get a generated card backdrop.

### Skill and tech icons

`icon` values are [devicon](https://devicon.dev) paths, e.g.
`"react/react-original"`. Set `invert: true` for logos that are black by default
(Next.js, Apple). If an icon fails to load, the site falls back to a two-letter
monogram automatically — `null` is a valid `icon` value.

## Résumé

- Published PDF: `assets/resume/Sohaib-Khan-Resume.pdf`
- Source: `assets/resume/resume-source.html`

To regenerate the PDF after editing the source:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --no-pdf-header-footer \
  --print-to-pdf=assets/resume/Sohaib-Khan-Resume.pdf \
  assets/resume/resume-source.html
```

Keep `resume-source.html` and `portfolio.js` in sync so the CV and the site tell
the same story.

## SEO

`seo.js` injects meta tags, Open Graph/Twitter cards and Person structured data,
reading names and roles from `portfolio.js`. **Update `SITE.url` in `seo.js`,
`sitemap.xml` and `robots.txt` if the domain changes** — they currently point at
`https://sohaibkhan.dev/`.

## Files

```
index.html      layout + rendering logic
portfolio.js    all content (single source of truth)
seo.js          meta tags + structured data
sitemap.xml     search engine sitemap
robots.txt      crawler directives
favicon.svg     site icon
assets/images/  photos and project imagery
assets/resume/  résumé PDF + its HTML source
```
