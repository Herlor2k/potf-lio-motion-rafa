/* Página inicial: destaques, grade de trabalhos, filtros, IA, clientes. */
(function () {
  "use strict";
  const A = window.App;
  let filter = "all";

  function langBadges(p) {
    return (p.langs || []).map((l) => '<span class="tag tag-lang">' + l.toUpperCase() + "</span>").join("");
  }
  function media(p, size) {
    const cover = p.cover || A.thumb(p.video, size);
    let h = cover
      ? '<img alt="" loading="lazy" decoding="async" src="' + A.esc(cover) + '" onerror="__imgFallback(this)">'
      : '<div class="thumb-fallback"></div>';
    if (p.preview) h += '<video data-preview muted loop playsinline preload="none" src="' + A.esc(p.preview) + '"></video>';
    return h;
  }

  function renderFeatured() {
    const box = document.getElementById("featured-list");
    if (!box) return;
    const list = PROJECTS.filter((p) => p.featured);
    box.innerHTML = list.map((p, i) => {
      const n = String(i + 1).padStart(2, "0");
      const stats = (p.case && p.case.stats || []).slice(0, 2)
        .map((s) => '<div class="fstat"><b>' + A.esc(s.value) + "</b><span>" + A.esc(A.L(s.label)) + "</span></div>").join("");
      return (
        '<a class="feature reveal" href="' + A.projectUrl(p) + '">' +
          '<div class="feature-media" data-tilt="6"><div class="feature-img" data-speed="0.08" data-limit="40">' + media(p) + '</div><span class="glare"></span>' +
            '<span class="play-badge" aria-hidden="true"><i></i><span>' + A.esc(A.tr("featured.open")) + '</span></span></div>' +
          '<div class="feature-body">' +
            '<span class="feature-n">' + n + "</span>" +
            '<div class="tags"><span class="tag">' + A.esc(A.tr("cat." + p.category)) + "</span>" + (p.year ? '<span class="tag">' + A.esc(p.year) + "</span>" : "") + langBadges(p) + "</div>" +
            '<h3 class="feature-title">' + A.esc(A.L(p.title)) + "</h3>" +
            '<p class="feature-sum">' + A.esc(A.L(p.summary)) + "</p>" +
            (stats ? '<div class="fstats">' + stats + "</div>" : "") +
            '<span class="link-arrow">' + A.esc(A.tr("featured.open")) + ' <i aria-hidden="true">→</i></span>' +
          "</div>" +
        "</a>"
      );
    }).join("");
  }

  function cardHTML(p) {
    const vertical = (p.video && p.video.aspect) === "9/16";
    const isCase = p.featured || (p.case && (p.case.steps || p.case.challenge || (p.case.process && p.case.process.length)));
    return (
      '<a class="card reveal' + (vertical ? " is-vertical" : "") + '" href="' + A.projectUrl(p) + '" data-tilt="9" data-cat="' + p.category + '">' +
        '<div class="card-media">' + media(p, "small") + '<span class="glare"></span>' +
          (isCase ? '<span class="card-badge">' + A.esc(A.tr("card.case")) + "</span>" : "") +
          '<span class="play-badge" aria-hidden="true"><i></i></span>' +
        "</div>" +
        '<div class="card-info">' +
          '<h3 class="card-title">' + A.esc(A.L(p.title)) + "</h3>" +
          '<p class="card-meta"><span>' + A.esc(A.tr("cat." + p.category)) + "</span>" + (p.year ? "<span>" + A.esc(p.year) + "</span>" : "") + langBadges(p) + "</p>" +
        "</div>" +
      "</a>"
    );
  }

  function renderGrid() {
    const grid = document.getElementById("work-grid");
    if (!grid) return;
    const list = PROJECTS.filter((p) => filter === "all" || p.category === filter);
    grid.innerHTML = list.map(cardHTML).join("");
    A.refreshInteractive(grid);
  }

  function renderFilters() {
    const box = document.getElementById("filters");
    if (!box) return;
    const cats = ["all"].concat([...new Set(PROJECTS.map((p) => p.category))]);
    box.innerHTML = cats.map((c) => {
      const count = c === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === c).length;
      return '<button type="button" class="chip' + (c === filter ? " on" : "") + '" data-f="' + c + '" aria-pressed="' + (c === filter) + '">' +
        A.esc(A.tr("filter." + c)) + "<sup>" + count + "</sup></button>";
    }).join("");
    box.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => {
      filter = b.dataset.f;
      renderFilters();
      const grid = document.getElementById("work-grid");
      grid.classList.add("is-switching");
      setTimeout(() => { renderGrid(); grid.classList.remove("is-switching"); }, 180);
    }));
  }

  function renderAI() {
    const box = document.getElementById("ai-grid");
    if (!box) return;
    if (!AI_PROJECTS.length) {
      box.innerHTML = '<div class="ai-empty reveal" data-tilt="4"><span class="glare"></span><div class="ai-orb" aria-hidden="true"></div><p>' + A.esc(A.tr("ai.empty")) + "</p></div>";
    } else {
      box.innerHTML = '<div class="grid">' + AI_PROJECTS.map(cardHTML).join("") + "</div>";
    }
  }

  function renderClients() {
    const box = document.getElementById("clients-track");
    if (!box) return;
    const row = SITE.clients.map((c) => "<span>" + A.esc(c) + "</span><i aria-hidden=\"true\">✦</i>").join("");
    box.innerHTML = '<div class="marquee-inner">' + row + row + "</div>";
  }

  function renderReel() {
    const box = document.getElementById("reel-player");
    const sec = document.getElementById("reel");
    if (!box || !sec) return;
    if (!SITE.showreel || !SITE.showreel.id) { sec.hidden = true; return; }
    sec.hidden = false;
    box.innerHTML = "";
    box.appendChild(A.player(SITE.showreel, { title: "Showreel" }));
  }

  function renderStudies() {
    const box = document.getElementById("studies-grid");
    if (!box || !window.STUDIES) return;
    box.innerHTML = STUDIES.map((st, i) => {
      const ar = st.aspect || "16/9";
      const poster = st.poster || st.file.replace(/\.(mp4|webm)$/i, ".webp");
      return '<button type="button" class="study reveal' + (ar === "9/16" ? " is-vertical" : ar === "1/1" ? " is-square" : "") + '" data-i="' + i + '" data-tilt="7">' +
        '<div class="study-media"><img alt="" loading="lazy" src="' + A.esc(poster) + '" onerror="__imgFallback(this)">' +
        '<video data-preview muted loop playsinline preload="none" src="' + A.esc(st.file) + '"></video>' +
        '<span class="glare"></span><span class="play-badge" aria-hidden="true"><i></i></span></div>' +
        '<span class="study-info"><b>' + A.esc(A.L(st.title)) + '</b>' + (st.tag ? "<small>" + A.esc(A.L(st.tag)) + "</small>" : "") + "</span>" +
      "</button>";
    }).join("");
    box.querySelectorAll(".study").forEach((b) => b.addEventListener("click", () => {
      const st = STUDIES[+b.dataset.i];
      A.openVideo({ type: "file", id: st.file, aspect: st.aspect, loop: true }, A.L(st.title));
    }));
    A.refreshInteractive(box);
  }

  A.render = function () {
    renderStudies();
    renderFeatured(); renderFilters(); renderGrid(); renderAI(); renderClients(); renderReel();
    const cnt = document.querySelector("[data-count-projects]");
    if (cnt) cnt.dataset.count = cnt.dataset.count || 70;
  };
  A.onLang(() => { renderFeatured(); renderFilters(); renderGrid(); renderAI(); renderStudies(); });
})();
