/* ==========================================================================
   Linear Control Systems — Unit 1.0 Renderer & Interactive Controller
   Renders 32 Bilingual Colorful Modules, Mobile Jump Strip, Print Engine,
   Progress Tracker, and Live Feedback Simulator.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_LANG_KEY = "lcs_u1_lang_v2";
  const STORAGE_DONE_KEY = "lcs_u1_done_v2";

  const body = document.body;
  const modulesRoot = document.getElementById("modulesRoot");
  const tocList = document.getElementById("tocList");
  const mobileJump = document.getElementById("mobileJump");
  const progressPill = document.getElementById("progressPill");
  const previewBtn = document.getElementById("previewBtn");
  const printBtn = document.getElementById("printBtn");
  const langButtons = document.querySelectorAll("[data-lang-btn]");

  const ALL_MODULES = [
    ...(window.LCS_MODULES_PART1 || []),
    ...(window.LCS_MODULES_PART2 || [])
  ];
  const DIAGRAMS = window.LCS_DIAGRAMS || {};

  /* -------------------- Offline LaTeX-to-HTML Converter -------------------- */
  function convertLatexExpr(expr) {
    let out = expr
      .replace(/\\text\{([^{}]+)\}/g, '<span style="font-style:normal">$1</span>')
      .replace(/\\%/g, "%")
      .replace(/_\{([^{}]+)\}/g, "<sub>$1</sub>")
      .replace(/\^\{([^{}]+)\}/g, "<sup>$1</sup>")
      .replace(/_([A-Za-z0-9])/g, "<sub>$1</sub>")
      .replace(/\^([A-Za-z0-9])/g, "<sup>$1</sup>")
      .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '<span class="frac"><span class="num">$1</span><span class="den">$2</span></span>')
      .replace(/\\tau/g, "&tau;")
      .replace(/\\Delta/g, "&Delta;")
      .replace(/\\omega/g, "&omega;")
      .replace(/\\approx/g, "&approx;")
      .replace(/\\Rightarrow/g, "&rArr;")
      .replace(/\\times/g, "&times;")
      .replace(/\\infty/g, "&infin;")
      .replace(/\\gg/g, "&gg;")
      .replace(/\\neq/g, "&ne;")
      .replace(/\\cdot/g, "&middot;")
      .replace(/\\bullet/g, "&bull;")
      .replace(/\\circ/g, "&deg;")
      .replace(/\\div/g, "&divide;")
      .replace(/\\oplus/g, "&oplus;")
      .replace(/\\to/g, "&rarr;");
    return `<span class="math-inline">${out}</span>`;
  }

  function formatMathHtml(html) {
    if (!html) return "";
    // Convert any $$...$$ or $...$ LaTeX expressions into clean stacked HTML
    return html
      .replace(/\$\$([^$]+)\$\$/g, (_, inner) => `<div class="math-big">${convertLatexExpr(inner)}</div>`)
      .replace(/\$([^$]+)\$/g, (_, inner) => convertLatexExpr(inner));
  }

  /* -------------------- 1. Render 32 Modules & Navigation -------------------- */
  function buildDocument() {
    if (!modulesRoot) return;

    const moduleHtml = [];
    const tocHtml = [];
    const mobileOpts = ['<option value="">Jump to Topic (1–32)...</option>'];

    ALL_MODULES.forEach((mod) => {
      const svgMarkup =
        mod.diagram && DIAGRAMS[mod.diagram.key] ? DIAGRAMS[mod.diagram.key] : "";

      const diagramSection = mod.diagram && svgMarkup
        ? `
          <div class="diagram-box">
            <div class="diagram-head">
              <span class="diagram-label">${mod.diagram.label}</span>
              <span class="diagram-sub">${mod.diagram.sub}</span>
            </div>
            <div class="diagram-svg-wrap">${svgMarkup}</div>
            <div class="diagram-caption">
              <span class="lang-en">${mod.diagram.captionEn}</span>
              <span class="lang-hi">${mod.diagram.captionHi}</span>
            </div>
          </div>`
        : "";

      moduleHtml.push(`
        <article class="module-card" id="${mod.id}" data-accent="${mod.accent || "maroon"}">
          <div class="module-head">
            <div>
              <div class="module-badges">
                <span class="page-badge">Topic ${mod.page} / 32</span>
                <span class="cat-badge">
                  <span class="lang-en">${mod.cat.en}</span>
                  <span class="lang-hi">${mod.cat.hi}</span>
                </span>
              </div>
              <h2>
                <span class="lang-en">${mod.title.en}</span>
                <span class="lang-hi">${mod.title.hi}</span>
              </h2>
            </div>
            <button class="done-toggle no-print" data-mod="${mod.id}" type="button">
              <span class="toggle-icon">○</span>
              <span class="lang-en">Done</span>
              <span class="lang-hi">Done</span>
            </button>
          </div>

          ${diagramSection}

          <div class="lang-en">${formatMathHtml(mod.bodyEn)}</div>
          <div class="lang-hi">${formatMathHtml(mod.bodyHi)}</div>

          <div class="module-footer-bar">
            <span>Kanak's Notes • Unit 1.0: Basics of Control Systems</span>
            <span>Topic ${mod.page} of 32</span>
          </div>
        </article>
      `);

      tocHtml.push(`
        <li>
          <a class="toc-link" href="#${mod.id}" data-toc="${mod.id}">
            <span>
              <span class="lang-en">${mod.title.en}</span>
              <span class="lang-hi">${mod.title.hi}</span>
            </span>
            <span class="toc-pg" id="toc-pg-${mod.id}">#${mod.page}</span>
          </a>
        </li>
      `);

      mobileOpts.push(
        `<option value="${mod.id}">Topic ${mod.page}: ${mod.title.en}</option>`
      );
    });

    modulesRoot.innerHTML = moduleHtml.join("");
    if (tocList) tocList.innerHTML = tocHtml.join("");
    if (mobileJump) mobileJump.innerHTML = mobileOpts.join("");
  }

  /* -------------------- 2. Language Switcher -------------------- */
  function setLanguage(lang) {
    const valid = lang === "hi" ? "hi" : "en";
    body.setAttribute("data-lang", valid);
    document.documentElement.lang = valid === "hi" ? "hi-Latn" : "en";

    langButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.langBtn === valid);
    });

    if (mobileJump) {
      Array.from(mobileJump.options).forEach((opt, idx) => {
        if (idx === 0) {
          opt.textContent =
            valid === "hi"
              ? "Seedha kisi Topic par jayein (1–32)..."
              : "Jump to Topic (1–32)...";
        } else {
          const mod = ALL_MODULES[idx - 1];
          if (mod) {
            opt.textContent = `#${mod.page}: ${valid === "hi" ? mod.title.hi : mod.title.en}`;
          }
        }
      });
    }

    try {
      localStorage.setItem(STORAGE_LANG_KEY, valid);
    } catch (_) {}

    updateProgressUI(loadDoneSet());
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.langBtn));
  });

  /* -------------------- 3. Mobile Jump & Print / Preview -------------------- */
  if (mobileJump) {
    mobileJump.addEventListener("change", (e) => {
      const targetId = e.target.value;
      if (!targetId) return;
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  if (previewBtn) {
    previewBtn.addEventListener("click", () => {
      const on = body.classList.toggle("notes-preview-mode");
      previewBtn.classList.toggle("active", on);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* -------------------- 4. Done Tracker -------------------- */
  function loadDoneSet() {
    try {
      const raw = localStorage.getItem(STORAGE_DONE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveDoneSet(set) {
    try {
      localStorage.setItem(STORAGE_DONE_KEY, JSON.stringify([...set]));
    } catch (_) {}
  }

  function updateProgressUI(doneSet) {
    const doneButtons = document.querySelectorAll(".done-toggle[data-mod]");
    let count = 0;

    doneButtons.forEach((btn) => {
      const id = btn.dataset.mod;
      const isDone = doneSet.has(id);
      if (isDone) count += 1;

      btn.classList.toggle("completed", isDone);
      const icon = btn.querySelector(".toggle-icon");
      if (icon) icon.textContent = isDone ? "✓" : "○";

      const tocLink = document.querySelector(`.toc-link[data-toc="${id}"]`);
      const tocPg = document.getElementById(`toc-pg-${id}`);
      if (tocLink) tocLink.classList.toggle("done", isDone);
      if (tocPg) {
        const modNum = id.replace("m", "");
        tocPg.textContent = isDone ? "✓" : `#${modNum}`;
      }
    });

    if (progressPill) {
      progressPill.textContent = `${count} / ${ALL_MODULES.length}`;
    }
  }

  function bindDoneButtons() {
    document.querySelectorAll(".done-toggle[data-mod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const set = loadDoneSet();
        const id = btn.dataset.mod;
        if (set.has(id)) set.delete(id);
        else set.add(id);
        saveDoneSet(set);
        updateProgressUI(set);
      });
    });
  }

  /* -------------------- 5. Live Feedback Simulator (Module 31) -------------------- */
  function bindSimulator() {
    const sliderG = document.getElementById("sliderG");
    const sliderH = document.getElementById("sliderH");
    const sliderDrop = document.getElementById("sliderDrop");
    if (!sliderG || !sliderH || !sliderDrop) return;

    const valG = document.getElementById("valG");
    const valH = document.getElementById("valH");
    const valDrop = document.getElementById("valDrop");
    const resFactor = document.getElementById("resFactor");
    const resGain = document.getElementById("resGain");
    const resSens = document.getElementById("resSens");
    const resOutDrop = document.getElementById("resOutDrop");
    const olDropTxt = document.getElementById("olDropTxt");

    function update() {
      const G = parseFloat(sliderG.value);
      const H = parseFloat(sliderH.value);
      const drop = parseFloat(sliderDrop.value);
      const factor = 1 + G * H;
      const T = G / factor;
      const S = 1 / factor;
      const clDrop = S * drop;

      valG.textContent = G.toFixed(0);
      valH.textContent = H.toFixed(2);
      valDrop.textContent = `${drop.toFixed(0)}%`;
      resFactor.textContent = factor.toFixed(2);
      resGain.textContent = T.toFixed(2);
      resSens.textContent = S.toFixed(3);
      resOutDrop.textContent = `${clDrop.toFixed(2)}%`;
      if (olDropTxt) olDropTxt.textContent = drop.toFixed(0);
    }

    [sliderG, sliderH, sliderDrop].forEach((el) => el.addEventListener("input", update));
    update();
  }

  /* -------------------- Initialize Everything -------------------- */
  buildDocument();
  bindDoneButtons();
  bindSimulator();

  let savedLang = "en";
  try {
    const stored = localStorage.getItem(STORAGE_LANG_KEY);
    if (stored === "hi" || stored === "en") savedLang = stored;
  } catch (_) {}
  setLanguage(savedLang);
})();
