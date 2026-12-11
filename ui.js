/* =========================================================
   UI: comportamiento interactivo (menú, filtros, animaciones)
   Cada función es independiente y se inicia desde main.js
   ========================================================= */
window.UI = (() => {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header: fondo al bajar + progreso de lectura ---------- */
  function header() {
    const header = $("#header");
    const progress = $("#scrollProgress");
    const toTop = $("#toTop");
    const onScroll = () => {
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      header.classList.toggle("is-scrolled", y > 40);
      progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      toTop.classList.toggle("is-visible", y > 700);
    };
    addEventListener("scroll", onScroll, { passive: true });
    toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
    onScroll();
  }

  /* ---------- Menú: indicador deslizante + sección activa ---------- */
  function navIndicator() {
    const indicator = $("#navIndicator");
    const links = $$("[data-nav]");

    const moveTo = (el) => {
      if (!el) return;
      indicator.style.width = `${el.offsetWidth}px`;
      indicator.style.transform = `translateX(${el.offsetLeft}px)`;
      indicator.style.opacity = 1;
    };
    const setActive = (id) => {
      links.forEach((l) => l.classList.toggle("is-active", l.dataset.nav === id));
      moveTo(links.find((l) => l.dataset.nav === id));
    };

    // Al pasar el mouse el indicador sigue al cursor; al salir vuelve al activo
    links.forEach((l) => l.addEventListener("mouseenter", () => moveTo(l)));
    $("#navLinks").addEventListener("mouseleave", () => moveTo($("[data-nav].is-active")));

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    DATA.nav.forEach((n) => {
      const sec = document.getElementById(n.id);
      if (sec) observer.observe(sec);
    });
    addEventListener("resize", () => moveTo($("[data-nav].is-active")));
    setActive("inicio");
  }

  /* ---------- Menú móvil a pantalla completa ---------- */
  function mobileMenu() {
    const burger = $("#burger");
    const menu = $("#mobileMenu");
    const toggle = (open) => {
      const isOpen = open ?? !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", isOpen);
      burger.classList.toggle("is-open", isOpen);
      burger.setAttribute("aria-expanded", isOpen);
      menu.setAttribute("aria-hidden", !isOpen);
      document.body.classList.toggle("no-scroll", isOpen);
    };
    burger.addEventListener("click", () => toggle());
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle(false)));
    addEventListener("keydown", (e) => e.key === "Escape" && toggle(false));
  }

  /* ---------- Filtros del catálogo ---------- */
  function filters() {
    const buttons = $$(".filter");
    const items = $$(".product");
    buttons.forEach((btn) =>
      btn.addEventListener("click", () => {
        const cat = btn.dataset.filter;
        buttons.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-selected", b === btn);
        });
        items.forEach((item) => {
          const show = cat === "todos" || item.dataset.category === cat;
          item.classList.toggle("is-hidden", !show);
        });
      })
    );
  }

  /* ---------- Palabra que rota en el hero ---------- */
  function rotator() {
    const el = $("#rotator");
    const words = CONFIG.rotatingWords;
    if (!el || reducedMotion || words.length < 2) return;
    let i = 0;
    setInterval(() => {
      el.classList.add("is-out");
      setTimeout(() => {
        i = (i + 1) % words.length;
        el.textContent = words[i];
        el.classList.remove("is-out");
      }, 400);
    }, 2600);
  }

  /* ---------- Corazones y destellos flotando ---------- */
  function particles(containerSel, count = 18) {
    const box = $(containerSel);
    if (!box || reducedMotion) return;
    const symbols = ["♥", "✦", "❀", "✧", "♡"];
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "particle";
      p.textContent = symbols[i % symbols.length];
      p.style.left = `${Math.random() * 100}%`;
      p.style.fontSize = `${10 + Math.random() * 18}px`;
      p.style.animationDuration = `${10 + Math.random() * 14}s`;
      p.style.animationDelay = `${-Math.random() * 20}s`;
      box.appendChild(p);
    }
  }

  /* ---------- Animación al aparecer en pantalla ---------- */
  function reveal() {
    const els = $$("[data-reveal]");
    if (reducedMotion) return els.forEach((el) => el.classList.add("is-in"));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          el.classList.add("is-in");
          io.unobserve(el);
          // Quita el retraso al terminar para que los efectos hover respondan al instante
          setTimeout(() => (el.style.transitionDelay = ""), 1300);
        }),
      { threshold: 0.12 }
    );
    // Retraso escalonado entre elementos hermanos
    els.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal"));
      el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 6) * 70}ms`;
      io.observe(el);
    });
  }

  /* ---------- Efecto 3D sutil en tarjetas ---------- */
  function tilt() {
    if (reducedMotion || matchMedia("(hover: none)").matches) return;
    $$(".product, .step").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
      });
      card.addEventListener("mouseleave", () => (card.style.transform = ""));
    });
  }

  /* ---------- FAQ: solo una respuesta abierta a la vez ---------- */
  function faq() {
    const items = $$(".faq__item");
    items.forEach((d) =>
      d.addEventListener("toggle", () => d.open && items.forEach((o) => o !== d && (o.open = false)))
    );
  }

  /* ---------- Cuenta regresiva ---------- */
  function countdown() {
    const target = new Date(CONFIG.campaign.date).getTime();
    const box = $("#countdown");
    if (!box || isNaN(target)) return;
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 864e5);
      const h = Math.floor((diff / 36e5) % 24);
      const m = Math.floor((diff / 6e4) % 60);
      const s = Math.floor((diff / 1e3) % 60);
      box.querySelector('[data-cd="d"]').textContent = pad(d);
      box.querySelector('[data-cd="h"]').textContent = pad(h);
      box.querySelector('[data-cd="m"]').textContent = pad(m);
      box.querySelector('[data-cd="s"]').textContent = pad(s);
      if (diff === 0) {
        box.hidden = true;
        $("#countdownLabel").hidden = true;
      }
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- WhatsApp flotante con globito ---------- */
  function whatsappFloat() {
    const bubble = $("#waBubble");
    const KEY = "qd_wa_bubble_closed";
    let closed = false;
    try { closed = sessionStorage.getItem(KEY) === "1"; } catch (_) {}
    if (!closed) setTimeout(() => bubble.classList.add("is-visible"), CONFIG.waBubbleDelay * 1000);
    $("#waClose").addEventListener("click", () => {
      bubble.classList.remove("is-visible");
      try { sessionStorage.setItem(KEY, "1"); } catch (_) {}
    });
  }

  return { header, navIndicator, mobileMenu, filters, rotator, particles, reveal, tilt, faq, countdown, whatsappFloat };
})();
