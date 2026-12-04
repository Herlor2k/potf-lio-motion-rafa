/* Página de case: monta tudo a partir do slug (?p=slug ou /work/slug). */
(function () {
  "use strict";
  const A = window.App;

  function getSlug() {
    const q = new URLSearchParams(location.search).get("p");
    if (q) return q;
    const m = location.pathname.match(/\/work\/([^/?#]+)/);
    return m ? decodeURIComponent(m[1]) : "";
  }

  function section(cls, titleKey, inner, n) {
    return '<section class="case-sec ' + cls + ' reveal"><div class="case-sec-head"><span class="case-sec-n">' + n + '</span><h2>' +
      A.esc(A.tr(titleKey)) + "</h2></div><div class=\"case-sec-body\">" + inner + "</div></section>";
  }

  function render() {
    const root = document.getElementById("case");
    const all = PROJECTS.concat(AI_PROJECTS || []);
    const idx = all.findIndex((p) => p.slug === getSlug());
    const p = all[idx];
    if (!p) {
      root.innerHTML = '<div class="wrap case-404"><h1>' + A.esc(A.tr("case.notfound")) + '</h1><a class="btn btn-primary" href="index.html#work">' + A.esc(A.tr("case.back")) + "</a></div>";
      return;
    }
    document.title = A.L(p.title) + " — Rafael Diniz · Motion Designer";
    const c = p.case || {};
    const L = A.L, esc = A.esc;
    let n = 0;
    const num = () => String(++n).padStart(2, "0");

    const langs = (p.langs || []).map((l) => A.tr("lang." + l)).join(" · ");
    const meta = [
      ["case.client", L(p.client)],
      ["case.year", p.year],
      ["case.type", A.tr("cat." + p.category)],
      ["case.lang", langs]
    ].filter((m) => m[1]).map((m) => "<div><small>" + esc(A.tr(m[0])) + "</small><span>" + esc(m[1]) + "</span></div>").join("");

    let body = "";
    if (c.challenge) body += section("sec-challenge", "case.challenge", '<p class="lead">' + esc(L(c.challenge)) + "</p>", num());
    if (c.stats && c.stats.length) {
      body += section("sec-stats", "case.numbers", '<div class="case-stats">' + c.stats.map((s) =>
        '<div class="case-stat" data-tilt="10"><span class="glare"></span><b>' + esc(s.value) + "</b><span>" + esc(L(s.label)) + "</span></div>").join("") + "</div>", num());
    }
    if (c.steps && c.steps.length) {
      body += section("sec-steps", "case.steps", '<ol class="timeline">' + c.steps.map((s, i) =>
        '<li class="tl-item reveal" style="--d:' + i * 80 + 'ms"><span class="tl-dot"></span><div><h3>' + esc(L(s.title)) + "</h3><p>" + esc(L(s.text)) + "</p></div></li>").join("") + "</ol>", num());
    }
    if (c.role && c.role.length) {
      body += section("sec-role", "case.role", '<ul class="role-list">' + c.role.map((r) =>
        '<li class="chip chip-static"><i aria-hidden="true">✓</i>' + esc(L(r)) + "</li>").join("") + "</ul>", num());
    }
    if (c.extraVideos && c.extraVideos.length) {
      body += section("sec-extras", "case.extras", '<div class="extras" id="extras"></div>', num());
    }
    if (c.process && c.process.length) {
      body += section("sec-process", "case.process", '<div class="gallery">' + c.process.map((g, i) => {
        const isVid = /\.(mp4|webm)$/i.test(g.src);
        const media = isVid
          ? '<video src="' + esc(g.src) + '" muted loop playsinline preload="metadata" poster="' + esc(g.src.replace(/\.(mp4|webm)$/i, ".webp")) + '"></video>'
          : '<img loading="lazy" src="' + esc(g.src) + '" alt="' + esc(L(g.caption)) + '">';
        return '<figure class="g-item reveal' + (isVid ? " is-video" : "") + '" data-i="' + i + '" tabindex="0"><div class="g-media">' + media +
          '<span class="play-badge" aria-hidden="true"><i class="' + (isVid ? "" : "zoom") + '"></i></span></div>' +
          (g.caption ? "<figcaption>" + esc(L(g.caption)) + "</figcaption>" : "") + "</figure>";
      }).join("") + "</div>", num());
    }

    const next = all[(idx + 1) % all.length];

    root.innerHTML =
      '<header class="case-hero">' +
        '<div class="case-hero-bg" aria-hidden="true"><span class="orb orb-a" data-depth="30"></span><span class="orb orb-b" data-depth="-24"></span></div>' +
        '<div class="wrap">' +
          '<a class="back-link" href="index.html#work"><i aria-hidden="true">←</i> ' + esc(A.tr("case.back")) + "</a>" +
          '<h1 class="case-title reveal">' + esc(L(p.title)) + "</h1>" +
          '<p class="case-sum reveal">' + esc(L(p.summary)) + "</p>" +
          '<div class="case-meta reveal">' + meta + "</div>" +
        "</div>" +
      "</header>" +
      '<div class="wrap case-main"><div class="case-player reveal" id="main-player"></div></div>' +
      '<div class="wrap case-body">' + body + "</div>" +
      '<div class="wrap case-cta reveal"><a class="btn btn-primary btn-lg" data-magnetic=".3" data-primary-contact href="#">' + esc(A.tr("case.cta")) + ' <i aria-hidden="true">→</i></a></div>' +
      (next && next !== p ?
        '<a class="next-project" href="' + A.projectUrl(next) + '" data-cursor="view"><div class="wrap"><small>' + esc(A.tr("case.next")) + "</small>" +
        '<span class="next-title">' + esc(L(next.title)) + ' <i aria-hidden="true">→</i></span></div>' +
        '<div class="next-bg" style="background-image:url(\'' + esc(next.cover || A.thumb(next.video)) + '\')"></div></a>' : "");

    document.getElementById("main-player").appendChild(A.player(p.video, { cover: p.cover, title: L(p.title) }));
    const ex = document.getElementById("extras");
    if (ex) c.extraVideos.forEach((v) => {
      const fig = document.createElement("figure");
      fig.className = "extra reveal" + (v.aspect === "9/16" ? " is-vertical" : "");
      fig.appendChild(A.player(v, { title: L(v.label) }));
      const cap = document.createElement("figcaption");
      cap.textContent = L(v.label);
      fig.appendChild(cap);
      ex.appendChild(fig);
    });

    // Lightbox da galeria de processo
    root.querySelectorAll(".g-item").forEach((f) => {
      const open = () => openLightbox(c.process, +f.dataset.i);
      f.addEventListener("click", open);
      f.addEventListener("keydown", (e) => { if (e.key === "Enter") open(); });
    });
    // Loops dos bastidores tocam sozinhos quando aparecem na tela
    const vids = root.querySelectorAll(".g-item video");
    if (vids.length) {
      const io = new IntersectionObserver((es) => es.forEach((en) => {
        if (en.isIntersecting) en.target.play().catch(() => {}); else en.target.pause();
      }), { threshold: 0.35 });
      vids.forEach((v) => io.observe(v));
    }
    A.renderContacts();
    A.refreshInteractive(root);
  }

  function openLightbox(items, i) {
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.innerHTML = '<button class="lb-close" aria-label="Fechar">×</button><button class="lb-prev" aria-label="Anterior">←</button><figure><div class="lb-media"></div><figcaption></figcaption></figure><button class="lb-next" aria-label="Próxima">→</button>';
    const box = lb.querySelector(".lb-media"), cap = lb.querySelector("figcaption");
    const show = (k) => {
      i = (k + items.length) % items.length;
      const src = items[i].src;
      box.innerHTML = /\.(mp4|webm)$/i.test(src)
        ? '<video src="' + A.esc(src) + '" autoplay loop muted playsinline controls></video>'
        : '<img alt="" src="' + A.esc(src) + '">';
      cap.textContent = A.L(items[i].caption);
    };
    const close = () => { lb.remove(); document.removeEventListener("keydown", key); };
    const key = (e) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") show(i + 1); if (e.key === "ArrowLeft") show(i - 1); };
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    lb.querySelector(".lb-close").onclick = close;
    lb.querySelector(".lb-prev").onclick = () => show(i - 1);
    lb.querySelector(".lb-next").onclick = () => show(i + 1);
    let sx = 0;
    lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); });
    document.addEventListener("keydown", key);
    document.body.appendChild(lb);
    show(i);
  }

  A.render = render;
  A.onLang(render);
})();
