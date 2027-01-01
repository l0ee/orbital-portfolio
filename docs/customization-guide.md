# Customization Guide

This guide walks through customizing every part of Orbital Portfolio by editing `site-config.js` and (optionally) `styles.css`.

## 1. File overview

| File | Role |
| --- | --- |
| `site-config.js` | All portfolio content and section data (`window.PORTFOLIO_CONFIG`). |
| `styles.css` | Color tokens, typography, responsive layout, and reduced-motion rules. |
| `index.html` | Page shell, meta CSP tag, SVG guide scaffold, and dialog containers. |
| `app.js` | Safe DOM hydration, SVG orbital mesh animation, filters, and modal behavior. |
| `preview.py` | Local loopback server with an explicit four-file allowlist and strict CSP headers. |
| `test_preview.py` | Standard-library tests for `preview.py` headers and 404 boundaries. |
| `test_browser.cjs` | Optional Playwright browser checks covering layout, links, and keyboard controls. |

## 2. Identity and hero

Update `meta`, `brand`, and `hero` at the top of `site-config.js`:

```js
meta: {
  title: "Sam Chen · Backend Engineer",
  description: "Distributed systems, observability, and API tooling.",
},
brand: {
  // Omit monogram to automatically derive initials ("sc") from firstName and lastName.
  firstName: "Sam",
  lastName: "Chen",
  roleCaption: "BACKEND & INFRASTRUCTURE",
  headerCtaLabel: "Selected work",
  footerRole: "BACKEND ENGINEER",
  footerTagline: "BUILT WITH PLAIN HTML, CSS, AND JS.",
},
```

Long first or last names scale automatically using container inline-size units (`cqi`), so they fit inside the hero column from `320px` through `1440px` without horizontal overflow.

## 3. Orbital focus modes

The hero illustration supports 0 to 3 modes under `orbital.modes`. Each mode updates an orbit label, adds a toggle button below the mesh, and changes the description text and highlight pattern when selected.

```js
orbital: {
  ariaLabel: "Interactive engineering workflow illustration",
  heading: "HOW I WORK",
  footnote: "CODE-DRAWN ILLUSTRATION",
  modes: [
    {
      id: "design",
      code: "01",
      label: "Design",
      orbitTitle: "DESIGN",
      orbitSubtitle: "interfaces & specs",
      description: "Write clear schemas and failure boundaries before coding.",
    },
    {
      id: "build",
      code: "02",
      label: "Build",
      orbitTitle: "BUILD",
      orbitSubtitle: "services & tests",
      description: "Ship small, testable services with predictable defaults.",
    },
  ],
},
```

If `orbital.modes` has fewer than 3 entries, unused orbit labels are omitted automatically.

## 4. Projects and visual presets

Projects live in `work.projects`, and category buttons live in `work.filters`. Any filter whose `id` matches no project is hidden automatically; the `All work` button is generated for you.

Set `wide: true` on a project to span both columns on desktop (good for a flagship or final card). Add optional `links` beside the case-study button using `https:`, `http:`, `mailto:`, or `#section` targets.

Each project can pick one of five built-in code-drawn visuals via `visual.type`:

### `architecture`
Private boundary box with two connected nodes and up to three bottom metadata tags.

```js
visual: {
  type: "architecture",
  label: "CONCEPTUAL ARCHITECTURE / CLOUD",
  boundaryLabel: "PRIVATE SUBNET",
  leftNode: { title: "API Gateway", subtitle: "Go Service" },
  rightNode: { title: "Postgres", subtitle: "Primary · TLS" },
  metaItems: ["MTLS", "SCOPED IAM", "ZERO PUBLIC SSH"],
}
```

### `pipeline`
Three-stage flow with an input icon, central circular hub, output arrow, and step labels.

```js
visual: {
  type: "pipeline",
  label: "INGESTION / PIPELINE",
  hubLetter: "Q",
  hubLabel: "QUEUE",
  steps: ["INGEST", "ENRICH", "DISPATCH"],
}
```

### `topology`
Central shield SVG connected to five perimeter nodes.

```js
visual: {
  type: "topology",
  label: "MULTI-ZONE NETWORK / LAB",
  caption: "SEGMENT / MONITOR / AUDIT",
}
```

### `checklist`
Angled three-row runbook or milestone card.

```js
visual: {
  type: "checklist",
  label: "RELEASE / CHECKLIST",
  steps: ["Verify", "Canary", "Promote"],
}
```

### `workflow`
Three-step horizontal user journey.

```js
visual: {
  type: "workflow",
  label: "USER JOURNEY / QA",
  steps: ["Authenticate", "Configure", "Deploy"],
}
```

Omit `visual` entirely if you want a text-only project card.

## 5. Case-study dialogs

Add a `caseStudy` object to any project to render an `Explore case study` button that opens a native `<dialog>` modal:

```js
caseStudy: {
  eyebrow: "01 / INFRASTRUCTURE · 2026",
  title: "Zero-downtime queue migration",
  lead: "Short summary shown at the top of the modal.",
  facts: ["Team of 3", "Role: Backend Lead"],
  sections: [
    {
      heading: "Context",
      paragraphs: ["Why the work was needed and what constraints applied."],
    },
    {
      heading: "Key changes",
      listType: "ul", // or "ol" for numbered steps
      items: ["First concrete change.", "Second concrete change."],
    },
  ],
  scopeNote: "Optional note explaining scope, caveats, or test boundaries.",
}
```

## 6. Credentials, contact links, and hiding sections

- **Clickable credentials:** Add `url` and `linkLabel` to any item in `credentials.items`. Without a valid `url`, the card renders as a static `<div>` with no hover link arrow.
- **Contact links:** Uncomment or add objects under `closing.links`:

```js
closing: {
  eyebrow: "GET IN TOUCH",
  titlePrimary: "Let’s build",
  titleEmphasis: "something solid.",
  summaryLines: ["Available for backend and infrastructure roles."],
  links: [
    { label: "GitHub", url: "https://github.com/your-handle" },
    { label: "LinkedIn", url: "https://linkedin.com/in/your-handle" },
    { label: "Email", url: "mailto:you@example.com" },
  ],
},
```

- **Hiding sections:** Leave `work.projects`, `expertise.items`, `credentials.items`, or `about` empty (or omit `closing` and `profileDialog`) to hide that section. The header navigation and `01 /` section counters update automatically.

## 7. Theme colors and typography

Edit the `:root` custom properties near the top of `styles.css`:

| Variable | Default | Purpose |
| --- | --- | --- |
| `--bg` | `#101310` | Page canvas background |
| `--surface` | `#171c16` | Card and section surface |
| `--surface-raised` | `#1e251c` | Elevated card surface |
| `--ink` | `#eef0e8` | Primary text |
| `--muted` | `#adb6a7` | Secondary body copy |
| `--faint` | `#99a591` | Monospace metadata and captions |
| `--accent` | `#c9f36a` | Primary accent (buttons, active filters, orbital highlights) |
| `--line` | `#343e30` | Hairline borders and dividers |
| `--sans`, `--serif`, `--mono` | System stacks | Typography families (no external font requests) |

If you change `--accent` to a color that is not bright lime, check contrast on `.button-lime`, `.credential-featured`, and `.profile-button` (which use `--bg` text on top of `--accent`). Also update the `#c9f36a` strokes in `index.html` and `app.js` if you want the SVG orbital mesh to match your new accent color.

## 8. Hosting and Content Security Policy

Because the site is pure static files, you can deploy the repository root to GitHub Pages, Cloudflare Pages, Netlify, or any static file host with zero build command.

- `index.html` sets a `<meta http-equiv="Content-Security-Policy">` tag restricting scripts and styles to `'self'` and blocking images, fonts, and network connections.
- If your host supports custom HTTP response headers (for example, `_headers` on Cloudflare Pages or Netlify), add `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, and `Content-Security-Policy: frame-ancestors 'none'` for framing protection.

## 9. Troubleshooting

- **Page shows "This portfolio needs JavaScript to load the profile and projects":**
  Run `node --check site-config.js` to catch a missing comma, unclosed quote, or bracket typo. Also verify `brand.firstName` or `brand.lastName` is set.
- **A configured link does not appear:**
  Only `https://`, `http://`, `mailto:`, and `#section` anchors pointing to a visible section are rendered. Check for typos in the URL scheme or links targeting a hidden section.
- **Local preview returns `404` for an added file:**
  `preview.py` serves an explicit allowlist (`index.html`, `styles.css`, `site-config.js`, `app.js`) by design so documentation, tests, and `.git` files are never exposed locally.
