/* Optional local filtering and article navigation; no data leaves the browser. */
(function () {
  "use strict";
  const controls = document.getElementById("notes-controls");
  if (controls) {
    const query = document.getElementById("note-query");
    const cards = Array.from(document.querySelectorAll("#notes-grid .note-card"));
    const filters = Array.from(controls.querySelectorAll("[data-category]"));
    const status = document.getElementById("notes-results");
    const empty = document.getElementById("notes-empty");
    let category = "all";
    // Normalize Unicode and case, and require every search term to match.
    const normalize = value => value.normalize("NFKC").toLocaleLowerCase().trim();
    const indexed = cards.map(card => ({card, text:normalize(card.dataset.search)}));
    function update() {
      const terms = normalize(query.value).split(/\s+/).filter(Boolean);
      let count = 0;
      indexed.forEach(({card,text}) => {
        const visible = (category === "all" || card.dataset.category === category) && terms.every(term => text.includes(term));
        card.hidden = !visible;
        if (visible) count++;
      });
      filters.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.category === category)));
      status.textContent = count + " / " + cards.length + " records";
      empty.hidden = count !== 0;
    }
    filters.forEach(button => button.addEventListener("click", () => { category = button.dataset.category; update(); }));
    query.addEventListener("input", update);
    document.getElementById("notes-clear").addEventListener("click", () => { category = "all"; query.value = ""; update(); query.focus(); });
    controls.hidden = false;
    update();
  }
  const toc = document.getElementById("article-toc");
  if (toc) {
    // The Markdown-generated heading IDs remain the canonical anchor targets.
    const headings = Array.from(document.querySelectorAll(".note-document h2[id]"));
    const links = headings.map(heading => {
      const link = document.createElement("a");
      link.href = "#" + encodeURIComponent(heading.id);
      link.textContent = heading.textContent;
      link.addEventListener("click", () => {
        const panel = document.getElementById("resume-toc");
        if (panel && !window.matchMedia("(min-width: 1280px)").matches) panel.open = false;
      });
      toc.append(link);
      return link;
    });
    let pending = false;
    function markCurrent() {
      pending = false;
      let active = -1;
      headings.forEach((heading,index) => { if (heading.getBoundingClientRect().top <= 140) active = index; });
      links.forEach((link,index) => { if (index === active) link.setAttribute("aria-current","location"); else link.removeAttribute("aria-current"); });
    }
    function schedule() { if (!pending) { pending = true; window.requestAnimationFrame(markCurrent); } }
    window.addEventListener("scroll", schedule, {passive:true});
    window.addEventListener("resize", schedule);
    markCurrent();
  }
})();
