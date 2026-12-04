/* Núcleo do site: idioma, player de vídeo e efeitos interativos. */
(function () {
  "use strict";

  /* ---------------- Idioma ---------------- */
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const urlLang = new URLSearchParams(location.search).get("lang");
  let lang = urlLang || store.get("lang") || ((navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en");
  if (lang !== "pt" && lang !== "en") lang = "pt";

  const App = (window.App = {
    get lang() { return lang; },
    tr(key) { return (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.pt[key] || key; },
    L(v) { if (v == null) return ""; if (typeof v === "string" || typeof v === "number") return String(v); return v[lang] || v.pt || v.en || ""; },
    listeners: [],
    onLang(fn) { this.listeners.push(fn); },
    setLang(l) {
      lang = l; store.set("lang", l);
      document.documentElement.lang = l === "pt" ? "pt-BR" : "en";
      applyI18n();
      this.listeners.forEach((fn) => fn(l));
      App.refreshInteractive();
    },
    esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  });

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = App.tr(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", App.tr(el.dataset.i18nAria)); });
    document.querySelectorAll(".lang-toggle").forEach((b) => {
      b.querySelectorAll("span[data-l]").forEach((s) => s.classList.toggle("on", s.dataset.l === lang));
      b.setAttribute("aria-label", lang === "pt" ? "Switch to English" : "Mudar para português");
    });
  }

  /* ---------------- Vídeo ---------------- */
  App.thumb = function (video, size) {
    if (!video || !video.id) return "";
    if (video.type === "youtube") return "https://i.ytimg.com/vi/" + video.id + "/" + (size === "small" ? "hqdefault" : "maxresdefault") + ".jpg";
    if (video.type === "drive") return "https://drive.google.com/thumbnail?id=" + video.id + "&sz=w" + (size === "small" ? 800 : 1600);
    if (video.type === "vimeo") return "https://vumbnail.com/" + video.id + ".jpg";
    return "";
  };
  App.embed = function (video) {
    switch (video.type) {
      case "youtube": return "https://www.youtube-nocookie.com/embed/" + video.id + "?autoplay=1&rel=0&modestbranding=1&playsinline=1";
      case "vimeo": return "https://player.vimeo.com/video/" + video.id + "?autoplay=1&title=0&byline=0&portrait=0";
      case "drive": return "https://drive.google.com/file/d/" + video.id + "/preview";
      default: return video.id;
    }
  };
  /* Imagem com fallback: maxres → hq (YouTube) → arte gerada */
  App.imgFallback = function (img) {
    const src = img.getAttribute("src") || "";
    if (src.includes("maxresdefault")) { img.src = src.replace("maxresdefault", "hqdefault"); return; }
    img.replaceWith(Object.assign(document.createElement("div"), { className: "thumb-fallback" }));
  };
  window.__imgFallback = App.imgFallback;

  /* Abre qualquer vídeo em pop-up (modal) */
  App.openVideo = function (video, title) {
    const vertical = (video.aspect || "16/9") === "9/16";
    const square = (video.aspect || "") === "1/1";
    const modal = document.createElement("div");
    modal.className = "vmodal" + (vertical ? " is-vertical" : "") + (square ? " is-square" : "");
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = '<div class="vmodal-box" style="--ar:' + (video.aspect || "16/9").replace("/", " / ") + '"><div class="vmodal-frame"></div>' +
      (title ? '<p class="vmodal-title">' + App.esc(title) + "</p>" : "") + "</div>" +
      '<button class="vmodal-close" type="button" aria-label="Fechar"><span></span><span></span></button>';
    const frame = modal.querySelector(".vmodal-frame");
    let el;
    if (video.type === "file") {
      el = document.createElement("video");
      el.src = video.id; el.controls = true; el.autoplay = true; el.playsInline = true;
      if (video.loop) el.loop = true;
    } else {
      el = document.createElement("iframe");
      el.src = App.embed(video);
      el.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
      el.allowFullscreen = true;
      el.title = title || "Video";
    }
    frame.appendChild(el);
    const prevFocus = document.activeElement;
    const close = () => {
      modal.classList.remove("is-open");
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("modal-open");
      setTimeout(() => { modal.remove(); if (prevFocus) prevFocus.focus(); }, 350);
    };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    modal.addEventListener("click", (e) => { if (!e.target.closest(".vmodal-frame")) close(); });
    modal.querySelector(".vmodal-close").addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    document.body.appendChild(modal);
    document.documentElement.classList.add("modal-open");
    requestAnimationFrame(() => { modal.classList.add("is-open"); modal.querySelector(".vmodal-close").focus(); });
  };

  /* Capa do vídeo: ao clicar abre o pop-up. O selo de play aparece no canto inferior direito. */
  App.player = function (video, opts) {
    opts = opts || {};
    const wrap = document.createElement("button");
    wrap.type = "button";
    const vertical = (video.aspect || "16/9") === "9/16";
    wrap.className = "player" + (vertical ? " is-vertical" : "");
    wrap.style.setProperty("--ar", (video.aspect || "16/9").replace("/", " / "));
    wrap.setAttribute("aria-label", (opts.label || App.tr("player.play")) + (opts.title ? ": " + opts.title : ""));
    const cover = opts.cover || video.cover || App.thumb(video);
    wrap.innerHTML =
      (cover ? '<img class="player-cover" alt="" loading="lazy" src="' + App.esc(cover) + '" onerror="__imgFallback(this)">' : '<div class="thumb-fallback"></div>') +
      '<span class="play-badge" aria-hidden="true"><i></i><span>' + App.esc(opts.label || App.tr("player.play")) + "</span></span>";
    wrap.addEventListener("click", () => App.openVideo(video, opts.title));
    return wrap;
  };

  App.projectUrl = (p) => "project.html?p=" + encodeURIComponent(p.slug);

  /* ---------------- Efeitos ---------------- */
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  App.fine = fine; App.reduce = reduce;

  /* Cursor personalizado (só no desktop) */
  function initCursor() {
    if (!fine || reduce) return;
    const dot = document.createElement("div"); dot.className = "cursor-dot";
    const ring = document.createElement("div"); ring.className = "cursor-ring";
    document.body.append(dot, ring);
    document.documentElement.classList.add("has-cursor");
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
    addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; dot.style.transform = "translate(" + x + "px," + y + "px)"; }, { passive: true });
    (function loop() {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      ring.style.transform = "translate(" + rx + "px," + ry + "px)";
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest("[data-cursor], a, button, .chip");
      ring.classList.toggle("is-hover", !!t);

    });
    document.addEventListener("mousedown", () => ring.classList.add("is-down"));
    document.addEventListener("mouseup", () => ring.classList.remove("is-down"));
    document.addEventListener("mouseleave", () => { dot.style.opacity = ring.style.opacity = 0; });
    document.addEventListener("mouseenter", () => { dot.style.opacity = ring.style.opacity = 1; });
  }

  /* Botões magnéticos */
  function initMagnetic(root) {
    if (!fine || reduce) return;
    (root || document).querySelectorAll("[data-magnetic]:not([data-mag-ok])").forEach((el) => {
      el.dataset.magOk = 1;
      const s = parseFloat(el.dataset.magnetic) || 0.3;
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * s + "px," + (e.clientY - r.top - r.height / 2) * s + "px)";
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });
  }

  /* Cards com inclinação 3D + brilho que segue o mouse */
  function initTilt(root) {
    (root || document).querySelectorAll("[data-tilt]:not([data-tilt-ok])").forEach((el) => {
      el.dataset.tiltOk = 1;
      const max = parseFloat(el.dataset.tilt) || 8;
      if (fine && !reduce) {
        el.addEventListener("mousemove", (e) => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          el.style.setProperty("--rx", ((0.5 - py) * max).toFixed(2) + "deg");
          el.style.setProperty("--ry", ((px - 0.5) * max).toFixed(2) + "deg");
          el.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
          el.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
        });
        el.addEventListener("mouseleave", () => { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); });
      }
      // Toque: brilho no ponto tocado
      el.addEventListener("touchstart", (e) => {
        const r = el.getBoundingClientRect(), tt = e.touches[0];
        el.style.setProperty("--gx", ((tt.clientX - r.left) / r.width * 100).toFixed(1) + "%");
        el.style.setProperty("--gy", ((tt.clientY - r.top) / r.height * 100).toFixed(1) + "%");
        el.classList.add("is-touch");
      }, { passive: true });
      el.addEventListener("touchend", () => setTimeout(() => el.classList.remove("is-touch"), 350), { passive: true });
    });
  }

  /* Vídeo de pré-visualização no hover (se o projeto tiver "preview") */
  function initPreviews(root) {
    (root || document).querySelectorAll("video[data-preview]:not([data-pv-ok])").forEach((v) => {
      v.dataset.pvOk = 1;
      const card = v.closest(".card, .feature, .study");
      if (!card) return;
      const play = () => { v.play().catch(() => {}); card.classList.add("is-previewing"); };
      const stop = () => { v.pause(); card.classList.remove("is-previewing"); };
      card.addEventListener("mouseenter", play);
      card.addEventListener("mouseleave", stop);
      if (!fine) {
        const io = new IntersectionObserver((es) => es.forEach((en) => (en.intersectionRatio > 0.6 ? play() : stop())), { threshold: [0, 0.6, 1] });
        io.observe(card);
      }
    });
  }

  /* Efeito de onda ao tocar/clicar */
  function initRipple() {
    document.addEventListener("pointerdown", (e) => {
      const el = e.target.closest(".btn, .chip, .card, .feature, .lang-toggle, .step");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const s = document.createElement("span");
      s.className = "ripple";
      const d = Math.max(r.width, r.height) * 1.2;
      s.style.cssText = "width:" + d + "px;height:" + d + "px;left:" + (e.clientX - r.left - d / 2) + "px;top:" + (e.clientY - r.top - d / 2) + "px";
      el.appendChild(s);
      setTimeout(() => s.remove(), 700);
    }, { passive: true });
  }

  /* Revelar elementos ao rolar */
  let revealIO;
  function initReveal(root) {
    if (!revealIO) {
      revealIO = new IntersectionObserver((es) => es.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); revealIO.unobserve(en.target); }
      }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }
    (root || document).querySelectorAll(".reveal:not(.in)").forEach((el) => {
      if (reduce) el.classList.add("in"); else revealIO.observe(el);
    });
  }

  /* Parallax: [data-speed] reage à rolagem; [data-depth] reage ao mouse */
  function initParallax() {
    const scrollEls = () => document.querySelectorAll("[data-speed]");
    const depthEls = document.querySelectorAll("[data-depth]");
    if (reduce) return;
    let sy = scrollY, mx = 0, my = 0, cmx = 0, cmy = 0, ticking = false;
    function frame() {
      cmx += (mx - cmx) * 0.08; cmy += (my - cmy) * 0.08;
      scrollEls().forEach((el) => {
        const sp = parseFloat(el.dataset.speed);
        const r = el.parentElement.getBoundingClientRect();
        const center = r.top + r.height / 2 - innerHeight / 2;
        const lim = parseFloat(el.dataset.limit) || 48;
        const v = Math.max(-lim, Math.min(lim, center * sp * -1));
        el.style.setProperty("--py", v.toFixed(1) + "px");
      });
      depthEls.forEach((el) => {
        const d = parseFloat(el.dataset.depth);
        el.style.setProperty("--mx", (cmx * d).toFixed(1) + "px");
        el.style.setProperty("--my", (cmy * d).toFixed(1) + "px");
      });
      if (Math.abs(mx - cmx) > 0.1 || Math.abs(my - cmy) > 0.1) requestAnimationFrame(frame); else ticking = false;
    }
    const kick = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    addEventListener("scroll", () => { sy = scrollY; kick(); }, { passive: true });
    addEventListener("resize", kick);
    if (fine) addEventListener("mousemove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; kick(); }, { passive: true });
    kick();
    App.kickParallax = kick;
  }

  /* Contadores animados */
  function initCounters() {
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const el = en.target, end = parseInt(el.dataset.count, 10), suffix = el.dataset.suffix || "";
      if (reduce) { el.textContent = end + suffix; return; }
      const t0 = performance.now(), dur = 1400;
      (function step(now) {
        const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(end * e) + suffix;
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }), { threshold: 0.6 });
    document.querySelectorAll("[data-count]").forEach((el) => io.observe(el));
  }

  /* Navegação: estado ao rolar + menu mobile */
  function initNav() {
    const nav = document.querySelector(".nav");
    if (!nav) return;
    let last = 0;
    addEventListener("scroll", () => {
      const y = scrollY;
      nav.classList.toggle("is-scrolled", y > 30);
      nav.classList.toggle("is-hidden", y > last && y > 400 && !document.body.classList.contains("menu-open"));
      last = y;
    }, { passive: true });
    const burger = nav.querySelector(".burger");
    if (burger) {
      burger.addEventListener("click", () => {
        const open = document.body.classList.toggle("menu-open");
        burger.setAttribute("aria-expanded", open);
      });
      document.querySelectorAll(".mobile-menu a").forEach((a) => a.addEventListener("click", () => {
        document.body.classList.remove("menu-open"); burger.setAttribute("aria-expanded", false);
      }));
    }
    document.querySelectorAll(".lang-toggle").forEach((b) => b.addEventListener("click", () => App.setLang(lang === "pt" ? "en" : "pt")));
  }

  /* Barra de progresso de rolagem */
  function initProgress() {
    const bar = document.querySelector(".progress");
    if (!bar) return;
    addEventListener("scroll", () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? scrollY / h : 0) + ")";
    }, { passive: true });
  }

  /* Contatos a partir do data.js */
  App.renderContacts = function () {
    const c = SITE.contact;
    document.querySelectorAll("[data-contacts]").forEach((box) => {
      const items = [];
      if (c.email) items.push('<a class="contact-link" data-magnetic=".15" href="mailto:' + App.esc(c.email) + '"><small>' + App.tr("contact.email") + "</small><span>" + App.esc(c.email) + "</span></a>");
      if (c.whatsapp) items.push('<a class="contact-link" data-magnetic=".15" target="_blank" rel="noopener" href="https://wa.me/' + App.esc(c.whatsapp) + '"><small>' + App.tr("contact.whatsapp") + "</small><span>+" + App.esc(c.whatsapp) + "</span></a>");
      if (c.instagram) items.push('<a class="contact-link" data-magnetic=".15" target="_blank" rel="noopener" href="' + App.esc(c.instagram) + '"><small>Instagram</small><span>@rafael_motion</span></a>');
      if (c.behance) items.push('<a class="contact-link" data-magnetic=".15" target="_blank" rel="noopener" href="' + App.esc(c.behance) + '"><small>Behance</small><span>rafadiniz</span></a>');
      if (c.linkedin) items.push('<a class="contact-link" data-magnetic=".15" target="_blank" rel="noopener" href="' + App.esc(c.linkedin) + '"><small>LinkedIn</small><span>Rafael Diniz</span></a>');
      box.innerHTML = items.join("");
    });
    const primary = c.email ? "mailto:" + c.email : c.whatsapp ? "https://wa.me/" + c.whatsapp : c.instagram;
    document.querySelectorAll("[data-primary-contact]").forEach((a) => {
      a.href = primary;
      if (!primary.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
    });
  };

  App.refreshInteractive = function (root) {
    initMagnetic(root); initTilt(root); initReveal(root); initPreviews(root);
    if (App.kickParallax) App.kickParallax();
  };

  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    applyI18n();
    document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
    App.renderContacts();
    App.onLang(App.renderContacts);
    if (typeof App.render === "function") App.render();
    initNav(); initCursor(); initRipple(); initParallax(); initCounters(); initProgress();
    App.refreshInteractive();
    requestAnimationFrame(() => document.documentElement.classList.add("is-loaded"));
  });
})();
