# Orbital Portfolio

A static portfolio template written in plain HTML, CSS, and JavaScript. It has no build step, package dependencies, external fonts, analytics, or raster image files.

## What is included

Edit `site-config.js` to change your name, biography, projects, case studies, toolkit, credentials, education, and optional contact links without editing the HTML layout. If `site-config.js` is missing or invalid, the page shows a short load notice instead of fallback biography text.

The hero renders a rotating 112-point SVG wireframe mesh drawn in `app.js`. Visitors can switch focus modes or pause the animation, and motion stops automatically when the graphic leaves the viewport, when the tab is hidden, or when `prefers-reduced-motion` is enabled.

Project cards support category filters, native `<dialog>` case studies, optional external links, and five built-in code-drawn visuals:

- `architecture`: private boundary box with two connected nodes and bottom labels
- `pipeline`: input symbol, central hub, output arrow, and three step labels
- `topology`: central shield SVG linked to five perimeter nodes
- `checklist`: angled three-step runbook card
- `workflow`: three-step horizontal flow diagram

Empty sections are hidden automatically and the top navigation renumbers itself to match the sections that remain. External links accept `https:`, `http:`, `mailto:`, and anchors to visible sections; unsupported schemes are ignored.

## Quick start

Open `index.html` directly in a browser, or run the included Python 3.10+ preview server:

```sh
python3 preview.py --port 4174
```

Then open <http://127.0.0.1:4174>. The preview server binds to `127.0.0.1`, sets strict Content Security Policy headers, and serves only `index.html`, `styles.css`, `site-config.js`, and `app.js`.

## Customizing the site

All copy and data live in [`site-config.js`](./site-config.js):

- `meta` and `brand`: page title, meta description, name, caption, and footer lines. Omit `brand.monogram` to derive initials from your name. Long names scale down automatically so they fit inside the hero column.
- `hero` and `orbital`: introductory lines, discipline tags, and up to three focus modes for the SVG graphic.
- `work`: filter categories (`filters`) and `projects`. Each project accepts `visual`, `tags`, optional `wide: true`, optional `links`, and an optional `caseStudy` modal.
- `expertise`: numbered capability rows and tool strings.
- `credentials`: certification or training cards. Set `featured: true` for the accent card, add `url` and `linkLabel` to make a card clickable, or set `items: []` to hide the section.
- `about`, `closing`, and `profileDialog`: biography paragraphs, languages, education timeline, availability note, opt-in `closing.links`, and the copyable short introduction modal.

To change colors or fonts, update the CSS custom properties under `:root` in [`styles.css`](./styles.css).

## Deploying to GitHub Pages

1. Push this directory to a GitHub repository.
2. Replace the sample data in `site-config.js` and add your own links under `closing.links` or `credentials.items` if desired.
3. In repository settings, open Pages, choose Deploy from a branch, and select `main` with `/ (root)`.

`index.html` includes a `<meta http-equiv="Content-Security-Policy">` tag for static hosts such as GitHub Pages. Because browsers ignore `frame-ancestors` inside a meta tag, framing protection requires an HTTP response header (included by `preview.py` locally, or configured on a custom host or reverse proxy).

## Verification

Standard-library preview tests and syntax checks:

```sh
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest test_preview.py
node --check site-config.js
node --check app.js
```

Optional browser regression checks (requires Playwright and a local Chromium/Brave binary):

```sh
CHROMIUM_PATH=/usr/bin/chromium node --test test_browser.cjs
```

## License

MIT. See [`LICENSE`](./LICENSE).
