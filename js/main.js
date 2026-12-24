/**
 * ============================================================================
 * 2026 — THE JOURNEY | Infographic Bootstrap
 * ============================================================================
 */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const baseData = window.TIMELINE_DATA;
    if (!baseData || !Array.isArray(baseData.milestones)) {
      console.error("TIMELINE_DATA is missing or invalid.");
      return;
    }

    const activeData = window.JourneyEditor
      ? window.JourneyEditor.loadInitialData(baseData)
      : baseData;

    const elements = {
      boardEl: document.getElementById("infographic-board"),
      connectorsSvg: document.getElementById("connectors-svg"),
      colLeftEl: document.getElementById("col-left"),
      colRightEl: document.getElementById("col-right"),
      centerHub: document.getElementById("center-hub"),
      hubDefault: document.getElementById("hub-default"),
      hubDetail: document.getElementById("hub-detail"),
      hubDate: document.getElementById("hub-date"),
      hubDetailTitle: document.getElementById("hub-detail-title"),
      hubDetailDesc: document.getElementById("hub-detail-desc"),
      hubLinks: document.getElementById("hub-links"),
      hubDetailList: document.getElementById("hub-detail-list"),
      hubResetBtn: document.getElementById("hub-reset-btn"),
      quickLinksBar: document.getElementById("quick-links-bar"),
      monthNavList: document.getElementById("month-nav-list")
    };

    function applyMeta(meta) {
      if (!meta) return;
      const titleEl = document.querySelector(".infographic-title");
      const subEl = document.querySelector(".infographic-subtitle");
      if (titleEl && meta.year) {
        const cleanYear = String(meta.year).replace(/\.$/, "");
        titleEl.innerHTML = `<span class="title-strong">${cleanYear}</span> <span class="title-light">THE JOURNEY</span>`;
      }
      if (subEl && meta.subtitle) {
        subEl.textContent = meta.subtitle;
      }
    }

    applyMeta(activeData.meta);

    window.JourneyInteractions.init({
      milestones: activeData.milestones,
      elements: elements
    });

    if (window.JourneyEditor) {
      window.JourneyEditor.init({
        data: activeData,
        onDataChange: function (updated) {
          applyMeta(updated.meta);
          window.JourneyInteractions.refreshData(updated.milestones);
        }
      });
    }

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        window.JourneyInfographic.drawConnectors(
          elements.boardEl,
          elements.connectorsSvg,
          elements.centerHub
        );
      }, 120);
    });
  });
})();
