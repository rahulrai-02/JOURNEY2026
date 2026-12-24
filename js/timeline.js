/**
 * ============================================================================
 * 2026 — THE JOURNEY | 8-Node Pill & SVG Elbow Connector Renderer
 * ============================================================================
 */

window.JourneyInfographic = (function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  // Exact 8-colour progression matching the reference infographic
  const PILL_COLORS = [
    "#EAB308", // 01 Gold
    "#F27D16", // 02 Orange
    "#E03E73", // 03 Magenta
    "#66459B", // 04 Purple
    "#95C11F", // 05 Lime
    "#45B3A9", // 06 Teal
    "#0095D9", // 07 Sky Blue
    "#0067B8"  // 08 Deep Blue
  ];

  const ICONS = {
    compass:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/></svg>',
    code:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    layers:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 2 8 12 13 22 8 12 3"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12.5 12 17.5 22 12.5"/></svg>',
    users:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><circle cx="15" cy="10" r="2"/><path d="M6 15c.6-1.5 1.8-2 3-2s2.4.5 3 2"/><path d="M12 15c.6-1.5 1.8-2 3-2s2.4.5 3 2"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a13 13 0 0 1 3.5 9 13 13 0 0 1-3.5 9 13 13 0 0 1-3.5-9A13 13 0 0 1 12 3z"/></svg>',
    book:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    award:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><polyline points="8.5 13.5 7 22 12 19.5 17 22 15.5 13.5"/></svg>',
    palette:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    chart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="20" x2="20" y2="20"/><line x1="4" y1="4" x2="4" y2="20"/><rect x="7" y="13" width="2.5" height="7"/><rect x="11.5" y="9" width="2.5" height="11"/><rect x="16" y="6" width="2.5" height="14"/></svg>'
  };

  function createSvgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs).forEach((k) => el.setAttribute(k, attrs[k]));
    return el;
  }

  function renderPills(options) {
    const { items, colLeftEl, colRightEl, onSelect, onHover, onHoverEnd } = options;
    colLeftEl.innerHTML = "";
    colRightEl.innerHTML = "";

    const list = (items || []).slice(0, 8);
    const splitAt = Math.ceil(list.length / 2);

    list.forEach((item, index) => {
      const isLeft = index < splitAt;
      const numStr = String(index + 1).padStart(2, "0");
      const pillColor = PILL_COLORS[index] || item.color || "#3B6E9C";

      const card = document.createElement("button");
      card.type = "button";
      card.className = `pill-card ${isLeft ? "pill-card--left" : "pill-card--right"}`;
      card.dataset.id = item.id || `item-${index}`;
      card.dataset.index = String(index);
      card.dataset.month = (item.month || "").trim().toLowerCase();
      card.style.setProperty("--pill-color", pillColor);
      card.setAttribute("aria-label", `${numStr} ${item.label || item.date || item.month || ""}: ${item.title}`);

      const cap = document.createElement("span");
      cap.className = "pill-cap";
      cap.setAttribute("aria-hidden", "true");
      if (item.logo) {
        const logoImg = document.createElement("img");
        logoImg.className = "pill-logo";
        logoImg.src = item.logo;
        logoImg.alt = "";
        cap.appendChild(logoImg);
      } else {
        cap.innerHTML = ICONS[item.icon] || ICONS.compass;
      }

      const inner = document.createElement("div");
      inner.className = "pill-inner";

      const copy = document.createElement("div");
      copy.className = "pill-copy";

      const monthTag = document.createElement("span");
      monthTag.className = "pill-month-tag";
      monthTag.textContent = item.label || item.date || item.month || "";

      const title = document.createElement("h2");
      title.className = "pill-title";
      title.textContent = item.title;

      const desc = document.createElement("p");
      desc.className = "pill-desc";
      desc.textContent = item.description || "";

      copy.appendChild(monthTag);
      copy.appendChild(title);
      copy.appendChild(desc);

      const divider = document.createElement("span");
      divider.className = "pill-divider";
      divider.setAttribute("aria-hidden", "true");

      const num = document.createElement("span");
      num.className = "pill-num";
      num.textContent = numStr;

      inner.appendChild(copy);
      inner.appendChild(divider);
      inner.appendChild(num);

      card.appendChild(cap);
      card.appendChild(inner);

      cap.addEventListener("click", (e) => {
        if (document.body.classList.contains("is-edit-mode") && window.JourneyEditor && window.JourneyEditor.quickUploadForElement) {
          e.stopPropagation();
          window.JourneyEditor.quickUploadForElement(item, index);
        }
      });

      card.addEventListener("click", () => {
        if (document.body.classList.contains("is-edit-mode") && window.JourneyEditor && window.JourneyEditor.openForElement) {
          window.JourneyEditor.openForElement(item, index);
          return;
        }
        if (typeof onSelect === "function") onSelect(item, index, pillColor);
      });

      card.addEventListener("mouseenter", () => {
        const board = card.closest("#infographic-board");
        if (board) {
          board.querySelectorAll(".connector-path, .connector-dot").forEach((el) => {
            if (el.dataset.id === card.dataset.id) {
              el.classList.add("is-hovered");
              el.style.setProperty("--active-color", pillColor);
            }
          });
        }
        if (typeof onHover === "function") onHover(item, index, pillColor);
      });

      card.addEventListener("mouseleave", () => {
        const board = card.closest("#infographic-board");
        if (board) {
          board.querySelectorAll(".connector-path, .connector-dot").forEach((el) => {
            if (el.dataset.id === card.dataset.id) {
              el.classList.remove("is-hovered");
            }
          });
        }
        if (typeof onHoverEnd === "function") onHoverEnd();
      });

      if (isLeft) {
        colLeftEl.appendChild(card);
      } else {
        colRightEl.appendChild(card);
      }
    });
  }

  /**
   * Draws crisp orthogonal rounded-elbow SVG connectors from each pill (01-08)
   * to its dedicated port around the central stadium hub.
   */
  function drawConnectors(boardEl, svgEl, centerHubEl) {
    svgEl.innerHTML = "";
    if (window.innerWidth <= 1060) return;

    // SVG Glow Filter for Shining Star Heads
    const defs = createSvgEl("defs", {});
    const filter = createSvgEl("filter", {
      id: "star-glow",
      x: "-80%",
      y: "-80%",
      width: "260%",
      height: "260%"
    });
    const blur = createSvgEl("feGaussianBlur", { stdDeviation: "3.2", result: "blur" });
    const merge = createSvgEl("feMerge", {});
    merge.appendChild(createSvgEl("feMergeNode", { in: "blur" }));
    merge.appendChild(createSvgEl("feMergeNode", { in: "SourceGraphic" }));
    filter.appendChild(blur);
    filter.appendChild(merge);
    defs.appendChild(filter);
    svgEl.appendChild(defs);

    const boardRect = boardEl.getBoundingClientRect();
    const hubRect = centerHubEl.getBoundingClientRect();
    const w = boardRect.width;
    const h = boardRect.height;
    svgEl.setAttribute("viewBox", `0 0 ${w} ${h}`);

    const hubLeft = hubRect.left - boardRect.left;
    const hubRight = hubRect.right - boardRect.left;
    const hubTop = hubRect.top - boardRect.top;
    const hubBottom = hubRect.bottom - boardRect.top;
    const hubW = hubRect.width;

    const cards = Array.from(boardEl.querySelectorAll(".pill-card"));
    const leftCards = cards.filter((c) => c.classList.contains("pill-card--left"));
    const rightCards = cards.filter((c) => c.classList.contains("pill-card--right"));

    const topLeftPorts = [0.42, 0.30];
    const botLeftPorts = [0.30, 0.42];
    const topRightPorts = [0.58, 0.70];
    const botRightPorts = [0.70, 0.58];

    function connectGroup(group, isLeft) {
      const mid = Math.ceil(group.length / 2);
      group.forEach((card, i) => {
        const isTop = i < mid;
        const portSlot = isTop ? i : i - mid;
        const ratios = isLeft
          ? (isTop ? topLeftPorts : botLeftPorts)
          : (isTop ? topRightPorts : botRightPorts);
        const ratio = ratios[Math.min(portSlot, ratios.length - 1)];
        const portX = hubLeft + hubW * ratio;
        const portY = isTop ? hubTop - 16 : hubBottom + 16;

        const r = card.getBoundingClientRect();
        const startX = isLeft ? r.right - boardRect.left + 12 : r.left - boardRect.left - 12;
        const startY = r.top - boardRect.top + r.height / 2;

        const isOuter = (isTop && i === 0) || (!isTop && i === group.length - 1);
        const channelOffset = isLeft ? (isOuter ? 42 : 22) : (isOuter ? -42 : -22);
        const midX = isLeft
          ? Math.min(portX - 16, startX + channelOffset)
          : Math.max(portX + 16, startX + channelOffset);
        const approachY = isTop ? Math.min(startY, portY - 26) : Math.max(startY, portY + 26);

        const d = isOuter
          ? `M ${portX.toFixed(1)} ${portY.toFixed(1)} L ${portX.toFixed(1)} ${startY.toFixed(1)} L ${startX.toFixed(1)} ${startY.toFixed(1)}`
          : `M ${portX.toFixed(1)} ${portY.toFixed(1)} L ${portX.toFixed(1)} ${approachY.toFixed(1)} L ${midX.toFixed(1)} ${approachY.toFixed(1)} L ${midX.toFixed(1)} ${startY.toFixed(1)} L ${startX.toFixed(1)} ${startY.toFixed(1)}`;

        const flowColor = card.style.getPropertyValue("--pill-color") || "#2F80ED";
        const path = createSvgEl("path", {
          d,
          class: "connector-path",
          "data-id": card.dataset.id,
          style: `--line-color: ${flowColor};`
        });
        const flowPath = createSvgEl("path", {
          d,
          class: "connector-flow",
          "data-id": card.dataset.id,
          style: `--flow-color: ${flowColor};`
        });

        // Shining Star Head riding continuously along the connector path
        const delaySec = (i * 0.55 + (isLeft ? 0 : 0.28)).toFixed(2);
        const durSec = "3.6s";

        const dotStart = createSvgEl("circle", { cx: startX.toFixed(1), cy: startY.toFixed(1), r: "4.5", class: "connector-dot connector-dot--impact", "data-id": card.dataset.id, style: `--line-color: ${flowColor}; animation-delay: ${delaySec}s;` });
        const dotEnd = createSvgEl("circle", { cx: portX.toFixed(1), cy: portY.toFixed(1), r: "4.5", class: "connector-dot", "data-id": card.dataset.id, style: `--line-color: ${flowColor};` });

        card.style.setProperty("--shine-delay", `${delaySec}s`);
        card.classList.add("has-impact-shine");

        const starGroup = createSvgEl("g", { class: "connector-star" });
        const starHalo = createSvgEl("circle", {
          cx: "0",
          cy: "0",
          r: "6.5",
          fill: flowColor,
          opacity: "0.75",
          filter: "url(#star-glow)"
        });
        const starCore = createSvgEl("circle", {
          cx: "0",
          cy: "0",
          r: "2.8",
          fill: "#FFFFFF"
        });
        const starSparkle = createSvgEl("path", {
          d: "M -5.5 0 L 5.5 0 M 0 -5.5 L 0 5.5",
          stroke: "#FFFFFF",
          "stroke-width": "1.2",
          "stroke-linecap": "round",
          opacity: "0.9"
        });
        const motion = createSvgEl("animateMotion", {
          dur: durSec,
          begin: `${delaySec}s`,
          repeatCount: "indefinite",
          path: d
        });

        starGroup.appendChild(starHalo);
        starGroup.appendChild(starCore);
        starGroup.appendChild(starSparkle);
        starGroup.appendChild(motion);

        svgEl.appendChild(path);
        svgEl.appendChild(flowPath);
        svgEl.appendChild(dotStart);
        svgEl.appendChild(dotEnd);
        svgEl.appendChild(starGroup);

        const len = Math.max(40, Math.round(flowPath.getTotalLength()));
        const seg = 52;
        const gap = len + seg;
        flowPath.style.setProperty("--flow-len", `${gap}`);
        flowPath.style.strokeDasharray = `${seg} ${gap}`;
        flowPath.style.strokeDashoffset = `${seg}`;
        flowPath.style.animationDuration = durSec;
        flowPath.style.animationDelay = `${delaySec}s`;
      });
    }

    connectGroup(leftCards, true);
    connectGroup(rightCards, false);
  }

  function animateEntrance(boardEl) {
    const cards = boardEl.querySelectorAll(".pill-card");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      cards.forEach((c) => c.classList.add("is-visible"));
      return;
    }
    cards.forEach((c, idx) => {
      setTimeout(() => c.classList.add("is-visible"), 60 + idx * 55);
    });
  }

  return {
    renderPills,
    drawConnectors,
    animateEntrance
  };
})();
