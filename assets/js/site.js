/* Progressive enhancements: the Markdown site works even without JavaScript or the diagram CDN. */
(function () {
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const systemDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;
  let preference = null;
  try { preference = localStorage.getItem("jyp-portfolio-theme"); } catch (_) { /* storage may be disabled */ }
  if (preference === "light" || preference === "dark") root.dataset.theme = preference;
  const activeTheme = () => root.dataset.theme || (systemDark() ? "dark" : "light");
  function updateLabel() {
    if (!toggle) return;
    toggle.textContent = activeTheme() === "dark" ? "☀ Light" : "◐ Dark";
    toggle.setAttribute("aria-label", activeTheme() === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환");
  }
  if (toggle) {
    toggle.hidden = false;
    updateLabel();
    toggle.addEventListener("click", () => {
      root.dataset.theme = activeTheme() === "dark" ? "light" : "dark";
      try { localStorage.setItem("jyp-portfolio-theme", root.dataset.theme); } catch (_) {}
      updateLabel();
      renderDiagrams();
    });
  }

  // Use the browser print dialog for PDF output; no external PDF service is needed.
  const printButton = document.getElementById("print-resume");
  if (printButton) {
    printButton.hidden = false;
    printButton.addEventListener("click", async () => {
      // Let requested web fonts settle before opening the print dialog.
      // A short timeout preserves printing even on a slow or blocked CDN.
      if (document.fonts) {
        await Promise.race([document.fonts.ready, new Promise(resolve => window.setTimeout(resolve, 1500))]);
      }
      window.print();
    });
  }

  // Track the visible resume section and collapse the mobile table of contents after navigation.
  const toc = document.getElementById("resume-toc");
  if (toc) {
    const aside = toc.closest(".resume-toc");
    const desktop = window.matchMedia("(min-width: 1280px)");
    const links = Array.from(toc.querySelectorAll(".section-nav a"));
    const sections = links.map(link => document.body.classList.contains("home") ? document.getElementById(link.hash.slice(1)) : null);
    function syncTocLayout() {
      toc.open = desktop.matches;
    }
    syncTocLayout();
    aside.classList.add("toc-ready");
    desktop.addEventListener("change", syncTocLayout);
    toc.querySelector("summary").addEventListener("click", event => {
      if (desktop.matches) event.preventDefault();
    });
    // On smaller screens, dismiss the menu after using an action or pressing Escape.
    toc.querySelectorAll(".widget-tools button").forEach(button => button.addEventListener("click", () => {
      if (!desktop.matches) toc.open = false;
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !desktop.matches && toc.open) {
        toc.open = false;
        toc.querySelector("summary").focus();
      }
    });
    toc.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      if (!desktop.matches) toc.open = false;
    }));
    let pending = false;
    function markCurrent() {
      pending = false;
      let active = -1;
      const threshold = Math.min(160, window.innerHeight * 0.25);
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= threshold) active = index;
      });
      if (sections.some(Boolean) && window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) active = sections.length - 1;
      links.forEach((link, index) => {
        if (index === active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
    function requestUpdate() {
      if (!pending) { pending = true; window.requestAnimationFrame(markCurrent); }
    }
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("hashchange", requestUpdate);
    markCurrent();
  }

  // Keep the original Mermaid text available even if rendering fails.
  const diagrams = Array.from(document.querySelectorAll("pre code.language-mermaid, .language-mermaid pre code"), (code, index) => {
    const pre = code.closest("pre");
    const source = code.textContent;
    const box = document.createElement("div");
    box.className = "diagram";
    const view = document.createElement("div");
    box.append(view);
    const detail = document.createElement("details");
    detail.className = "diagram-source";
    const label = document.createElement("summary");
    label.textContent = "Mermaid 원본";
    detail.append(label);
    pre.before(box);
    detail.append(pre);
    box.append(detail);
    detail.open = true;
    return { source, view, detail, index };
  });
  let renderSequence = 0;
  let modulePromise;
  async function renderDiagrams() {
    if (!diagrams.length) return;
    const sequence = ++renderSequence;
    try {
      modulePromise ||= import("https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs");
      const { default: mermaid } = await modulePromise;
      if (sequence !== renderSequence) return;
      mermaid.initialize({ startOnLoad:false, securityLevel:"strict", theme:activeTheme() === "dark" ? "dark" : "default", fontFamily:getComputedStyle(root).getPropertyValue("--font-sans").trim() });
      for (const item of diagrams) {
        if (sequence !== renderSequence) return;
        try {
          const result = await mermaid.render("diagram-" + sequence + "-" + item.index, item.source);
          if (sequence !== renderSequence) return;
          item.view.innerHTML = result.svg;
          item.detail.open = false;
        } catch (_) { item.detail.open = true; }
      }
    } catch (_) { /* the expandable source is the fallback */ }
  }
  renderDiagrams();
})();
