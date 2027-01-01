// Optional browser checks. The portfolio itself has no package dependencies.
const assert = require("node:assert/strict");
const { before, after, test } = require("node:test");
const { pathToFileURL } = require("node:url");
const { join } = require("node:path");
const { chromium } = require("playwright");

const home = pathToFileURL(join(__dirname, "index.html")).href;
let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
});
after(() => browser?.close());

async function openPage(t, config, options = {}) {
  const page = await browser.newPage({ reducedMotion: "reduce", ...options });
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  if (config !== undefined) {
    await page.route("**/site-config.js", (route) =>
      route.fulfill({
        contentType: "text/javascript",
        body: "window.PORTFOLIO_CONFIG = " + JSON.stringify(config),
      }),
    );
  }
  await page.goto(home);
  return page;
}

const profile = {
  brand: { firstName: "Alexandria", lastName: "Montgomery" },
  hero: { description: "Independent designer." },
  orbital: { modes: [{ label: "Design", description: "Sketch a new idea." }] },
  work: {
    filters: [{ id: "design", label: "Design" }],
    projects: [
      { title: "First project", category: "design" },
      { title: "Second project", caseStudy: { title: "Second story" } },
      { title: "Third project", caseStudy: { title: "Third story" } },
    ],
  },
  credentials: { items: [] },
  about: { paragraphs: ["Based in the mountains."] },
  closing: { links: [] },
};

test("a custom name fits the hero and uses the same identity across the site", async (t) => {
  const page = await openPage(t, profile);
  for (const width of [320, 375, 414, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    const sizes = await page.evaluate(() => ({
      page: document.documentElement.scrollWidth,
      title: document.querySelector("#hero-title").scrollWidth,
      column: document.querySelector(".hero-copy").clientWidth,
      art: document.querySelector("#hero-art").clientWidth,
    }));
    assert.equal(sizes.page, width);
    assert.ok(sizes.title <= sizes.column + 10);
    assert.ok(sizes.art > Math.min(width * 0.4, 500));
  }
  assert.match(await page.title(), /Alexandria Montgomery/);
  assert.equal(await page.locator("#brand-monogram").innerText(), "am.");
  assert.doesNotMatch(await page.locator("body").textContent(), /Rivera/);
});

test("omitted sections and focus modes leave no dead controls or sample labels", async (t) => {
  const page = await openPage(t, profile);
  assert.equal(await page.locator(".orbit-label:visible").count(), 1);
  assert.equal(await page.locator("#focus-description").innerText(), "Sketch a new idea.");
  assert.deepEqual(await page.locator("#main-nav a:visible").evaluateAll(
    (links) => links.map((link) => link.hash)), ["#work", "#about"]);
  assert.equal(await page.locator("#about .section-index").innerText(), "02 /");
  assert.equal(await page.locator("#closing-links").isVisible(), false);
  assert.equal(await page.locator("#profile-button").isVisible(), false);
});

test("each project opens its own case study when earlier projects have none", async (t) => {
  const page = await openPage(t, profile);
  const buttons = page.locator(".case-button");
  assert.equal(await buttons.count(), 2);
  for (const [i, title] of ["Second story", "Third story"].entries()) {
    await buttons.nth(i).press("Enter");
    assert.equal(await page.locator("#case-dialog").isVisible(), true);
    assert.equal(await page.locator("#case-title").innerText(), title);
    await page.keyboard.press("Escape");
    assert.ok(await buttons.nth(i).evaluate((button) => document.activeElement === button));
  }
  await page.locator('[data-filter="design"]').press("Space");
  assert.deepEqual(await page.locator(".project-card:visible h3").allTextContents(), ["First project"]);
  await page.locator('[data-filter="all"]').press("Enter");
  assert.equal(await page.locator(".project-card:visible").count(), 3);
});

test("plain text and optional links are handled consistently", async (t) => {
  const page = await openPage(t, {
    ...profile,
    credentials: { items: [
      { title: "Practice", url: "javascript:void(0)" },
      { title: "Course", url: "https://example.org/course" },
    ] },
    closing: { links: [
      { label: "<b>Contact</b>", url: "mailto:hello@example.org" },
      { label: "Invalid", url: "data:text/plain,example" },
    ] },
  });
  assert.equal(await page.locator("a.credential").count(), 1);
  assert.equal(await page.locator("div.credential .credential-link").count(), 0);
  assert.equal(await page.locator("a.credential").getAttribute("rel"), "noopener noreferrer");
  assert.equal(await page.locator("#closing-links a").count(), 1);
  assert.equal(await page.locator("#closing-links b").count(), 0);
  assert.match(await page.locator("#closing-links").innerText(), /<b>Contact<\/b>/);
});

test("the supplied site opens from disk and the mobile menu works by keyboard", async (t) => {
  const page = await openPage(t, undefined, { viewport: {width: 375, height: 812} });
  assert.equal(await page.locator("#network-mesh circle").count(), 112);
  assert.ok(await page.locator(".motion-toggle").isDisabled());
  const toggle = page.locator(".menu-toggle");
  await toggle.press("Enter");
  await page.keyboard.press("Tab");
  assert.ok(await page.locator("#main-nav a:visible").first().evaluate(
    (link) => document.activeElement === link));
  await page.keyboard.press("Escape");
  assert.equal(await toggle.getAttribute("aria-expanded"), "false");
  assert.ok(await toggle.evaluate((button) => document.activeElement === button));
  assert.equal(await page.locator('a[href*="example.com"], a[href*="your-username"]').count(), 0);
  assert.doesNotMatch(await page.locator("#site").innerText(), /site-config\.js|Sample case study/i);
});

test("empty arrays, omitted closing sections, and long dates stay accessible and fit at 320px", async (t) => {
  const page = await openPage(
    t,
    {
      brand: { firstName: "Jordan", lastName: "Lee" },
      work: {
        projects: [
          {
            title: "Example",
            titleLines: [],
            meta: "SYSTEMS",
            dateIso: "2026-10",
            dateLabel: "OCTOBER 2026 EXTENDED MILESTONE ARCHIVE EDITION",
            links: [{ label: "Contact", url: "#contact" }],
            caseStudy: {},
          },
        ],
      },
    },
    { viewport: { width: 320, height: 800 } },
  );
  assert.equal(await page.locator(".project-card h3").innerText(), "Example");
  assert.equal(
    await page.locator(".case-button").getAttribute("aria-label"),
    "Explore case study: Example",
  );
  assert.equal(await page.locator("#contact").isVisible(), false);
  assert.equal(await page.locator(".project-actions a").count(), 0);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  assert.equal(overflow, 0);

  const withProfile = await openPage(t, {
    brand: { firstName: "Jordan", lastName: "Lee" },
    closing: { buttonLines: [] },
    profileDialog: { summary: "Short profile." },
  });
  assert.equal(await withProfile.locator("#contact").isVisible(), true);
  assert.match(await withProfile.locator("#profile-button").innerText(), /Get the/);
  assert.equal(await withProfile.locator("#closing-title").isVisible(), false);
  assert.equal(await withProfile.locator("#contact").getAttribute("aria-label"), "Contact");
});
