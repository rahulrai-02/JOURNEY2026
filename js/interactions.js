/**
 * ============================================================================
 * 2026 — THE JOURNEY | Year View & Single-Project Drill-Down Interactions
 * ============================================================================
 */

window.JourneyInteractions = (function () {
  "use strict";

  const MONTHS = [
    { short: "JAN", full: "January" },
    { short: "FEB", full: "February" },
    { short: "MAR", full: "March" },
    { short: "APR", full: "April" },
    { short: "MAY", full: "May" },
    { short: "JUN", full: "June" },
    { short: "JUL", full: "July" },
    { short: "AUG", full: "August" },
    { short: "SEP", full: "September" },
    { short: "OCT", full: "October" },
    { short: "NOV", full: "November" },
    { short: "DEC", full: "December" }
  ];

  let state = {
    milestones: [],
    mode: "year", // "year" | "project"
    activeProject: null,
    activeProjectColor: null
  };

  let els = {};

  function init(config) {
    state.milestones = config.milestones || [];
    els = config.elements;

    buildMonthNav();
    if (els.hubResetBtn) {
      els.hubResetBtn.textContent = "\u2190 Back to 2026";
      els.hubResetBtn.addEventListener("click", showYearView);
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.mode === "project") {
        showYearView();
      }
    });

    showYearView();
  }

  function buildQuickLinks() {
    if (!els.quickLinksBar) return;
    els.quickLinksBar.innerHTML = "";

    const collected = [];
    state.milestones.forEach((m, idx) => {
      if (Array.isArray(m.links)) {
        m.links.forEach((lnk) => {
          if (lnk && lnk.url) {
            collected.push({
              label: lnk.label || m.title,
              url: lnk.url,
              color: m.color || "#2F80ED",
              index: idx
            });
          }
        });
      }
    });

    if (collected.length === 0) {
      els.quickLinksBar.hidden = true;
      return;
    }

    els.quickLinksBar.hidden = false;
    const lbl = document.createElement("span");
    lbl.className = "quick-links-label";
    lbl.textContent = "Dashboards & Links:";
    els.quickLinksBar.appendChild(lbl);

    collected.forEach((item) => {
      const a = document.createElement("a");
      a.className = "quick-link-pill";
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.style.setProperty("--link-accent", item.color);

      const dot = document.createElement("span");
      dot.className = "quick-link-dot";
      dot.setAttribute("aria-hidden", "true");

      const txt = document.createElement("span");
      txt.textContent = `${item.label} \u2197`;

      a.appendChild(dot);
      a.appendChild(txt);
      els.quickLinksBar.appendChild(a);
    });
  }

  function buildMonthNav() {
    els.monthNavList.innerHTML = "";
    const activeMonths = new Set(
      state.milestones.map((m) => (m.month || "").trim().toLowerCase())
    );

    MONTHS.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "month-btn";
      if (activeMonths.has(m.full.toLowerCase())) {
        btn.classList.add("has-project");
      }
      btn.dataset.month = m.full.toLowerCase();
      btn.textContent = m.short;
      btn.setAttribute("aria-label", `Select ${m.full} 2026`);
      btn.addEventListener("click", () => selectMonth(m.full.toLowerCase()));
      els.monthNavList.appendChild(btn);
    });
  }

  function selectMonth(monthLower) {
    const match = state.milestones.find(
      (m) => (m.month || "").trim().toLowerCase() === monthLower
    );
    if (match) {
      const idx = state.milestones.indexOf(match);
      showProjectView(match, idx);
    } else {
      showYearView();
      setActiveMonth(monthLower);
    }
  }

  function setActiveMonth(monthLower) {
    els.monthNavList.querySelectorAll(".month-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.month === monthLower);
    });
  }

  function showYearView() {
    state.mode = "year";
    state.activeProject = null;

    els.hubDetail.hidden = true;
    els.hubDefault.hidden = false;
    els.monthNavList.querySelectorAll(".month-btn").forEach((b) => b.classList.remove("is-active"));

    window.JourneyInfographic.renderPills({
      items: state.milestones,
      colLeftEl: els.colLeftEl,
      colRightEl: els.colRightEl,
      onSelect: function (item, index, color) {
        showProjectView(item, index, color);
      },
      onHover: function (item, index, color) {
        previewProjectInHub(item, color);
      },
      onHoverEnd: function () {
        restoreDefaultHub();
      }
    });

    redrawBoard();
  }

  function renderHighlightedText(container, text) {
    container.textContent = "";
    if (!text) return;
    const regex = /(\b(?:two-day|three-day|five-day|\d+-day|\d+\+?)\b)/gi;
    let lastIdx = 0;
    let match;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIdx) {
        container.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
      }
      const span = document.createElement("span");
      span.className = "num-highlight";
      span.textContent = match[0];
      container.appendChild(span);
      lastIdx = regex.lastIndex;
    }
    if (lastIdx < text.length) {
      container.appendChild(document.createTextNode(text.slice(lastIdx)));
    }
  }

  function previewProjectInHub(item, color) {
    if (state.mode !== "year") return;
    els.centerHub.style.setProperty("--hub-accent", color || "#2F80ED");
    const titleEl = els.hubDefault.querySelector(".hub-title");
    const descEl = els.hubDefault.querySelector(".hub-desc");
    if (titleEl) {
      titleEl.textContent = "";
      const badge = document.createElement("span");
      badge.className = "hub-detail-badge";
      badge.style.cssText = `color:${color}; display:block; margin-bottom:4px;`;
      badge.textContent = item.date || item.month || "";
      const heading = document.createElement("span");
      heading.className = "hub-detail-title";
      heading.style.cssText = "display:block; font-size:1.05rem;";
      heading.textContent = item.title || "";
      titleEl.appendChild(badge);
      titleEl.appendChild(heading);
    }
    if (descEl) {
      renderHighlightedText(descEl, item.description || "");
    }
  }

  function restoreDefaultHub() {
    if (state.mode !== "year") return;
    const titleEl = els.hubDefault.querySelector(".hub-title");
    const descEl = els.hubDefault.querySelector(".hub-desc");
    if (titleEl) {
      titleEl.innerHTML = `<span class="hub-title-strong">2026</span> <span class="hub-title-light">JOURNEY</span>`;
    }
    if (descEl) {
      descEl.textContent = "January \u2014 December 2026. Click any milestone node (01\u201308) to inspect full project details and outcomes.";
    }
  }

  function getProjectItems(project) {
    if (Array.isArray(project.breakdown) && project.breakdown.length > 0) {
      return project.breakdown.map((b, i) => ({
        id: `${project.id}-sub-${i}`,
        label: b.label || `PART ${String(i + 1).padStart(2, "0")}`,
        title: b.title,
        description: b.description || "",
        icon: b.icon || project.icon,
        logo: b.logo || "",
        url: b.url || ""
      }));
    }

    const raw = project.highlights || project.activities || [];
    const items = raw.map((text, i) => ({
      id: `${project.id}-sub-${i}`,
      label: `KEY ${String(i + 1).padStart(2, "0")}`,
      title: text.length > 36 ? text.slice(0, 34) + "\u2026" : text,
      description: text,
      icon: project.icon
    }));

    if (items.length === 0) {
      items.push({
        id: `${project.id}-sub-0`,
        label: project.date || project.month,
        title: project.title,
        description: project.details || project.description,
        icon: project.icon
      });
    }
    return items;
  }

  function showProjectView(project, index, accentColor) {
    state.mode = "project";
    state.activeProject = project;
    const color = accentColor || project.color || "#2F80ED";
    state.activeProjectColor = color;

    if (project.month) {
      setActiveMonth(project.month.toLowerCase());
    }

    // Center hub becomes dedicated to this single project
    els.centerHub.style.setProperty("--hub-accent", color);
    els.hubDefault.hidden = true;
    els.hubDetail.hidden = false;
    els.hubDate.textContent = project.date || project.month;
    els.hubDate.style.color = color;
    els.hubDetailTitle.textContent = project.title;
    renderHighlightedText(els.hubDetailDesc, project.details || project.description);
    els.hubDetailList.innerHTML = "";
    renderHubLinks(project.links || []);

    const subItems = getProjectItems(project);

    window.JourneyInfographic.renderPills({
      items: subItems,
      colLeftEl: els.colLeftEl,
      colRightEl: els.colRightEl,
      onSelect: function (subItem, subIdx, subColor) {
        highlightSubItem(subItem, subColor);
      }
    });

    redrawBoard();
  }

  function highlightSubItem(subItem, subColor) {
    els.boardEl.querySelectorAll(".pill-card").forEach((c) => {
      c.classList.toggle("is-selected", c.dataset.id === subItem.id);
    });
    els.connectorsSvg.querySelectorAll(".connector-path, .connector-flow, .connector-dot").forEach((el) => {
      const isMatch = el.dataset.id === subItem.id;
      el.classList.toggle("is-active", isMatch);
      if (isMatch) el.style.setProperty("--active-color", subColor);
    });

    renderHighlightedText(els.hubDetailDesc, `${subItem.title}: ${subItem.description}`);
    if (subItem.label) {
      els.hubDate.textContent = `${state.activeProject.date || state.activeProject.month} \u00B7 ${subItem.label}`;
    }
    if (subItem.url) {
      renderHubLinks([{ label: `Open ${subItem.title}`, url: subItem.url }]);
    } else {
      renderHubLinks(state.activeProject && state.activeProject.links ? state.activeProject.links : []);
    }
  }

  function renderHubLinks(links) {
    if (!els.hubLinks) return;
    els.hubLinks.innerHTML = "";
    if (!Array.isArray(links) || links.length === 0) {
      els.hubLinks.hidden = true;
      return;
    }
    els.hubLinks.hidden = false;
    links.forEach((lnk) => {
      if (!lnk || !lnk.url) return;
      const a = document.createElement("a");
      a.className = "hub-link-btn";
      a.href = lnk.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = `${lnk.label || "Open Link"} \u2197`;
      els.hubLinks.appendChild(a);
    });
  }

  function redrawBoard() {
    requestAnimationFrame(() => {
      window.JourneyInfographic.drawConnectors(
        els.boardEl,
        els.connectorsSvg,
        els.centerHub
      );
      window.JourneyInfographic.animateEntrance(els.boardEl);
    });
  }

  function refreshData(milestones) {
    state.milestones = milestones || [];
    buildMonthNav();
    showYearView();
  }

  function getState() {
    return {
      mode: state.mode,
      activeProject: state.activeProject
    };
  }

  return {
    init,
    refreshData,
    redrawBoard,
    getState
  };
})();
