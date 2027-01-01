# Orbital Portfolio

A static portfolio template written in plain HTML, CSS, and JavaScript. It has no build step, package dependencies, external fonts, analytics, or runtime image files.

![Orbital Portfolio desktop hero with rotating SVG wireframe mesh](docs/screenshots/hero-desktop.png)

## Gallery

| Selected work & category filters | Code-drawn project presets |
| --- | --- |
| ![Selected work section with architecture and pipeline diagrams](docs/screenshots/projects-desktop.png) | ![Topology, checklist, and wide workflow project cards](docs/screenshots/visual-presets.png) |

| Native case-study modal | Toolkit section |
| --- | --- |
| ![Open case-study dialog over blurred backdrop](docs/screenshots/case-study-dialog.png) | ![Numbered expertise rows with tool tags](docs/screenshots/toolkit-desktop.png) |

| Credentials grid | Mobile hero | Mobile projects |
| --- | --- | --- |
| ![Six-card credentials grid with featured accent card](docs/screenshots/credentials-desktop.png) | ![Mobile hero at 390px width](docs/screenshots/mobile-hero.png) | ![Mobile selected work and filters at 390px width](docs/screenshots/mobile-projects.png) |

*(The PNGs under `docs/screenshots/` are documentation images for GitHub only. The live portfolio site itself loads zero image files and runs under `img-src 'none'`.)*

## What is included

Edit [`site-config.js`](./site-config.js) to set your name, biography, projects, case studies, toolkit, credentials, education, and optional contact links without editing HTML. If `site-config.js` is missing or has a syntax error, the page shows a short load notice instead of fallback sample data.

The hero draws a rotating 112-point SVG wireframe mesh in `app.js`. Visitors can switch between up to three focus modes or pause motion, and animation stops automatically when the graphic leaves the viewport, when the tab is hidden, or when `prefers-reduced-motion` is enabled.

Empty sections hide themselves and the top navigation renumbers to match the remaining sections. External links accept `https:`, `http:`, `mailto:`, and anchors to visible sections; unsupported schemes are skipped.

## Quick start

Open `index.html` directly in a browser, or start the Python 3.10+ loopback preview server:

```sh
python3 preview.py --port 4174
```

Then open <http://127.0.0.1:4174>. The preview server binds to `127.0.0.1`, sets strict Content Security Policy headers, and serves only `index.html`, `styles.css`, `site-config.js`, and `app.js`.

## Customization

See the full **[Customization Guide](./docs/customization-guide.md)** for copy-paste examples of every config section, all five code-drawn diagram presets, color theme overrides, and troubleshooting.

Quick map of [`site-config.js`](./site-config.js):

| Key | What it controls |
| --- | --- |
| `meta`, `brand` | Page title, meta description, display name, monogram (optional; derived from initials if omitted), header caption, and footer text. |
| `hero`, `orbital` | Eyebrow, headline lines, intro copy, discipline tags, and up to 3 interactive orbital focus modes. |
| `work` | Category `filters` and `projects` cards, including `visual` presets (`architecture`, `pipeline`, `topology`, `checklist`, `workflow`), optional `wide: true`, optional `links`, and `caseStudy` dialogs. |
| `expertise` | Numbered capability rows and monospace tool strings. |
| `credentials` | Certification or training cards (`featured: true` highlights the card in accent color; add `url` and `linkLabel` to make it clickable). |
| `about` | Biography paragraphs, languages, education timeline, and availability notice. |
| `closing`, `profileDialog` | Closing section, opt-in `closing.links` (GitHub, LinkedIn, `mailto:`), and the copyable short introduction modal. |

To change palette colors or font stacks, edit the CSS variables under `:root` in [`styles.css`](./styles.css).

## Deploying to GitHub Pages

1. Push or fork this repository on GitHub.
2. Replace the sample data in `site-config.js` and uncomment any links you want under `closing.links` or `credentials.items`.
3. In repository settings, open **Pages**, choose **Deploy from a branch**, and select `main` with `/ (root)`.

`index.html` includes a `<meta http-equiv="Content-Security-Policy">` tag for static hosts such as GitHub Pages. Because browsers ignore `frame-ancestors` inside a meta tag, framing protection requires an HTTP response header (sent by `preview.py` locally, or configurable on hosts like Cloudflare Pages or Netlify).

## Verification

Run the standard-library preview tests and JavaScript syntax checks:

```sh
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest test_preview.py
node --check site-config.js
node --check app.js
```

Run the optional browser regression suite (requires Playwright and a local Chromium or Brave binary):

```sh
CHROMIUM_PATH=/usr/bin/chromium node --test test_browser.cjs
```

## License

MIT. See [`LICENSE`](./LICENSE).
