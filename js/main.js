(function () {
  "use strict";

  const DATA = window.CV_DATA;
  const S = DATA.shared;
  const SECTIONS = ["about", "experience", "projects", "skills", "contact"];
  const $ = (sel) => document.querySelector(sel);

  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (e) {
      return null;
    }
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  const chips = (items, cls = "") => items.map((s) => `<li class="chip ${cls}">${esc(s)}</li>`).join("");
  const bullets = (items) => `<ul class="bullets">${items.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`;

  const icons = {
    mail: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z"/></svg>',
    github: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.3 4.7-4.6 5 .4.3.7 1 .7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
    cap: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 10-10-5-10 5 10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>'
  };

  function renderNav(t) {
    $("#navLinks").innerHTML = SECTIONS.map((id) => `<a href="#${id}" data-section="${id}">${esc(t.nav[id])}</a>`).join("");
    document.querySelector('[data-bind="initials"]').textContent = S.initials;
  }

  function renderHero(t) {
    const h = t.hero;
    const e = t.education;
    $("#about").innerHTML = `
      <div class="hero-grid">
        <div class="hero-photo reveal">
          <div class="photo-ring">
            <img src="${esc(S.photo)}" alt="${esc(S.name)}" onerror="this.remove()">
            <span class="photo-fallback">${esc(S.initials)}</span>
          </div>
        </div>
        <div class="hero-text reveal">
          <p class="eyebrow">${esc(h.greeting)}</p>
          <h1>${esc(S.name)}</h1>
          <p class="roles">${h.roles.map((r) => `<span>${esc(r)}</span>`).join("")}</p>
          <p class="lead">${esc(h.about)}</p>
          <div class="cta">
            <a class="btn btn-primary" href="#contact">${esc(h.ctaContact)}</a>
            <a class="btn btn-ghost" href="${esc(S.github)}" target="_blank" rel="noopener">${icons.github} GitHub</a>
            <a class="btn btn-ghost" href="${esc(S.documentsUrl)}" target="_blank" rel="noopener">${esc(h.ctaDocs)} ${icons.arrow}</a>
          </div>
        </div>
      </div>
      <article class="card edu-card reveal">
        <div class="edu-icon">${icons.cap}</div>
        <div>
          <p class="card-label">${esc(e.title)}</p>
          <h3>${esc(e.degree)}</h3>
          <p class="muted">${esc(e.school)}</p>
          <p class="edu-thesis"><strong>${esc(e.thesisLabel)}:</strong> ${esc(e.thesis)}</p>
          <p class="edu-thesis"><strong>${esc(e.courseworkLabel)}:</strong> ${esc(e.coursework)}</p>
        </div>
        <div class="edu-meta">
          <span class="pill">${esc(e.period)}</span>
          <span class="pill pill-accent">${esc(e.gpa)}</span>
        </div>
      </article>`;
  }

  function sectionHead(title, subtitle) {
    return `<div class="section-head reveal"><h2>${esc(title)}</h2>${subtitle ? `<p class="muted">${esc(subtitle)}</p>` : ""}</div>`;
  }

  function renderExperience(t) {
    const x = t.experience;
    const stats = `<ul class="stats">${S.stats
      .map((s) => `<li><strong>${esc(s.value)}</strong><span>${esc(x.statLabels[s.key])}</span></li>`)
      .join("")}</ul>`;
    const groups = x.groups
      .map(
        (g) => `
        <div class="org reveal">
          <div class="org-head">
            ${g.logo ? `<img class="org-logo" src="${esc(g.logo)}" alt="" loading="lazy">` : ""}
            <h3 class="org-name">${esc(g.org)}</h3>
          </div>
          <ol class="timeline">
            ${g.roles
              .map(
                (r) => `
              <li class="timeline-item">
                <article class="card">
                  <div class="role-head">
                    <h4>${esc(r.title)}</h4>
                    <span class="pill">${esc(r.period)}</span>
                  </div>
                  ${r.stats ? stats : ""}
                  ${bullets(r.points)}
                </article>
              </li>`
              )
              .join("")}
          </ol>
        </div>`
      )
      .join("");
    const extras = `<div class="extras-grid">${x.extras
      .map(
        (ex) => `
        <div class="reveal">
          <h3 class="org-name extras-title">${esc(ex.title)}</h3>
          ${ex.items
            .map(
              (it) => `
            <article class="card">
              <div class="role-head">
                <h4>${esc(it.name)}</h4>
                <span class="pill">${esc(it.period)}</span>
              </div>
              ${bullets(it.points)}
            </article>`
            )
            .join("")}
        </div>`
      )
      .join("")}</div>`;
    $("#experience").innerHTML = sectionHead(x.title, x.subtitle) + groups + extras;
  }

  function renderProjects(t) {
    const p = t.projects;
    const cards = p.items
      .map(
        (it, i) => `
        <article class="card project reveal">
          <div class="project-top">
            <span class="project-num">0${i + 1}</span>
            <span class="pill pill-accent">${esc(it.badge)}</span>
          </div>
          <h3>${esc(it.name)}</h3>
          <p class="project-kind">${esc(it.kind)} · ${esc(it.period)}</p>
          ${bullets(it.points)}
          <p class="card-label">${esc(p.techLabel)}</p>
          <ul class="chips">${chips(it.tech, "chip-sm")}</ul>
        </article>`
      )
      .join("");
    $("#projects").innerHTML =
      sectionHead(p.title, p.subtitle) +
      `<div class="project-grid">${cards}</div>
       <p class="more reveal"><a class="link" href="${esc(S.projectsUrl)}" target="_blank" rel="noopener">${esc(p.more)} ${icons.arrow}</a></p>`;
  }

  function renderSkills(t) {
    const k = t.skills;
    $("#skills").innerHTML =
      sectionHead(k.title) +
      `<div class="skills-grid">${k.groups
        .map((g, i) => `<article class="card reveal"><h3>${esc(g.title)}</h3><ul class="chips">${chips(g.items, i === 0 ? "chip-grad" : "")}</ul></article>`)
        .join("")}</div>`;
  }

  function renderContact(t) {
    const c = t.contact;
    const items = [
      { icon: icons.mail, label: S.email, href: `mailto:${S.email}` },
      { icon: icons.linkedin, label: S.linkedinLabel || "LinkedIn", href: S.linkedin, ext: true },
      S.github && { icon: icons.github, label: S.githubLabel || "GitHub", href: S.github, ext: true },
      S.phone && { icon: icons.phone, label: S.phone, href: S.phoneHref || `tel:${S.phone}` },
      { icon: icons.doc, label: c.docs, href: S.documentsUrl, ext: true },
      { icon: icons.pin, label: c.location }
    ].filter(Boolean);
    $("#contact").innerHTML = `
      <div class="contact-card reveal">
        <h2>${esc(c.title)}</h2>
        <p>${esc(c.text)}</p>
        <ul class="contact-list">
          ${items
            .map((i) => {
              const inner = `${i.icon}<span>${esc(i.label)}</span>`;
              return `<li>${
                i.href ? `<a href="${esc(i.href)}"${i.ext ? ' target="_blank" rel="noopener"' : ""}>${inner}</a>` : `<span class="static">${inner}</span>`
              }</li>`;
            })
            .join("")}
        </ul>
      </div>`;
    $("#footer").innerHTML = `<p>© ${new Date().getFullYear()} ${esc(S.name)} · ${esc(c.footer)}</p>`;
  }

  // Scroll reveal
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealObserver =
    "IntersectionObserver" in window && !reduceMotion
      ? new IntersectionObserver(
          (entries) =>
            entries.forEach((en) => {
              if (en.isIntersecting) {
                en.target.classList.add("visible");
                revealObserver.unobserve(en.target);
              }
            }),
          { threshold: 0.12 }
        )
      : null;

  function observeReveals() {
    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add("visible");
    });
  }

  // Highlight the nav link of the section in view
  const sectionObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) =>
            entries.forEach((en) => {
              if (!en.isIntersecting) return;
              document.querySelectorAll("#navLinks a").forEach((a) => a.classList.toggle("active", a.dataset.section === en.target.id));
            }),
          { rootMargin: "-45% 0px -50% 0px" }
        )
      : null;

  function render(lang) {
    const t = DATA[lang] || DATA.en;
    document.documentElement.lang = lang;
    renderNav(t);
    renderHero(t);
    renderExperience(t);
    renderProjects(t);
    renderSkills(t);
    renderContact(t);
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    // Content already seen stays visible after switching language
    if (render.done) document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
    observeReveals();
    render.done = true;
  }

  // Language
  let lang = store("cv-lang") || "en";
  if (!DATA[lang]) lang = "en";
  document.querySelectorAll("[data-lang]").forEach((btn) =>
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      store("cv-lang", lang);
      render(lang);
    })
  );

  // Theme
  $("#themeToggle").addEventListener("click", () => {
    const root = document.documentElement;
    const current = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    store("cv-theme", next);
  });

  // Mobile menu
  const menuBtn = $("#menuToggle");
  menuBtn.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $("#navLinks").addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      document.body.classList.remove("menu-open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Navbar shadow on scroll
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  render(lang);
  if (sectionObserver) SECTIONS.forEach((id) => sectionObserver.observe(document.getElementById(id)));
})();
