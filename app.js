/* Native browser interactions, config-driven hydration, and a procedural SVG. No libraries or media assets. */
const CONFIG = window.PORTFOLIO_CONFIG;
const byId = (id) => document.getElementById(id);
const SVG_NS = "http://www.w3.org/2000/svg";

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function nonEmptyLines(value) {
  const list = (Array.isArray(value) ? value : value == null ? [] : [value])
    .map((line) => String(line).trim())
    .filter(Boolean);
  return list.length ? list : null;
}

function appendLines(parent, lines) {
  if (!lines) return;
  const safeLines = Array.isArray(lines) ? lines : [lines];
  safeLines.forEach((line, index) => {
    if (index > 0) parent.append(document.createElement("br"));
    parent.append(document.createTextNode(String(line)));
  });
}

function heading(node, { titlePrimary, titleEmphasis }) {
  node.textContent = titlePrimary || "";
  if (titleEmphasis) {
    if (titlePrimary) node.append(el("br"));
    node.append(el("em", "", titleEmphasis));
  }
}

function decoration(text, className) {
  const span = el("span", className, text);
  span.setAttribute("aria-hidden", "true");
  return span;
}

function linkTo(value, className) {
  if (typeof value !== "string" || !value.trim()) return null;
  const url = value.trim();
  const link = el("a", className);
  if (url.startsWith("#")) {
    const target = byId(url.slice(1));
    if (!target?.matches("main > section:not([hidden])")) return null;
  } else {
    let parsed;
    try {
      parsed = new URL(url);
    } catch {
      return null;
    }
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else if (parsed.protocol !== "mailto:" || !parsed.pathname) {
      return null;
    }
  }
  link.href = url;
  return link;
}

function appendLinks(parent, links = []) {
  for (const item of links) {
    const link = linkTo(item?.url, "text-link");
    if (!link || !item.label) continue;
    link.append(item.label, decoration("↗"));
    parent.append(link);
  }
  parent.hidden = !parent.childElementCount;
}

function padTwo(num) {
  return String(num).padStart(2, "0");
}

function createSvgNode(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([key, value]) =>
    node.setAttribute(key, String(value)),
  );
  return node;
}

function buildProjectVisual(visual, index) {
  const type = visual?.type || "workflow";
  const numberLabel = padTwo(index + 1);
  const labelText = visual?.label || "PROJECT OVERVIEW";

  if (type === "architecture") {
    const wrap = el("div", "project-visual cloud-visual");
    wrap.setAttribute("aria-hidden", "true");
    wrap.append(el("div", "diagram-label mono", labelText));

    const boundary = el("div", "cloud-boundary");
    boundary.append(
      el("span", "boundary-label mono", visual.boundaryLabel || "PRIVATE ZONE"),
    );

    const leftNode = el("div", "cloud-node");
    leftNode.append(
      el("span", "node-glyph", "⌘"),
      el("span", "", visual.leftNode?.title || "App Service"),
      el("small", "", visual.leftNode?.subtitle || "Application"),
    );

    const rightNode = el("div", "cloud-node");
    rightNode.append(
      el("span", "database-glyph"),
      el("span", "", visual.rightNode?.title || "Managed DB"),
      el("small", "", visual.rightNode?.subtitle || "Storage · TLS"),
    );

    boundary.append(leftNode, el("span", "node-connector"), rightNode);
    wrap.append(boundary);

    if (Array.isArray(visual.metaItems) && visual.metaItems.length) {
      const meta = el("div", "cloud-meta mono");
      visual.metaItems.forEach((item) => meta.append(el("span", "", item)));
      wrap.append(meta);
    }

    wrap.append(el("span", "visual-number", numberLabel));
    return wrap;
  }

  if (type === "pipeline") {
    const wrap = el("div", "project-visual phishing-visual");
    wrap.setAttribute("aria-hidden", "true");
    wrap.append(el("div", "diagram-label mono", labelText));

    const diagram = el("div", "signal-diagram");
    const mail = el("div", "mail-symbol");
    mail.append(el("span"));
    const hub = el("div", "signal-hub");
    hub.append(
      document.createTextNode(visual.hubLetter || "S"),
      el("span", "", visual.hubLabel || "ENGINE"),
    );
    diagram.append(
      mail,
      el("span", "signal-path"),
      hub,
      el("span", "signal-path"),
      el("div", "response-symbol", "↗"),
    );
    wrap.append(diagram);

    const steps = el("div", "signal-steps mono");
    (visual.steps || ["COLLECT", "CORRELATE", "RESPOND"]).forEach((step) =>
      steps.append(el("span", "", step)),
    );
    wrap.append(steps, el("span", "visual-number", numberLabel));
    return wrap;
  }

  if (type === "topology") {
    const wrap = el("div", "project-visual network-visual");
    wrap.setAttribute("aria-hidden", "true");
    wrap.append(el("div", "diagram-label mono", labelText));

    const svg = createSvgNode("svg", {
      viewBox: "0 0 500 230",
      class: "network-sketch",
      fill: "none",
    });
    const linesGroup = createSvgNode("g", {
      stroke: "#8d9c84",
      "stroke-opacity": ".55",
    });
    linesGroup.append(
      createSvgNode("path", {
        d: "M250 100 95 55M250 100 405 55M250 100 95 175M250 100 405 175M250 100V205",
      }),
    );
    [
      [95, 55, 19],
      [405, 55, 19],
      [95, 175, 19],
      [405, 175, 19],
      [250, 205, 15],
    ].forEach(([cx, cy, r]) =>
      linesGroup.append(createSvgNode("circle", { cx, cy, r })),
    );
    svg.append(
      linesGroup,
      createSvgNode("path", {
        d: "M250 62 285 82V120L250 140 215 120V82Z",
        stroke: "#c9f36a",
        fill: "#263123",
      }),
      createSvgNode("path", {
        d: "m237 100 9 9 18-20",
        stroke: "#c9f36a",
        "stroke-width": "2",
      }),
    );
    const dotGroup = createSvgNode("g", { fill: "#c9f36a" });
    [
      [95, 55],
      [405, 55],
      [95, 175],
      [405, 175],
      [250, 205],
    ].forEach(([cx, cy]) =>
      dotGroup.append(createSvgNode("circle", { cx, cy, r: 3 })),
    );
    svg.append(dotGroup);

    wrap.append(
      svg,
      el("span", "network-caption mono", visual.caption || "SEGMENT / MONITOR"),
      el("span", "visual-number", numberLabel),
    );
    return wrap;
  }

  if (type === "checklist") {
    const wrap = el("div", "project-visual plan-visual");
    wrap.setAttribute("aria-hidden", "true");
    wrap.append(el("div", "diagram-label mono", labelText));

    const list = el("div", "response-plan");
    (visual.steps || ["Prepare", "Investigate", "Recover"]).forEach(
      (step, stepIndex) => {
        const row = el("div");
        row.append(
          el("span", "", padTwo(stepIndex + 1)),
          document.createTextNode(` ${step} `),
          el("b", "", "↗"),
        );
        list.append(row);
      },
    );
    wrap.append(list, el("span", "visual-number", numberLabel));
    return wrap;
  }

  const wrap = el("div", "project-visual qa-visual");
  wrap.setAttribute("aria-hidden", "true");
  wrap.append(el("div", "diagram-label mono", labelText));

  const flow = el("div", "qa-flow");
  const steps = visual?.steps || ["Step one", "Step two", "Step three"];
  steps.forEach((step, stepIndex) => {
    if (stepIndex > 0) flow.append(el("i", "", "→"));
    const box = el("span");
    box.append(el("b", "", padTwo(stepIndex + 1)), document.createTextNode(step));
    flow.append(box);
  });
  wrap.append(flow, el("span", "visual-number", numberLabel));
  return wrap;
}

function buildCertEmblem() {
  const wrap = el("div", "cert-emblem");
  wrap.setAttribute("aria-hidden", "true");
  const svg = createSvgNode("svg", { viewBox: "0 0 100 100", fill: "none" });
  svg.append(
    createSvgNode("path", {
      d: "M50 5 89 28V72L50 95 11 72V28Z",
      stroke: "currentColor",
    }),
    createSvgNode("path", {
      d: "M50 16 80 34V66L50 84 20 66V34Z",
      stroke: "currentColor",
      "stroke-dasharray": "2 4",
    }),
    createSvgNode("path", {
      d: "m32 50 12 12 24-26",
      stroke: "currentColor",
      "stroke-width": "3",
    }),
  );
  wrap.append(svg);
  return wrap;
}

function renderIdentity(brand, meta = {}) {
  const parts = [brand.firstName, brand.lastName].filter(Boolean);
  const fullName = parts.join(" ");
  const initials = parts.map((part) => Array.from(part)[0]).join("").toLowerCase();
  document.title = meta.title || fullName + " · Portfolio";
  if (meta.description) {
    document.querySelector('meta[name="description"]').content = meta.description;
  }
  byId("brand-identity").setAttribute("aria-label", fullName + ", home");
  byId("brand-monogram").append(brand.monogram || initials, decoration("."));
  byId("brand-caption").append(fullName, el("br"), el("span", "", brand.roleCaption));
  byId("footer-name").append(fullName, decoration("."));
  byId("footer-role").textContent = brand.footerRole || brand.roleCaption || "";
  byId("footer-tagline").textContent = brand.footerTagline || "";

  const title = byId("hero-title");
  title.setAttribute("aria-label", fullName);
  if (brand.firstName) title.append(el("span", "", brand.firstName));
  if (brand.lastName) title.append(el("span", "family-name", brand.lastName));
  title.lastElementChild.append(decoration(".", "name-period"));
  return fullName;
}

function fitName() {
  // Measure the actual typefaces once. Container units keep both lines in
  // proportion as the column changes size, without a resize event loop.
  const title = byId("hero-title");
  title.classList.add("measuring");
  const size = parseFloat(getComputedStyle(title).fontSize);
  const widest = Math.max(...Array.from(title.children, (line) => line.getBoundingClientRect().width));
  title.classList.remove("measuring");
  if (widest) title.style.setProperty("--name-limit", (96 * size / widest) + "cqi");
}

function renderHero(brand, hero = {}) {
  if (hero.eyebrow) byId("hero-eyebrow").append(decoration("", "status-dot"), hero.eyebrow);
  byId("hero-edition").textContent = hero.edition || "";
  byId("hero-intro").textContent = hero.intro || "";
  appendLines(byId("hero-role"), hero.roleLines);
  byId("hero-description").textContent = hero.description || "";

  const disciplines = byId("hero-disciplines");
  (hero.disciplines || []).forEach((item, index) => {
    disciplines.append(index ? decoration("/", "slash") : decoration("", "tiny-square"), el("span", "", item));
  });
  for (const [id, label, icon] of [
    ["header-cta", brand.headerCtaLabel, decoration("↗")],
    ["hero-cta", hero.ctaLabel, decoration("↗", "arrow-circle")],
    ["hero-scroll", hero.scrollLabel, decoration("↓")],
    ["expertise-link", CONFIG.expertise?.linkLabel, decoration("↗")],
  ]) {
    const link = byId(id);
    link.hidden = byId("work").hidden || !label;
    if (!link.hidden) link.append(label, icon);
  }
  disciplines.parentElement.hidden = !disciplines.childElementCount && byId("hero-scroll").hidden;
}

function renderOrbit(orbital = {}) {
  byId("hero-art").setAttribute("aria-label", orbital.ariaLabel || "Orbital illustration");
  byId("art-heading").textContent = orbital.heading || "";
  byId("art-footnote").textContent = orbital.footnote || "";
  const stage = document.querySelector(".orbital-stage");
  const controls = byId("focus-controls");
  const modes = (orbital.modes || []).slice(0, 3);
  controls.hidden = modes.length === 0;
  modes.forEach((mode, index) => {
    const label = el("span", "orbit-label", mode.orbitTitle || mode.label);
    label.dataset.orbitSlot = index;
    label.append(el("span", "", mode.orbitSubtitle));
    stage.append(label);
    const button = el("button");
    button.type = "button";
    button.dataset.focus = mode.id || "mode-" + index;
    button.setAttribute("aria-pressed", String(index === 0));
    button.append(decoration(mode.code || padTwo(index + 1)), " " + mode.label);
    controls.append(button);
  });
  byId("focus-description").textContent = modes[0]?.description || "";
}

function renderSections(config) {
  const about = config.about;
  const sections = [
    ["work", "Selected work", config.work?.projects?.length],
    ["expertise", "Expertise", config.expertise?.items?.length],
    ["credentials", "Credentials", config.credentials?.items?.length],
    ["about", "About", about?.paragraphs?.length || about?.languages?.length ||
      about?.education?.length || about?.opportunity],
  ];
  for (const [id, defaultLabel, visible] of sections) {
    byId(id).hidden = !visible;
    if (!visible) continue;
    const data = config[id];
    const index = padTwo(navigation.childElementCount + 1);
    const label = data.navLabel || defaultLabel;
    const link = el("a", "", label);
    link.href = "#" + id;
    link.append(decoration(index));
    navigation.append(link);
    byId(id + "-eyebrow").append(el("span", "section-index", index + " /"), data.eyebrow || label.toUpperCase());
    byId(id + "-note").textContent = data.note || "";
    heading(byId(id + "-title"), {
      titlePrimary: data.titlePrimary || label,
      titleEmphasis: data.titleEmphasis,
    });
    const description = byId(id + "-description");
    if (description) description.textContent = data.description || "";
  }
  navigation.hidden = menuButton.hidden = !navigation.childElementCount;
}

function openCaseStudy(study) {
  byId("case-content").replaceChildren(buildCaseStudyFragment(study));
  const dialog = byId("case-dialog");
  dialog.showModal();
  dialog.scrollTop = 0;
}

function renderWork({ projects, filters = [], allFilterLabel = "All work" }) {
  const bar = byId("work-filter");
  const active = filters.filter((filter) =>
    filter.id && filter.id !== "all" && projects.some((project) => project.category === filter.id));
  bar.hidden = !active.length;
  if (active.length) {
    const status = byId("filter-status");
    status.textContent = projectCount(projects.length, true);
    for (const filter of [{ id: "all", label: allFilterLabel }, ...active]) {
      const button = el("button", "", filter.label);
      button.type = "button";
      button.dataset.filter = filter.id;
      button.setAttribute("aria-pressed", String(filter.id === "all"));
      if (filter.id === "all") button.append(el("span", "", padTwo(projects.length)));
      bar.insertBefore(button, status);
    }
  }

  projects.forEach((project, index) => {
    const article = el("article", "project-card");
    if (project.featured) article.classList.add("featured");
    if (project.wide) article.classList.add("project-wide");
    article.dataset.category = project.category || "other";
    if (project.visual) article.append(buildProjectVisual(project.visual, index));

    const copy = el("div", "project-copy");
    if (project.meta || project.dateLabel) {
      const meta = el("div", "project-meta");
      meta.append(el("span", "", project.meta));
      if (project.dateLabel) {
        const time = el(project.dateIso ? "time" : "span", "", project.dateLabel);
        if (project.dateIso) time.dateTime = project.dateIso;
        meta.append(time);
      }
      copy.append(meta);
    }
    const titleLines =
      nonEmptyLines(project.titleLines) ||
      nonEmptyLines(project.title) ||
      ["Untitled"];
    const title = el("h3");
    appendLines(title, titleLines);
    copy.append(title);
    if (project.summary) copy.append(el("p", "", project.summary));
    if (project.tags?.length) {
      const tags = el("div", "tag-list");
      project.tags.forEach((tag) => tags.append(el("span", "", tag)));
      copy.append(tags);
    }

    const bottom = el("div", "project-bottom");
    if (project.context) bottom.append(el("span", "project-context", project.context));
    const actions = el("div", "project-actions");
    appendLinks(actions, project.links);
    if (project.caseStudy) {
      const button = el("button", "case-button", "Explore case study ");
      button.type = "button";
      button.dataset.case = project.id || String(index);
      button.setAttribute("aria-haspopup", "dialog");
      const studyTitle =
        typeof project.caseStudy.title === "string"
          ? project.caseStudy.title.trim()
          : "";
      const name = titleLines.join(" ") || studyTitle || "Project notes";
      button.setAttribute("aria-label", "Explore case study: " + name);
      button.append(decoration("↗"));
      button.addEventListener("click", () => openCaseStudy(project.caseStudy));
      actions.append(button);
      actions.hidden = false;
    }
    if (!actions.hidden) bottom.append(actions);
    if (bottom.childElementCount) copy.append(bottom);
    article.append(copy);
    byId("project-grid").append(article);
  });
}

function projectCount(count, all) {
  return "Showing " + (all ? "all " : "") + count + (count === 1 ? " project." : " projects.");
}

function renderExpertise({ items }) {
  items.forEach((item, index) => {
    const row = el("div", "expertise-row");
    const body = el("div");
    body.append(el("h3", "", item.title));
    if (item.description) body.append(el("p", "", item.description));
    if (item.tools) body.append(el("span", "tools-line", item.tools));
    row.append(el("span", "row-index", padTwo(index + 1)), body, decoration("↗"));
    byId("expertise-list").append(row);
  });
}

function renderCredentials({ items, footnote }) {
  for (const item of items) {
    const link = linkTo(item.url, "credential");
    const card = link || el("div", "credential");
    const top = el("div", "credential-top");
    top.append(el("span", "mono", item.issuer));
    if (link) top.append(decoration("↗"));
    card.append(top);
    if (item.featured) {
      card.classList.add("credential-featured");
      card.append(buildCertEmblem());
    } else if (item.type) {
      card.append(el("span", "credential-type", item.type));
    }
    const titleLines = nonEmptyLines(item.titleLines);
    const title = el("h3", titleLines ? "credential-long" : "");
    appendLines(title, titleLines || nonEmptyLines(item.title));
    card.append(title);
    const subtitleLines = nonEmptyLines(item.subtitleLines);
    if (subtitleLines) {
      const subtitle = el("p");
      appendLines(subtitle, subtitleLines);
      card.append(subtitle);
    }
    if (item.description) card.append(el("span", "credential-description", item.description));
    if (link) {
      const row = el("span", "credential-link", item.linkLabel || "Details");
      row.append(decoration("↗"));
      card.append(row);
    }
    byId("credential-grid").append(card);
  }
  byId("credential-note").hidden = !footnote;
  byId("credential-note").textContent = footnote || "";
}

function renderAbout({ paragraphs = [], languages = [], education = [], opportunity }) {
  paragraphs.forEach((text) => byId("about-copy").append(el("p", "", text)));
  const tags = byId("language-tags");
  tags.hidden = !languages.length;
  for (const language of languages) {
    const tag = el("span", "", language.name);
    if (language.level) tag.append(el("small", "", language.level));
    tags.append(tag);
  }
  const list = byId("education-list");
  for (const entry of education) {
    const item = el("div", "education-item");
    if (entry.period) item.append(el("span", "mono", entry.period));
    const title = el("h3");
    appendLines(title, nonEmptyLines(entry.titleLines) || nonEmptyLines(entry.title));
    const institution = el("p");
    appendLines(institution, nonEmptyLines(entry.institutionLines) || nonEmptyLines(entry.institution));
    item.append(title, institution);
    if (entry.note) item.append(el("span", "education-note", entry.note));
    list.append(item);
  }
  if (opportunity) {
    const row = el("div", "about-opportunity");
    const text = el("p", "", opportunity.prefix);
    text.append(el("br"), el("strong", "", opportunity.highlight));
    row.append(decoration("", "status-dot"), text);
    list.append(row);
  }
  list.hidden = !list.childElementCount;
}

function renderClosing(closing = {}, profile, fullName) {
  const section = byId("contact");
  const eyebrow = byId("closing-eyebrow");
  const title = byId("closing-title");
  const summary = byId("closing-summary");
  const links = byId("closing-links");
  const button = byId("profile-button");

  const eyebrowText = typeof closing.eyebrow === "string" ? closing.eyebrow.trim() : "";
  const hasTitle = Boolean(
    (typeof closing.titlePrimary === "string" && closing.titlePrimary.trim()) ||
      (typeof closing.titleEmphasis === "string" && closing.titleEmphasis.trim()),
  );
  const summaryLines = nonEmptyLines(closing.summaryLines);
  const hasProfile = Boolean(
    typeof profile?.summary === "string" && profile.summary.trim(),
  );

  eyebrow.textContent = eyebrowText;
  eyebrow.hidden = !eyebrowText;
  heading(title, closing);
  title.hidden = !hasTitle;
  if (!hasTitle) {
    section.removeAttribute("aria-labelledby");
    section.setAttribute("aria-label", eyebrowText || "Contact");
  }
  if (summaryLines) appendLines(summary, summaryLines);
  summary.hidden = !summaryLines;
  appendLinks(links, closing.links);

  button.hidden = !hasProfile;
  if (hasProfile) {
    const label = el("span");
    appendLines(
      label,
      nonEmptyLines(closing.buttonLines) || ["Get the", "short version"],
    );
    button.append(label, decoration("↗"));
    byId("profile-eyebrow").textContent = profile.eyebrow || fullName.toUpperCase();
    byId("profile-title").textContent = profile.title || "The short version.";
    byId("profile-summary").textContent = profile.summary;
    byId("copy-profile-label").textContent = profile.copyLabel || "Copy introduction";
  }

  section.hidden =
    !eyebrowText && !hasTitle && !summaryLines && links.hidden && !hasProfile;
}

function hydrateFromConfig(config) {
  if (!config?.brand?.firstName && !config?.brand?.lastName) return;
  const fullName = renderIdentity(config.brand, config.meta);
  renderSections(config);
  renderClosing(config.closing, config.profileDialog, fullName);
  renderHero(config.brand, config.hero);
  renderOrbit(config.orbital);
  if (!byId("work").hidden) renderWork(config.work);
  if (!byId("expertise").hidden) renderExpertise(config.expertise);
  if (!byId("credentials").hidden) renderCredentials(config.credentials);
  if (!byId("about").hidden) renderAbout(config.about);
  byId("load-notice").hidden = true;
  byId("site").hidden = false;
  fitName();
}

function buildCaseStudyFragment(caseStudy) {
  const fragment = document.createDocumentFragment();
  if (caseStudy.eyebrow) {
    fragment.append(el("p", "eyebrow", caseStudy.eyebrow));
  }
  const title = el("h2", "", caseStudy.title || "Project notes");
  title.id = "case-title";
  fragment.append(title);

  if (caseStudy.lead) {
    fragment.append(el("p", "case-lead", caseStudy.lead));
  }

  if (Array.isArray(caseStudy.facts) && caseStudy.facts.length) {
    const facts = el("div", "case-facts");
    caseStudy.facts.forEach((fact) => facts.append(el("span", "", fact)));
    fragment.append(facts);
  }

  (caseStudy.sections || []).forEach((section) => {
    if (section.heading) fragment.append(el("h3", "", section.heading));
    (section.paragraphs || []).forEach((para) =>
      fragment.append(el("p", "", para)),
    );
    if (Array.isArray(section.items) && section.items.length) {
      const listTag = section.listType === "ol" ? "ol" : "ul";
      const list = el(listTag);
      section.items.forEach((item) => list.append(el("li", "", item)));
      fragment.append(list);
    }
  });

  if (caseStudy.scopeNote) {
    fragment.append(el("p", "case-scope", caseStudy.scopeNote));
  }
  return fragment;
}

const menuButton = document.querySelector(".menu-toggle");
const navigation = byId("main-nav");

hydrateFromConfig(CONFIG);

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("is-open", open);
  menuButton.querySelector("span").textContent = open ? "−" : "+";
}

menuButton.addEventListener("click", () =>
  setMenu(menuButton.getAttribute("aria-expanded") !== "true"),
);
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuButton.getAttribute("aria-expanded") === "true"
  ) {
    setMenu(false);
    menuButton.focus();
  }
});

const filterButtons = [...document.querySelectorAll("[data-filter]")];
const projectCards = [...document.querySelectorAll(".project-card")];

filterButtons.forEach((button) =>
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) =>
      item.setAttribute("aria-pressed", String(item === button)),
    );
    let count = 0;
    projectCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.hidden = !show;
      card.classList.remove("filter-enter");
      if (show) {
        count++;
        requestAnimationFrame(() => card.classList.add("filter-enter"));
      }
    });
    const status = document.querySelector("#filter-status");
    if (status) {
      status.textContent = projectCount(count, filter === "all");
    }
  }),
);

const profileDialog = document.querySelector("#profile-dialog");
document
  .querySelector("[data-open-profile]")
  .addEventListener("click", () => profileDialog.showModal());

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog
    .querySelector(".dialog-close")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    )
      dialog.close();
  });
});

document.querySelector("#copy-profile").addEventListener("click", async () => {
  const summary = document.querySelector("#profile-summary");
  const status = document.querySelector("#copy-status");
  try {
    await navigator.clipboard.writeText(summary.textContent.trim());
    status.textContent = "Introduction copied.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(summary);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent =
      "Text selected. Press Ctrl+C, or use your device’s Copy action.";
  }
});
profileDialog.addEventListener("close", () => {
  document.querySelector("#copy-status").textContent = "";
});

const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("reveal-enter");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );
  document
    .querySelectorAll(
      ".section-heading, .project-card, .expertise-row, .credential, .education-item",
    )
    .forEach((element) => revealObserver.observe(element));

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navigation.querySelectorAll("a").forEach((link) => {
          if (link.hash === `#${entry.target.id}`)
            link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-15% 0px -65% 0px" },
  );
  document
    .querySelectorAll("main > section[id]")
    .forEach((section) => sectionObserver.observe(section));
}

// This geometry is illustrative, not a visualization of actual network activity.
const artwork = document.querySelector(".hero-art");
const mesh = document.querySelector("#network-mesh");
const points = [];
const connections = [];
const segments = 16;
const rings = 7;

for (let ring = 0; ring < rings; ring++) {
  const latitude = ((ring - 3) * Math.PI) / 9;
  for (let segment = 0; segment < segments; segment++) {
    const longitude = (segment * Math.PI * 2) / segments;
    points.push({
      x: Math.cos(latitude) * Math.cos(longitude),
      y: Math.sin(latitude),
      z: Math.cos(latitude) * Math.sin(longitude),
    });
    const index = ring * segments + segment;
    connections.push([index, ring * segments + ((segment + 1) % segments)]);
    if (ring > 0) connections.push([index, index - segments]);
  }
}

function svgElement(name, attributes) {
  const element = createSvgNode(name, attributes);
  mesh.append(element);
  return element;
}

const backLines = svgElement("path", {
  stroke: "#68785a",
  "stroke-opacity": 0.27,
  "stroke-width": 0.65,
});
const frontLines = svgElement("path", {
  stroke: "#bbd59b",
  "stroke-opacity": 0.43,
  "stroke-width": 0.7,
});
const dots = points.map((_, index) =>
  svgElement("circle", {
    r: index % 11 === 0 ? 3 : 1.6,
    fill: index % 11 === 0 ? "#c9f36a" : "#9ba991",
  }),
);

let rotation = 0.45;
let focusIndex = 0;
let frame = null;
let lastFrame = 0;
let lastDraw = 0;
let paused = false;
let inView = !byId("site").hidden;

function drawNetwork() {
  const cosine = Math.cos(rotation);
  const sine = Math.sin(rotation);
  const projected = points.map((point) => {
    const x = point.x * cosine - point.z * sine;
    const z = point.x * sine + point.z * cosine;
    const tiltedY = point.y * 0.94 - z * 0.342;
    const tiltedZ = point.y * 0.342 + z * 0.94;
    const perspective = 1 + tiltedZ * 0.085;
    return {
      x: 300 + x * 193 * perspective,
      y: 270 + tiltedY * 193 * perspective,
      z: tiltedZ,
    };
  });
  let front = "";
  let back = "";
  connections.forEach(([a, b]) => {
    const one = projected[a];
    const two = projected[b];
    const line = `M${one.x.toFixed(1)} ${one.y.toFixed(1)}L${two.x.toFixed(1)} ${two.y.toFixed(1)}`;
    if ((one.z + two.z) / 2 > 0) front += line;
    else back += line;
  });
  frontLines.setAttribute("d", front);
  backLines.setAttribute("d", back);
  projected.forEach((point, index) => {
    const highlight = (index + focusIndex * 3) % 11 === 0;
    dots[index].setAttribute("cx", point.x.toFixed(1));
    dots[index].setAttribute("cy", point.y.toFixed(1));
    dots[index].setAttribute("opacity", String(0.25 + (point.z + 1) * 0.35));
    dots[index].setAttribute("r", highlight ? "3" : "1.5");
    dots[index].setAttribute("fill", highlight ? "#c9f36a" : "#9ba991");
  });
}

function canAnimate() {
  return !paused && !motionPreference.matches && inView && !document.hidden;
}

function animateNetwork(timestamp) {
  frame = null;
  if (!canAnimate()) return;
  if (!lastFrame) lastFrame = timestamp;
  rotation += Math.min(timestamp - lastFrame, 80) * 0.00012;
  lastFrame = timestamp;
  if (timestamp - lastDraw > 32) {
    drawNetwork();
    lastDraw = timestamp;
  }
  frame = requestAnimationFrame(animateNetwork);
}

function syncAnimation() {
  if (frame !== null) cancelAnimationFrame(frame);
  frame = null;
  lastFrame = 0;
  if (canAnimate()) frame = requestAnimationFrame(animateNetwork);
}

const motionButton = document.querySelector(".motion-toggle");
function syncMotionControl() {
  motionButton.disabled = motionPreference.matches;
  motionButton.setAttribute(
    "aria-pressed",
    String(paused || motionPreference.matches),
  );
  motionButton.querySelector(".motion-label").textContent =
    motionPreference.matches
      ? "Motion reduced"
      : paused
        ? "Resume motion"
        : "Pause motion";
  motionButton.querySelector(".pause-symbol").textContent =
    paused || motionPreference.matches ? "▷" : "Ⅱ";
  syncAnimation();
}
motionButton.addEventListener("click", () => {
  paused = !paused;
  syncMotionControl();
});
motionPreference.addEventListener("change", syncMotionControl);
document.addEventListener("visibilitychange", syncAnimation);

if ("IntersectionObserver" in window) {
  new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      syncAnimation();
    },
    { threshold: 0.05 },
  ).observe(artwork);
}

const focusModes = CONFIG?.orbital?.modes || [];
const focusButtons = [...document.querySelectorAll("[data-focus]")];
focusButtons.forEach((button, index) =>
  button.addEventListener("click", () => {
    artwork.dataset.focus = button.dataset.focus;
    artwork.dataset.focusIndex = String(index);
    focusIndex = index;
    focusButtons.forEach((item) =>
      item.setAttribute("aria-pressed", String(item === button)),
    );
    byId("focus-description").textContent = focusModes[index]?.description || "";
    drawNetwork();
  }),
);

drawNetwork();
syncMotionControl();
