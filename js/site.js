/* ============================================================
   SITE ENGINE
   Renders the shared header/footer, fills in season/config
   values everywhere, and powers the vendor grid, news lists,
   application banner, and contact form.
   You shouldn't need to edit this file for routine updates —
   use js/config.js, js/vendors-data.js, and js/news-data.js.
   ============================================================ */

(function () {
  "use strict";

  const C = SITE_CONFIG;

  /* ---------- Shared SVG bits ---------- */
  const LOGO_SVG = `
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="22" fill="none" stroke="var(--green)" stroke-width="2.5"/>
      <g stroke="var(--green)" stroke-width="2" stroke-linecap="round" fill="none">
        <path d="M24 10 L24 38"/><path d="M10 24 L38 24"/>
        <path d="M14.1 14.1 L33.9 33.9"/><path d="M33.9 14.1 L14.1 33.9"/>
      </g>
      <circle cx="24" cy="24" r="6.5" fill="var(--green)"/>
      <circle cx="24" cy="24" r="2.6" fill="var(--cream, #F4EFE4)"/>
    </svg>`;

  const ICONS = {
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19C5 9 12 4 20 4c0 10-5 15-15 15z"/><path d="M5 19c3.5-4.5 7.5-8.5 12-12"/></svg>',
    people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c.6-3.7 3.2-6 6.5-6s5.9 2.3 6.5 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.5c2.7.3 4.6 2.2 5 5.5"/></svg>',
    basket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h16l-1.6 9a2 2 0 0 1-2 1.7H7.6a2 2 0 0 1-2-1.7L4 10z"/><path d="M8 10l3.2-6M16 10l-3.2-6"/><path d="M9 14v3M12 14v3M15 14v3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M8 12.5l2.7 2.7L16.5 9"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v5.5"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7h2.4l.4-2.9h-2.8V9.2c0-.8.3-1.4 1.5-1.4h1.4V5.2c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.2H8v2.9h2.5v7h3z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>',
  };
  window.EV_ICONS = ICONS; // pages can reuse these

  const NAV_LINKS = [
    { href: "index.html", label: "Home", key: "home" },
    { href: "about.html", label: "About", key: "about" },
    { href: "vendors.html", label: "Vendors", key: "vendors" },
    { href: "news.html", label: "News", key: "news" },
    { href: "apply.html", label: "Vendor Applications", key: "apply" },
    { href: "contact.html", label: "Contact", key: "contact" },
  ];

  /* ---------- Header ---------- */
  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;
    const active = document.body.dataset.page || "";
    const links = NAV_LINKS.map(
      (l) =>
        `<a href="${l.href}" ${l.key === active ? 'aria-current="page"' : ""}>${l.label}</a>`
    ).join("");

    mount.innerHTML = `
      <div class="header-inner">
        <a class="logo" href="index.html" aria-label="Elmwood Village Farmers Market — home">
          ${LOGO_SVG}
          <span class="logo-word">
            <span class="l1">Elmwood Village</span>
            <span class="l2">Farmers Market</span>
          </span>
        </a>
        <button class="nav-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Open menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
        <nav class="main-nav" id="main-nav" aria-label="Main navigation">
          ${links}
          <span class="chip header-chip"><span class="dot" aria-hidden="true"></span>Open ${WHEN_LINE}</span>
        </nav>
        <span class="chip header-chip header-chip--desktop"><span class="dot" aria-hidden="true"></span>Open ${WHEN_LINE}</span>
      </div>`;

    const toggle = mount.querySelector(".nav-toggle");
    const nav = mount.querySelector(".main-nav");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });

    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        mount.classList.toggle("is-scrolled", window.scrollY > 8);
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;
    const links = NAV_LINKS.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join("");
    mount.innerHTML = `
      <div class="footer-inner">
        <div>
          <a class="logo" href="index.html" aria-label="Elmwood Village Farmers Market — home">
            ${LOGO_SVG}
            <span class="logo-word">
              <span class="l1">Elmwood Village</span>
              <span class="l2">Farmers Market</span>
            </span>
          </a>
          <p class="footer-tagline">A producer-only farmers market on historic Bidwell Parkway — every Saturday since 2001.</p>
        </div>
        <div>
          <h4>Visit</h4>
          <ul>
            <li>${WHEN_LINE}</li>
            <li>${C.seasonStart} – ${C.seasonEnd}</li>
            <li><a href="${C.location.mapLinkUrl}" target="_blank" rel="noopener">${C.location.short}</a></li>
            <li>Buffalo, NY</li>
          </ul>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>${links}</ul>
        </div>
        <div>
          <h4>Follow us</h4>
          <div class="social-links">
            <a href="${C.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.facebook}</a>
            <a href="${C.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.instagram}</a>
          </div>
          <ul style="margin-top:1rem">
            <li><a href="mailto:${C.email}">${C.email}</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} Elmwood Village Farmers Market. All rights reserved.</span>
        <span>Producer-only since 2001 · Buffalo, NY</span>
      </div>`;
  }

  /* ---------- Config text binding ----------
     Any element with data-cfg="key" gets its text filled in.
     Keys: seasonRange, seasonYear, hours, marketDay, whenLine,
     locationShort, locationLong, email, vendorCount, nextSeasonYear */
  function bindConfig() {
    const values = {
      seasonRange: SEASON_RANGE,
      seasonStart: C.seasonStart,
      seasonEnd: C.seasonEnd,
      seasonYear: C.seasonYear,
      nextSeasonYear: C.seasonYear + 1,
      hours: C.hours,
      marketDay: C.marketDay,
      whenLine: WHEN_LINE,
      locationShort: C.location.short,
      locationLong: C.location.long,
      email: C.email,
      instagramHandle: C.social.instagramHandle,
      vendorCount: C.vendorCount,
      applicationYear: C.applications.year,
    };
    document.querySelectorAll("[data-cfg]").forEach((el) => {
      const key = el.getAttribute("data-cfg");
      if (key in values) el.textContent = values[key];
    });
    document.querySelectorAll("[data-cfg-href]").forEach((el) => {
      const key = el.getAttribute("data-cfg-href");
      if (key === "email") el.setAttribute("href", "mailto:" + C.email);
      if (key === "facebook") el.setAttribute("href", C.social.facebook);
      if (key === "instagram") el.setAttribute("href", C.social.instagram);
      if (key === "mapLink") el.setAttribute("href", C.location.mapLinkUrl);
    });
    document.querySelectorAll("[data-cfg-map]").forEach((el) => {
      el.setAttribute("src", C.location.mapEmbedUrl);
    });
  }

  /* ---------- Vendor rendering ---------- */
  function vendorCard(v) {
    const cat = VENDOR_CATEGORIES[v.category] || v.category;
    const art = v.photo
      ? `<img class="ph-photo" src="${v.photo}" alt="${v.name}">`
      : "";
    return `
      <article class="vendor-card">
        <div class="ph ph--${v.art || "greens"}" role="img" aria-label="Photo placeholder for ${v.name}">${art}</div>
        <div class="vendor-card-body">
          <div class="meta">
            <span class="tag tag--green">${cat}</span>
            ${v.rotating ? '<span class="tag">Rotating</span>' : ""}
          </div>
          <h3>${v.name}</h3>
          <p class="blurb">${v.blurb}</p>
        </div>
      </article>`;
  }

  function renderVendorGrid() {
    const grid = document.getElementById("vendor-grid");
    if (!grid) return;
    const bar = document.getElementById("vendor-filters");
    const cats = [["all", "All vendors"], ...Object.entries(VENDOR_CATEGORIES)];

    function draw(filter) {
      const list = filter === "all" ? VENDORS : VENDORS.filter((v) => v.category === filter);
      grid.innerHTML = list.map(vendorCard).join("");
      const count = document.getElementById("vendor-count-label");
      if (count) count.textContent = `${list.length} vendor${list.length === 1 ? "" : "s"}`;
    }

    if (bar) {
      bar.innerHTML = cats
        .map(([key, label], i) =>
          `<button class="filter-btn" data-filter="${key}" aria-pressed="${i === 0}">${label}</button>`)
        .join("");
      bar.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        bar.querySelectorAll(".filter-btn").forEach((b) => b.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");
        draw(btn.dataset.filter);
      });
    }
    draw("all");
  }

  function renderFeaturedVendors() {
    const mount = document.getElementById("featured-vendors");
    if (!mount) return;
    mount.innerHTML = VENDORS.filter((v) => v.featured).slice(0, 4).map(vendorCard).join("");
  }

  /* ---------- News rendering ---------- */
  function fmtDate(iso) {
    const d = new Date(iso + "T12:00:00");
    return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  }

  function sortedPosts() {
    return [...NEWS_POSTS].sort((a, b) => b.date.localeCompare(a.date));
  }

  function newsCard(p) {
    return `
      <article class="news-card">
        <div class="meta"><span class="tag">${p.tag}</span></div>
        <span class="date">${fmtDate(p.date)}</span>
        <h3><a href="post.html?id=${encodeURIComponent(p.id)}">${p.title}</a></h3>
        <p class="excerpt">${p.excerpt}</p>
        <a class="more" href="post.html?id=${encodeURIComponent(p.id)}">Read more →</a>
      </article>`;
  }

  function renderNewsList() {
    const mount = document.getElementById("news-list");
    if (!mount) return;
    mount.innerHTML = sortedPosts().map(newsCard).join("");
  }

  function renderNewsTeaser() {
    const mount = document.getElementById("news-teaser");
    if (!mount) return;
    mount.innerHTML = sortedPosts().slice(0, 3).map(newsCard).join("");
  }

  function renderPost() {
    const mount = document.getElementById("post-mount");
    if (!mount) return;
    const id = new URLSearchParams(location.search).get("id");
    const post = NEWS_POSTS.find((p) => p.id === id) || sortedPosts()[0];
    document.title = `${post.title} — Elmwood Village Farmers Market`;
    mount.innerHTML = `
      <p><a href="news.html">← All news</a></p>
      <div class="meta mb-2" style="display:flex;gap:.6rem;align-items:center">
        <span class="tag">${post.tag}</span>
        <span class="date" style="font-size:.85rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft)">${fmtDate(post.date)}</span>
      </div>
      <h1 class="post-title">${post.title}</h1>
      <div class="post-body">${post.body}</div>`;
  }

  /* ---------- Application status banner ---------- */
  function renderApplicationStatus() {
    const mount = document.getElementById("application-status");
    if (!mount) return;
    const a = C.applications;
    if (a.open) {
      mount.innerHTML = `
        <div class="status-banner status-banner--open">
          <span class="icon">${ICONS.check}</span>
          <div>
            <h2>${a.openHeadline}</h2>
            <p>${a.openDetail}</p>
            <p class="mt-1"><a class="btn btn--solid" href="${a.formUrl}">Apply to be a vendor</a></p>
          </div>
        </div>`;
    } else {
      mount.innerHTML = `
        <div class="status-banner status-banner--closed">
          <span class="icon">${ICONS.info}</span>
          <div>
            <h2>${a.closedHeadline}</h2>
            <p>${a.closedDetail}</p>
          </div>
        </div>`;
    }
    // Home-page CTA button adjusts to status too
    const cta = document.getElementById("vendor-cta-btn");
    if (cta && !a.open) cta.textContent = "Learn about applying";
  }

  /* ---------- Contact form ---------- */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll(".field[data-required]").forEach((f) => {
        const input = f.querySelector("input, textarea");
        let ok = input.value.trim().length > 0;
        if (ok && input.type === "email") ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.value.trim());
        f.classList.toggle("has-error", !ok);
        if (!ok) valid = false;
      });
      if (!valid) {
        form.querySelector(".field.has-error input, .field.has-error textarea")?.focus();
        return;
      }
      /* NOTE: wire this to a real backend (Formspree, Netlify Forms,
         or your own endpoint) before launch. For now it shows the
         success state client-side. */
      form.style.display = "none";
      const success = document.getElementById("form-success");
      if (success) {
        success.style.display = "block";
        success.querySelector("h3")?.focus?.();
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    bindConfig();
    renderVendorGrid();
    renderFeaturedVendors();
    renderNewsList();
    renderNewsTeaser();
    renderPost();
    renderApplicationStatus();
    initContactForm();
    initReveal();
  });
})();
