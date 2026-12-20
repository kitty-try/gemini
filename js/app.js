/**
 * MAIN PORTFOLIO APPLICATION CONTROLLER
 * =====================================
 * Renders all sections dynamically from window.PORTFOLIO_DATA (js/data.js).
 * Zero build step required — works directly on GitHub Pages and local browsers.
 */

(function initApp() {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  // --- SVG Icon Library (crisp, zero CDN dependencies) ---
  const ICONS = {
    scholar: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/></svg>`,
    orcid: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM8.6 16.6H7.1V9.3h1.5v7.3zM7.85 8.4a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8zm5.35 8.2h-2.9V9.3h2.9c2.6 0 4 1.6 4 3.65s-1.4 3.65-4 3.65zm0-5.95h-1.4v4.6h1.4c1.65 0 2.45-.95 2.45-2.3s-.8-2.3-2.45-2.3z"/></svg>`,
    wos: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
    researchgate: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 16V8h3.5a2.5 2.5 0 0 1 0 5H8m3 0 3.5 3"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.5 17v-7H6v7h2.5zM7.25 8.75a1.45 1.45 0 1 0 0-2.9 1.45 1.45 0 0 0 0 2.9zM18 17v-3.9c0-2.1-1.12-3.1-2.62-3.1-1.2 0-1.74.66-2.04 1.13V10H10.9v7h2.44v-3.47c0-.91.17-1.8 1.3-1.8 1.12 0 1.13 1.05 1.13 1.86V17H18z"/></svg>`,
    brain: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4a3 3 0 0 0-3 3v10a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3Z"/><path d="M9 9H7a3 3 0 0 0 0 6h2M15 9h2a3 3 0 0 1 0 6h-2"/></svg>`,
    network: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M12 7.5 6.5 16M12 7.5 17.5 16M7.5 18h9"/></svg>`,
    chart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>`,
    code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/></svg>`,
    robot: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 14h.01M15 14h.01M9 17h6"/></svg>`,
    microscope: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/></svg>`,
    layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5"/></svg>`,
    external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/></svg>`
  };

  // --- Utilities ---
  const $ = (sel, root = document) => root.querySelector(sel);
  const toastEl = $("#toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function copyText(text, label = "Copied to clipboard") {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(label);
  }

  function highlightAuthor(authorsStr) {
    return authorsStr.replace(/(Md Musa Haque|M\. M\. Haque)/g, "<strong>$1</strong>");
  }

  function buildBibtex(pub) {
    const key = `haque${pub.year}_${pub.id.replace(/[^a-z0-9]/gi, "").slice(-8)}`;
    const entryType = pub.type === "Conference Paper" ? "inproceedings" : "article";
    const venueField = pub.type === "Conference Paper" ? "booktitle" : "journal";
    return `@${entryType}{${key},
  title     = {${pub.title}},
  author    = {${pub.authors}},
  ${venueField} = {${pub.venue}},
  year      = {${pub.year}}${pub.doi ? `,\n  doi       = {${pub.doi}}` : ""},
  url       = {${pub.url}}
}`;
  }

  // --- Theme Toggle ---
  const themeBtn = $("#themeToggle");
  const savedTheme = localStorage.getItem("mh-theme");
  if (savedTheme === "light") document.documentElement.setAttribute("data-theme", "light");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      if (isLight) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("mh-theme", "dark");
      } else {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem("mh-theme", "light");
      }
    });
  }

  // --- Mobile Nav & Scroll Chrome ---
  const mobileBtn = $("#mobileMenuBtn");
  const navLinks = $("#navLinks");
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  const header = $("#siteHeader");
  const progressBar = $("#scrollProgress");
  window.addEventListener("scroll", () => {
    const top = window.scrollY;
    if (header) header.classList.toggle("scrolled", top > 20);
    if (progressBar) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = `${h > 0 ? Math.min(100, (top / h) * 100) : 0}%`;
    }
  }, { passive: true });

  // --- Hero Profile Injection ---
  const heroSocialRow = $("#heroSocialRow");
  if (heroSocialRow) {
    heroSocialRow.innerHTML = DATA.profile.socialLinks.map((s) => `
      <a class="social-pill" href="${s.url}" target="_blank" rel="noopener noreferrer">
        ${ICONS[s.icon] || ICONS.external}
        <span>${s.label}</span>
      </a>
    `).join("");
  }

  const heroChips = $("#heroChips");
  if (heroChips) {
    heroChips.innerHTML = DATA.profile.highlights.map((h) => `<span class="hero-chip">${h}</span>`).join("");
  }

  // --- Click-Triggered Profile Picture Animation ---
  const avatarBtn = $("#avatarButton");
  if (avatarBtn) {
    const sparkColors = ["#22d3ee", "#818cf8", "#f472b6", "#34d399", "#fbbf24"];
    avatarBtn.addEventListener("click", () => {
      avatarBtn.classList.remove("burst");
      void avatarBtn.offsetWidth; // trigger reflow
      avatarBtn.classList.add("burst");

      // Double expanding ripple
      for (let i = 0; i < 2; i++) {
        const rip = document.createElement("span");
        rip.className = "avatar-ripple";
        rip.style.borderColor = i === 0 ? "#22d3ee" : "#f472b6";
        rip.style.animationDelay = `${i * 0.14}s`;
        avatarBtn.appendChild(rip);
        setTimeout(() => rip.remove(), 1100);
      }

      // Radial particle burst
      for (let i = 0; i < 16; i++) {
        const spark = document.createElement("span");
        spark.className = "avatar-spark";
        const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.25;
        const dist = 125 + Math.random() * 68;
        spark.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
        spark.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
        spark.style.background = sparkColors[i % sparkColors.length];
        spark.style.boxShadow = `0 0 10px ${sparkColors[i % sparkColors.length]}`;
        avatarBtn.appendChild(spark);
        setTimeout(() => spark.remove(), 900);
      }
      showToast("Md Musa Haque · AI, ML, Robotics & Healthcare Research");
    });
  }

  // --- Animated Statistics Cards ---
  const statsGrid = $("#statsGrid");
  if (statsGrid) {
    statsGrid.innerHTML = DATA.stats.items.map((item) => `
      <div class="stat-card" data-accent="${item.accent}">
        <div class="stat-inner">
          <div class="stat-value" data-target="${item.value}" data-suffix="${item.suffix}">0${item.suffix}</div>
          <div class="stat-label">${item.label}</div>
          <div class="stat-detail">${item.detail}</div>
          <div class="stat-source">Source: ${item.source}</div>
        </div>
      </div>
    `).join("");
  }

  const statsNoteEl = $("#statsNote");
  if (statsNoteEl) {
    statsNoteEl.textContent = `Last verified: ${DATA.stats.lastUpdated} · ${DATA.stats.sourceNote}`;
  }

  // Optional live ORCID public API sync button
  const syncStatsBtn = $("#syncStatsBtn");
  if (syncStatsBtn) {
    syncStatsBtn.addEventListener("click", async () => {
      syncStatsBtn.disabled = true;
      syncStatsBtn.textContent = "Checking ORCID…";
      try {
        const res = await fetch(`https://pub.orcid.org/v3.0/${DATA.stats.orcidId}/works`, {
          headers: { Accept: "application/json" }
        });
        if (!res.ok) throw new Error("Network response not ok");
        const json = await res.json();
        const orcidCount = Array.isArray(json.group) ? json.group.length : 0;
        showToast(`ORCID reachable: ${orcidCount} public work group(s) found. Verified Scholar count remains ${DATA.stats.items[1].value}.`);
      } catch {
        showToast("Live API unavailable offline/blocked — displaying verified local metrics from js/data.js.");
      } finally {
        syncStatsBtn.disabled = false;
        syncStatsBtn.textContent = "Sync Live (ORCID)";
      }
    });
  }

  // Animate stat counters on view
  let statsAnimated = false;
  function animateCounters() {
    if (statsAnimated) return;
    statsAnimated = true;
    document.querySelectorAll(".stat-value").forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const duration = 1200;
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  // --- Citation Mini Bar Chart ---
  const citationChart = $("#citationBars");
  if (citationChart) {
    const timeline = DATA.stats.citationTimeline;
    const maxVal = Math.max(1, ...timeline.map((t) => t.count));
    citationChart.innerHTML = timeline.map((t) => {
      const pct = Math.max(t.count > 0 ? 12 : 4, Math.round((t.count / maxVal) * 100));
      return `
        <div class="bar-col">
          <span class="bar-num">${t.count}</span>
          <div class="bar-fill" style="height:${pct}%" title="${t.year}: ${t.count} citations"></div>
          <span class="bar-yr">${t.year}</span>
        </div>
      `;
    }).join("");
  }

  // --- Skills Section ---
  const skillsGrid = $("#skillsGrid");
  if (skillsGrid) {
    skillsGrid.innerHTML = DATA.skillCategories.map((cat) => `
      <article class="card reveal" data-accent="${cat.accent}">
        <div class="skill-head">
          <div class="skill-icon">${ICONS[cat.icon] || ICONS.layers}</div>
          <h3>${cat.title}</h3>
        </div>
        <p class="skill-summary">${cat.summary}</p>
        <div class="tag-list">
          ${cat.skills.map((sk) => `<span class="tag">${sk}</span>`).join("")}
        </div>
      </article>
    `).join("");
  }

  // --- Projects Section ---
  const projectsGrid = $("#projectsGrid");
  if (projectsGrid) {
    projectsGrid.innerHTML = DATA.projects.map((p) => `
      <article class="card project-card reveal">
        <div class="project-top">
          <span class="badge ${p.accent}">${p.domain}</span>
          <span class="project-period">${p.period}</span>
        </div>
        <h3>${p.title}</h3>
        <div class="project-org">${p.type} · ${p.organization}</div>
        <p class="project-desc">${p.description}</p>
        <div class="project-achievement">${p.achievement}</div>
        <div class="tag-list">
          ${p.technologies.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
        <div class="project-footer">
          ${p.links.map((l) => `
            <a class="btn btn-secondary btn-sm" href="${l.url}" ${l.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : "download"}>
              ${l.label} ${ICONS.external}
            </a>
          `).join("")}
        </div>
      </article>
    `).join("");
  }

  // --- Experience & Education ---
  const expTimeline = $("#experienceTimeline");
  if (expTimeline) {
    expTimeline.innerHTML = DATA.experience.map((exp) => `
      <article class="timeline-item card reveal" data-accent="${exp.accent}">
        <span class="timeline-dot"></span>
        <div class="timeline-head">
          <h3>${exp.role}</h3>
          <span class="badge ${exp.accent}">${exp.period}</span>
        </div>
        <div class="timeline-org">${exp.organization} · ${exp.location}</div>
        <ul class="timeline-list">
          ${exp.responsibilities.map((r) => `<li>${r}</li>`).join("")}
        </ul>
        <div class="tag-list">
          ${exp.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </article>
    `).join("");
  }

  const eduStack = $("#educationStack");
  if (eduStack) {
    eduStack.innerHTML = DATA.education.map((edu) => `
      <article class="card edu-card reveal">
        <span class="badge ${edu.accent}">${edu.period}</span>
        <h3>${edu.degree}</h3>
        <div class="edu-inst">${edu.institution}</div>
        <div class="edu-meta">${edu.location} · ${edu.metric}</div>
      </article>
    `).join("");
  }

  // --- Publications Section with Filtering, Search, Sort & BibTeX Modal ---
  const pubList = $("#pubList");
  const pubSearch = $("#pubSearch");
  const pubSort = $("#pubSort");
  const pubFilters = $("#pubDomainFilters");
  const pubCountLabel = $("#pubCountLabel");
  let activePubDomain = "All";

  const pubDomains = ["All", ...new Set(DATA.publications.map((p) => p.domain))];
  if (pubFilters) {
    pubFilters.innerHTML = pubDomains.map((d) => `
      <button type="button" class="filter-pill ${d === "All" ? "active" : ""}" data-domain="${d}">${d}</button>
    `).join("");
    pubFilters.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePubDomain = btn.dataset.domain;
        pubFilters.querySelectorAll(".filter-pill").forEach((el) => el.classList.remove("active"));
        btn.classList.add("active");
        renderPublications();
      });
    });
  }

  function renderPublications() {
    if (!pubList) return;
    const q = (pubSearch?.value || "").trim().toLowerCase();
    const sortBy = pubSort?.value || "citations";

    const filtered = DATA.publications
      .filter((p) => activePubDomain === "All" || p.domain === activePubDomain)
      .filter((p) => {
        if (!q) return true;
        return `${p.title} ${p.authors} ${p.venue} ${p.year} ${p.doi}`.toLowerCase().includes(q);
      })
      .sort((a, b) => {
        if (sortBy === "citations") return b.citations - a.citations || b.year - a.year;
        return b.year - a.year || b.citations - a.citations;
      });

    if (pubCountLabel) {
      pubCountLabel.textContent = `Showing ${filtered.length} of ${DATA.publications.length} verified publications`;
    }

    pubList.innerHTML = filtered.map((p) => `
      <article class="card pub-card">
        <div>
          <div class="pub-meta-top">
            <span class="badge">${p.year}</span>
            <span class="badge violet">${p.domain}</span>
            ${p.award ? `<span class="badge amber">🏆 ${p.award}</span>` : ""}
          </div>
          <a class="pub-title-link" href="${p.url}" target="_blank" rel="noopener noreferrer">
            <span>${p.title}</span>
            ${ICONS.external}
          </a>
          <div class="pub-authors">${highlightAuthor(p.authors)}</div>
          <div class="pub-venue">${p.venue} · <strong>${p.publisher}</strong>${p.doi ? ` · DOI: ${p.doi}` : ""}</div>
        </div>
        <div class="pub-actions">
          <span class="cite-badge">${p.citations} citation${p.citations === 1 ? "" : "s"}</span>
          <button type="button" class="btn btn-secondary btn-sm" data-bibtex="${p.id}">BibTeX</button>
          <a class="btn btn-secondary btn-sm" href="${p.url}" target="_blank" rel="noopener noreferrer">Source ${ICONS.external}</a>
        </div>
      </article>
    `).join("") || `<div class="card"><p style="color:var(--text-secondary)">No matching publications found. Try clearing your filter or search query.</p></div>`;

    pubList.querySelectorAll("[data-bibtex]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pub = DATA.publications.find((item) => item.id === btn.dataset.bibtex);
        if (pub) openBibtexModal(pub);
      });
    });
  }

  if (pubSearch) pubSearch.addEventListener("input", renderPublications);
  if (pubSort) pubSort.addEventListener("change", renderPublications);
  renderPublications();

  // --- BibTeX Modal ---
  const modalBackdrop = $("#bibtexModal");
  const bibtexContent = $("#bibtexContent");
  const bibtexCopyBtn = $("#bibtexCopyBtn");
  const closeModalBtn = $("#closeBibtexModal");
  let currentBibtex = "";

  function openBibtexModal(pub) {
    currentBibtex = buildBibtex(pub);
    if (bibtexContent) bibtexContent.textContent = currentBibtex;
    if (modalBackdrop) modalBackdrop.classList.add("open");
  }
  function closeModal() {
    if (modalBackdrop) modalBackdrop.classList.remove("open");
  }
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  if (bibtexCopyBtn) {
    bibtexCopyBtn.addEventListener("click", () => copyText(currentBibtex, "BibTeX copied to clipboard!"));
  }

  // --- Future Research Ideas ---
  const ideasGrid = $("#ideasGrid");
  if (ideasGrid) {
    ideasGrid.innerHTML = DATA.researchIdeas.map((idea) => `
      <article class="card idea-card reveal">
        <div class="project-top">
          <span class="badge ${idea.accent}">${idea.domain}</span>
          <span class="badge amber">${idea.status}</span>
        </div>
        <h3>${idea.title}</h3>
        <p class="idea-block"><strong>Problem:</strong> ${idea.problem}</p>
        <p class="idea-block"><strong>Overview:</strong> ${idea.overview}</p>
        <div class="idea-details">
          <p class="idea-block"><strong>Proposed Methodology:</strong> ${idea.methodology}</p>
          <p class="idea-block"><strong>Potential Impact:</strong> ${idea.impact}</p>
          <div>
            <strong style="font-size:0.84rem;">Research Roadmap Timeline</strong>
            <ul class="idea-timeline">
              ${idea.timeline.map((step) => `<li>${step}</li>`).join("")}
            </ul>
          </div>
        </div>
        <div class="project-footer">
          <button type="button" class="btn btn-secondary btn-sm toggle-idea-btn">View Methodology & Timeline</button>
        </div>
      </article>
    `).join("");

    ideasGrid.querySelectorAll(".toggle-idea-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".idea-card");
        const expanded = card.classList.toggle("expanded");
        btn.textContent = expanded ? "Hide Details" : "View Methodology & Timeline";
      });
    });
  }

  // --- Academic Achievements ---
  const editorialList = $("#editorialList");
  if (editorialList) {
    editorialList.innerHTML = DATA.achievements.editorialBoards.map((eb) => `
      <div class="editorial-item">
        <strong>${eb.journal}</strong>
        <span>${eb.role}</span>
      </div>
    `).join("");
  }

  const reviewList = $("#reviewList");
  if (reviewList) {
    const maxRev = Math.max(...DATA.achievements.peerReviews.map((r) => r.count));
    reviewList.innerHTML = DATA.achievements.peerReviews.map((r) => `
      <div class="review-row">
        <span>${r.journal}</span>
        <div class="review-bar-track">
          <div class="review-bar-fill" style="width:${Math.round((r.count / maxRev) * 100)}%"></div>
        </div>
        <span class="review-count">${r.count}</span>
      </div>
    `).join("");
  }

  const reviewNoteEl = $("#peerReviewNote");
  if (reviewNoteEl) reviewNoteEl.textContent = DATA.achievements.peerReviewNote;

  // --- Contact Profile Tiles ---
  const contactTiles = $("#contactProfileTiles");
  if (contactTiles) {
    contactTiles.innerHTML = DATA.profile.socialLinks.map((s) => `
      <a class="profile-tile" href="${s.url}" target="_blank" rel="noopener noreferrer">
        <strong>${s.label} ↗</strong>
        <span>${s.handle}</span>
      </a>
    `).join("");
  }

  const copyEmailBtn = $("#copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => copyText(DATA.profile.email, "Email copied: " + DATA.profile.email));
  }

  // --- Scroll Reveal & Stat Counter Observer ---
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  const statsObserver = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      animateCounters();
      statsObserver.disconnect();
    }
  }, { threshold: 0.25 });

  if (statsGrid) statsObserver.observe(statsGrid);
})();
