/**
 * ============================================================================
 * 2026 — THE JOURNEY | Infographic Bootstrap
 * ============================================================================
 */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const data = window.TIMELINE_DATA;
    if (!data || !Array.isArray(data.milestones)) {
      console.error("TIMELINE_DATA is missing or invalid.");
      return;
    }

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

    window.JourneyInteractions.init({
      milestones: data.milestones,
      elements: elements
    });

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
