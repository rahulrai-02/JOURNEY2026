/**
 * ============================================================================
 * 2026 — THE JOURNEY | On-Website Full Content Editor
 * ============================================================================
 * Supports:
 * - Live editing of all 8 projects, official links, and 8-node breakdowns.
 * - Local Dev Mode (dev_server.py): Saves directly to js/timeline-data.js and
 *   pushes to GitHub with one click.
 * - Static / GitHub Pages Mode: Saves to localStorage and downloads
 *   timeline-data.js.
 */

window.JourneyEditor = (function () {
  "use strict";

  const STORAGE_KEY = "journey2026_data_override_v1";
  const ICON_OPTIONS = ["compass", "code", "layers", "users", "globe", "book", "award", "palette", "chart"];
  const MONTH_OPTIONS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  let state = {
    data: null,
    localApi: false,
    selectedKey: "0" // "meta" or string index "0".."N-1"
  };

  let els = {};
  let onDataChange = null;

  function loadInitialData(baseData) {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.milestones)) {
          return parsed;
        }
      }
    } catch (e) {
      // Ignore storage errors and fall back to file data
    }
    return JSON.parse(JSON.stringify(baseData));
  }

  function init(options) {
    state.data = options.data;
    onDataChange = options.onDataChange;

    els = {
      openBtn: document.getElementById("open-editor-btn"),
      modal: document.getElementById("editor-modal"),
      backdrop: document.getElementById("editor-backdrop"),
      drawer: document.querySelector("#editor-modal .editor-drawer"),
      closeBtn: document.getElementById("editor-close-btn"),
      modeNote: document.getElementById("editor-mode-note"),
      targetSelect: document.getElementById("editor-target-select"),
      addBtn: document.getElementById("editor-add-btn"),
      delBtn: document.getElementById("editor-del-btn"),
      formBody: document.getElementById("editor-form-body"),
      status: document.getElementById("editor-status"),
      resetBtn: document.getElementById("editor-reset-btn"),
      exportBtn: document.getElementById("editor-export-btn"),
      saveBtn: document.getElementById("editor-save-btn"),
      pushBtn: document.getElementById("editor-push-btn")
    };

    if (!els.openBtn || !els.modal) return;

    els.openBtn.addEventListener("click", () => {
      const viewState = window.JourneyInteractions && window.JourneyInteractions.getState
        ? window.JourneyInteractions.getState()
        : { mode: "year", activeProject: null };
      if (viewState.mode === "project" && viewState.activeProject) {
        const pIdx = state.data.milestones.findIndex((m) => m.id === viewState.activeProject.id);
        state.selectedKey = String(pIdx >= 0 ? pIdx : 0);
      }
      openEditor();
    });

    const headerEl = document.querySelector(".infographic-header");
    if (headerEl) {
      headerEl.addEventListener("click", (e) => {
        if (!document.body.classList.contains("is-edit-mode")) return;
        if (e.target.closest("a, button")) return;
        state.selectedKey = "meta";
        openEditor();
      });
    }

    const hubEl = document.getElementById("center-hub");
    if (hubEl) {
      hubEl.addEventListener("click", (e) => {
        if (!document.body.classList.contains("is-edit-mode")) return;
        if (e.target.closest("a, button")) return;
        const viewState = window.JourneyInteractions && window.JourneyInteractions.getState
          ? window.JourneyInteractions.getState()
          : { mode: "year", activeProject: null };
        if (viewState.mode === "project" && viewState.activeProject) {
          const pIdx = state.data.milestones.findIndex((m) => m.id === viewState.activeProject.id);
          state.selectedKey = String(pIdx >= 0 ? pIdx : 0);
        } else {
          state.selectedKey = "meta";
        }
        openEditor();
      });
    }

    els.closeBtn.addEventListener("click", closeEditor);
    els.backdrop.addEventListener("click", closeEditor);
    els.targetSelect.addEventListener("change", () => {
      state.selectedKey = els.targetSelect.value;
      renderForm();
    });
    els.addBtn.addEventListener("click", addProject);
    els.delBtn.addEventListener("click", deleteSelectedProject);
    els.resetBtn.addEventListener("click", resetToFileData);
    els.exportBtn.addEventListener("click", downloadJsFile);
    els.saveBtn.addEventListener("click", saveChanges);
    els.pushBtn.addEventListener("click", pushToGitHub);

    checkLocalServer();
  }

  async function checkLocalServer() {
    if (window.location.protocol === "file:") {
      setStaticMode();
      return;
    }
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json && json.ok) {
          state.localApi = true;
          els.modeNote.textContent = "Local Dev Mode — Saves directly to js/timeline-data.js & can push to GitHub.";
          els.pushBtn.hidden = false;
          return;
        }
      }
    } catch (e) {
      // Running on static host (e.g. GitHub Pages)
    }
    setStaticMode();
  }

  function setStaticMode() {
    state.localApi = false;
    els.modeNote.textContent = "Static Browser Mode — Saves locally in browser. Use Download JS to update GitHub.";
    els.pushBtn.hidden = true;
  }

  function openEditor() {
    populateSelect();
    renderForm();
    els.modal.hidden = false;
    els.drawer.focus();
  }

  function closeEditor() {
    els.modal.hidden = true;
  }

  function setStatus(msg, isError) {
    els.status.textContent = msg;
    els.status.classList.toggle("is-error", Boolean(isError));
  }

  function populateSelect() {
    els.targetSelect.innerHTML = "";
    const metaOpt = document.createElement("option");
    metaOpt.value = "meta";
    metaOpt.textContent = "Site Header & Title";
    els.targetSelect.appendChild(metaOpt);

    state.data.milestones.forEach((m, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = `${String(idx + 1).padStart(2, "0")} — ${m.title}`;
      els.targetSelect.appendChild(opt);
    });

    els.targetSelect.value = state.selectedKey;
    els.delBtn.disabled = state.selectedKey === "meta" || state.data.milestones.length <= 1;
  }

  function notifyLiveUpdate() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    } catch (e) {}
    if (typeof onDataChange === "function") {
      onDataChange(state.data);
    }
  }

  function createField(labelText, inputEl) {
    const wrap = document.createElement("div");
    wrap.className = "editor-field";
    const lbl = document.createElement("label");
    lbl.textContent = labelText;
    wrap.appendChild(lbl);
    wrap.appendChild(inputEl);
    return wrap;
  }

  function renderForm() {
    els.formBody.innerHTML = "";
    els.delBtn.disabled = state.selectedKey === "meta" || state.data.milestones.length <= 1;

    if (state.selectedKey === "meta") {
      const meta = state.data.meta || {};
      const yearIn = document.createElement("input");
      yearIn.value = meta.year || "2026.";
      yearIn.addEventListener("input", () => { meta.year = yearIn.value; notifyLiveUpdate(); });

      const headIn = document.createElement("input");
      headIn.value = meta.subtitle || "Our Year in Projects & Achievements";
      headIn.addEventListener("input", () => { meta.subtitle = headIn.value; notifyLiveUpdate(); });

      const periodIn = document.createElement("input");
      periodIn.value = meta.period || "";
      periodIn.addEventListener("input", () => { meta.period = periodIn.value; notifyLiveUpdate(); });

      els.formBody.appendChild(createField("Title (Year)", yearIn));
      els.formBody.appendChild(createField("Subtitle", headIn));
      els.formBody.appendChild(createField("Period", periodIn));
      return;
    }

    const idx = parseInt(state.selectedKey, 10);
    const item = state.data.milestones[idx];
    if (!item) return;

    const row1 = document.createElement("div");
    row1.className = "editor-grid-2";

    const monthSel = document.createElement("select");
    MONTH_OPTIONS.forEach((m) => {
      const o = document.createElement("option");
      o.value = m;
      o.textContent = m;
      monthSel.appendChild(o);
    });
    monthSel.value = item.month || "January";
    monthSel.addEventListener("change", () => { item.month = monthSel.value; notifyLiveUpdate(); });

    const dateIn = document.createElement("input");
    dateIn.value = item.date || "";
    dateIn.addEventListener("input", () => { item.date = dateIn.value; notifyLiveUpdate(); });

    row1.appendChild(createField("Month", monthSel));
    row1.appendChild(createField("Display Date", dateIn));
    els.formBody.appendChild(row1);

    const titleIn = document.createElement("input");
    titleIn.value = item.title || "";
    titleIn.addEventListener("input", () => {
      item.title = titleIn.value;
      const opt = els.targetSelect.querySelector(`option[value="${idx}"]`);
      if (opt) opt.textContent = `${String(idx + 1).padStart(2, "0")} — ${item.title}`;
      notifyLiveUpdate();
    });
    els.formBody.appendChild(createField("Project Title", titleIn));

    const row2 = document.createElement("div");
    row2.className = "editor-grid-2";

    const iconSel = document.createElement("select");
    ICON_OPTIONS.forEach((ic) => {
      const o = document.createElement("option");
      o.value = ic;
      o.textContent = ic;
      iconSel.appendChild(o);
    });
    iconSel.value = item.icon || "compass";
    iconSel.addEventListener("change", () => { item.icon = iconSel.value; notifyLiveUpdate(); });

    const colorIn = document.createElement("input");
    colorIn.type = "color";
    colorIn.value = item.color || "#2F80ED";
    colorIn.addEventListener("input", () => { item.color = colorIn.value; notifyLiveUpdate(); });

    row2.appendChild(createField("Icon (if no logo)", iconSel));
    row2.appendChild(createField("Accent Color", colorIn));
    els.formBody.appendChild(row2);

    // Logo / Image Upload (replaces icon and auto-centers in cap)
    const logoRow = document.createElement("div");
    logoRow.className = "editor-grid-2";

    const logoFileIn = document.createElement("input");
    logoFileIn.type = "file";
    logoFileIn.accept = "image/*";
    logoFileIn.addEventListener("change", async () => {
      const file = logoFileIn.files && logoFileIn.files[0];
      if (!file) return;
      setStatus("Processing logo...", false);
      try {
        const resizedDataUrl = await resizeLogoImage(file, 160);
        if (state.localApi) {
          const safeFile = `${item.id || "logo"}-${Date.now()}.png`;
          const res = await fetch("/api/upload-logo", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ filename: safeFile, dataUrl: resizedDataUrl })
          });
          const json = await res.json();
          if (res.ok && json.ok) {
            item.logo = json.path;
            setStatus("Logo uploaded & centered!", false);
            notifyLiveUpdate();
            return;
          }
        }
        item.logo = resizedDataUrl;
        setStatus("Logo updated in browser!", false);
        notifyLiveUpdate();
      } catch (err) {
        setStatus("Could not load image.", true);
      }
    });

    const clearLogoBtn = document.createElement("button");
    clearLogoBtn.type = "button";
    clearLogoBtn.className = "editor-btn editor-btn--ghost";
    clearLogoBtn.textContent = item.logo ? "Remove Uploaded Logo" : "Using Default Icon";
    clearLogoBtn.disabled = !item.logo;
    clearLogoBtn.addEventListener("click", () => {
      delete item.logo;
      clearLogoBtn.textContent = "Using Default Icon";
      clearLogoBtn.disabled = true;
      notifyLiveUpdate();
      setStatus("Reverted to default icon.", false);
    });

    logoRow.appendChild(createField("Upload Logo / Image", logoFileIn));
    logoRow.appendChild(createField("Logo Status", clearLogoBtn));
    els.formBody.appendChild(logoRow);

    const descIn = document.createElement("textarea");
    descIn.value = item.description || "";
    descIn.addEventListener("input", () => { item.description = descIn.value; notifyLiveUpdate(); });
    els.formBody.appendChild(createField("Short Description", descIn));

    const detailsIn = document.createElement("textarea");
    detailsIn.value = item.details || "";
    detailsIn.addEventListener("input", () => { item.details = detailsIn.value; notifyLiveUpdate(); });
    els.formBody.appendChild(createField("Full Project Details (Center Hub)", detailsIn));

    // Primary Official Live Web Link
    if (!Array.isArray(item.links)) item.links = [];
    const primaryLink = item.links[0] || { label: "", url: "" };
    const linkRow = document.createElement("div");
    linkRow.className = "editor-grid-2";

    const linkLabelIn = document.createElement("input");
    linkLabelIn.placeholder = "e.g. Live Dashboard";
    linkLabelIn.value = primaryLink.label || "";

    const linkUrlIn = document.createElement("input");
    linkUrlIn.placeholder = "https://...";
    linkUrlIn.value = primaryLink.url || "";

    const syncLink = () => {
      if (linkUrlIn.value.trim()) {
        item.links = [{ label: linkLabelIn.value.trim() || "Open Live Portal", url: linkUrlIn.value.trim() }];
      } else {
        item.links = [];
      }
      notifyLiveUpdate();
    };
    linkLabelIn.addEventListener("input", syncLink);
    linkUrlIn.addEventListener("input", syncLink);

    linkRow.appendChild(createField("Official Web Link Label", linkLabelIn));
    linkRow.appendChild(createField("Official Web URL", linkUrlIn));
    els.formBody.appendChild(linkRow);

    // 8 Breakdown Sub-Nodes
    const subHead = document.createElement("h3");
    subHead.className = "editor-section-heading";
    subHead.textContent = "Project 8-Node Breakdown (Shown When Clicked)";
    els.formBody.appendChild(subHead);

    if (!Array.isArray(item.breakdown)) item.breakdown = [];
    while (item.breakdown.length < 8) {
      item.breakdown.push({ label: `PART ${item.breakdown.length + 1}`, title: "", description: "", icon: item.icon || "compass" });
    }

    item.breakdown.slice(0, 8).forEach((sub, sIdx) => {
      const box = document.createElement("div");
      box.className = "editor-subnode";

      const head = document.createElement("div");
      head.className = "editor-subnode-head";
      head.textContent = `Node ${String(sIdx + 1).padStart(2, "0")}`;
      box.appendChild(head);

      const g = document.createElement("div");
      g.className = "editor-grid-2";

      const lblIn = document.createElement("input");
      lblIn.value = sub.label || "";
      lblIn.addEventListener("input", () => { sub.label = lblIn.value; notifyLiveUpdate(); });

      const subTitleIn = document.createElement("input");
      subTitleIn.value = sub.title || "";
      subTitleIn.addEventListener("input", () => { sub.title = subTitleIn.value; notifyLiveUpdate(); });

      g.appendChild(createField("Tag", lblIn));
      g.appendChild(createField("Title", subTitleIn));
      box.appendChild(g);

      const subDescIn = document.createElement("input");
      subDescIn.value = sub.description || "";
      subDescIn.addEventListener("input", () => { sub.description = subDescIn.value; notifyLiveUpdate(); });
      box.appendChild(createField("Description", subDescIn));

      const subUrlIn = document.createElement("input");
      subUrlIn.placeholder = "Optional official URL (https://...)";
      subUrlIn.value = sub.url || "";
      subUrlIn.addEventListener("input", () => {
        if (subUrlIn.value.trim()) sub.url = subUrlIn.value.trim();
        else delete sub.url;
        notifyLiveUpdate();
      });
      box.appendChild(createField("Node Link (Optional)", subUrlIn));

      const subLogoRow = document.createElement("div");
      subLogoRow.className = "editor-grid-2";

      const subFileIn = document.createElement("input");
      subFileIn.type = "file";
      subFileIn.accept = "image/*";
      subFileIn.addEventListener("change", async () => {
        const file = subFileIn.files && subFileIn.files[0];
        if (!file) return;
        await applyLogoToTarget(sub, `${item.id}-sub-${sIdx}`, file);
        subClearBtn.textContent = "Remove Logo";
        subClearBtn.disabled = false;
      });

      const subClearBtn = document.createElement("button");
      subClearBtn.type = "button";
      subClearBtn.className = "editor-btn editor-btn--ghost";
      subClearBtn.textContent = sub.logo ? "Remove Logo" : "Using Icon";
      subClearBtn.disabled = !sub.logo;
      subClearBtn.addEventListener("click", () => {
        delete sub.logo;
        subClearBtn.textContent = "Using Icon";
        subClearBtn.disabled = true;
        notifyLiveUpdate();
      });

      subLogoRow.appendChild(createField("Node Logo / Image", subFileIn));
      subLogoRow.appendChild(createField("Logo Status", subClearBtn));
      box.appendChild(subLogoRow);

      box.dataset.subIndex = String(sIdx);
      els.formBody.appendChild(box);
    });
  }

  function resizeLogoImage(file, maxSize) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/png"));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function addProject() {
    const newId = `project-${Date.now()}`;
    state.data.milestones.push({
      id: newId,
      month: "December",
      date: "December 2026",
      title: "New 2026 Project",
      description: "Short project summary.",
      icon: "compass",
      color: "#2F80ED",
      details: "Detailed overview of this 2026 project.",
      links: [],
      highlights: [],
      breakdown: []
    });
    state.selectedKey = String(state.data.milestones.length - 1);
    populateSelect();
    renderForm();
    notifyLiveUpdate();
    setStatus("Added new project.", false);
  }

  function deleteSelectedProject() {
    if (state.selectedKey === "meta" || state.data.milestones.length <= 1) return;
    const idx = parseInt(state.selectedKey, 10);
    state.data.milestones.splice(idx, 1);
    state.selectedKey = String(Math.max(0, idx - 1));
    populateSelect();
    renderForm();
    notifyLiveUpdate();
    setStatus("Project removed.", false);
  }

  function buildJsContent() {
    return (
      "/**\n" +
      " * ============================================================================\n" +
      " * 2026 — THE JOURNEY | Central Editable Data\n" +
      " * ============================================================================\n" +
      " */\n\n" +
      "window.TIMELINE_DATA = " +
      JSON.stringify(state.data, null, 2) +
      ";\n"
    );
  }

  function downloadJsFile() {
    const blob = new Blob([buildJsContent()], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "timeline-data.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setStatus("Downloaded timeline-data.js.", false);
  }

  async function saveChanges() {
    notifyLiveUpdate();
    if (state.localApi) {
      els.saveBtn.disabled = true;
      setStatus("Saving to js/timeline-data.js...", false);
      try {
        const res = await fetch("/api/save-data", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data: state.data })
        });
        const json = await res.json();
        if (res.ok && json.ok) {
          setStatus("Saved directly to js/timeline-data.js!", false);
        } else {
          setStatus(json.error || "Save failed.", true);
        }
      } catch (err) {
        setStatus("Local server unreachable; saved in browser.", true);
      } finally {
        els.saveBtn.disabled = false;
      }
    } else {
      setStatus("Saved in browser. Click Download JS to export timeline-data.js.", false);
    }
  }

  async function pushToGitHub() {
    if (!state.localApi) return;
    await saveChanges();
    els.pushBtn.disabled = true;
    setStatus("Committing & pushing to GitHub...", false);
    try {
      const res = await fetch("/api/push", { method: "POST" });
      const json = await res.json();
      if (res.ok && json.ok) {
        setStatus("Pushed to GitHub (origin/main)!", false);
      } else {
        setStatus(json.error || "Git push failed.", true);
      }
    } catch (err) {
      setStatus("Git push failed: " + err.message, true);
    } finally {
      els.pushBtn.disabled = false;
    }
  }

  function resetToFileData() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    state.data = JSON.parse(JSON.stringify(window.TIMELINE_DATA));
    state.selectedKey = "0";
    populateSelect();
    renderForm();
    if (typeof onDataChange === "function") onDataChange(state.data);
    setStatus("Reset to saved js/timeline-data.js.", false);
  }

  async function applyLogoToTarget(targetObj, prefix, file) {
    setStatus("Processing logo...", false);
    try {
      const resizedDataUrl = await resizeLogoImage(file, 160);
      if (state.localApi) {
        const safeFile = `${prefix}-${Date.now()}.png`;
        const res = await fetch("/api/upload-logo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ filename: safeFile, dataUrl: resizedDataUrl })
        });
        const json = await res.json();
        if (res.ok && json.ok) {
          targetObj.logo = json.path;
          setStatus("Logo uploaded & centered!", false);
          notifyLiveUpdate();
          return;
        }
      }
      targetObj.logo = resizedDataUrl;
      setStatus("Logo updated in browser!", false);
      notifyLiveUpdate();
    } catch (err) {
      setStatus("Could not load image.", true);
    }
  }

  function resolveTarget(item, index) {
    const viewState = window.JourneyInteractions && window.JourneyInteractions.getState
      ? window.JourneyInteractions.getState()
      : { mode: "year", activeProject: null };

    if (viewState.mode === "project" && viewState.activeProject) {
      const pIdx = state.data.milestones.findIndex((m) => m.id === viewState.activeProject.id);
      const proj = state.data.milestones[pIdx >= 0 ? pIdx : 0];
      if (!Array.isArray(proj.breakdown)) proj.breakdown = [];
      return { projectIndex: pIdx >= 0 ? pIdx : 0, subIndex: index, targetObj: proj.breakdown[index] || proj };
    }

    const pIdx = state.data.milestones.findIndex((m) => m.id === item.id);
    const resolvedIdx = pIdx >= 0 ? pIdx : index;
    return { projectIndex: resolvedIdx, subIndex: null, targetObj: state.data.milestones[resolvedIdx] };
  }

  function openForElement(item, index) {
    const resolved = resolveTarget(item, index);
    state.selectedKey = String(resolved.projectIndex);
    openEditor();
    if (resolved.subIndex !== null) {
      const subBox = els.formBody.querySelector(`.editor-subnode[data-sub-index="${resolved.subIndex}"]`);
      if (subBox) subBox.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function quickUploadForElement(item, index) {
    const resolved = resolveTarget(item, index);
    const picker = document.createElement("input");
    picker.type = "file";
    picker.accept = "image/*";
    picker.addEventListener("change", async () => {
      const file = picker.files && picker.files[0];
      if (!file || !resolved.targetObj) return;
      const prefix = resolved.subIndex !== null
        ? `${state.data.milestones[resolved.projectIndex].id}-sub-${resolved.subIndex}`
        : state.data.milestones[resolved.projectIndex].id;
      await applyLogoToTarget(resolved.targetObj, prefix, file);
    });
    picker.click();
  }

  return {
    loadInitialData,
    init,
    openForElement,
    quickUploadForElement
  };
})();
