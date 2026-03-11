# Optique Chouhada - separated project structure

This package is a cleaned version of the original static multilingual website.
The goal of this version is only to separate the embedded CSS and JavaScript into shared files,
without changing the visual design or the current front-end behavior.

## What was changed

- Moved the embedded CSS from the HTML pages into `assets/css/styles.css`
- Moved the embedded JavaScript from the HTML pages into `assets/js/main.js`
- Kept the three language pages as separate HTML files:
  - `optique_chouhada_fr.html`
  - `optic_chouhada_en.html`
  - `optic_chouhada_ar.html`
- Added a root `index.html` redirect page without inline JavaScript
- Kept the media files in `optic_media/`

## Project structure

```text
optic_site_separated/
├── index.html
├── optique_chouhada_fr.html
├── optic_chouhada_en.html
├── optic_chouhada_ar.html
├── README.md
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── main.js
└── optic_media/
    └── ... media files ...
```

## Notes

- The site is still a static brochure website.
- The contact form is still front-end only and does not send data anywhere yet.
- No privacy, legal notice, cookie policy, sitemap, robots.txt, Open Graph tags, favicon set, or structured data were added in this package.
- This version is intended to improve maintainability only.

## Why this structure is better

- One CSS file is easier to maintain than repeating the same styles in each HTML page.
- One JavaScript file is easier to update than copying the same script into multiple pages.
- The HTML files are cleaner and easier to read.
- Future improvements such as SEO, legal pages, and a real form backend can now be added more cleanly.

## How to open the site

Open `index.html` in a browser, or open any language page directly.

## Suggested next steps

1. Connect the contact form to a real endpoint or form service.
2. Add privacy policy, legal notice, and cookie policy pages.
3. Add canonical URLs, `hreflang`, Open Graph tags, and favicons.
4. Add `robots.txt` and `sitemap.xml`.
5. Add structured data for the business.
