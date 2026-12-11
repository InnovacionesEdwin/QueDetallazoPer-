/* =========================================================
   RENDER: genera el HTML de cada sección desde js/data.js
   ========================================================= */
window.Render = (() => {
  const $ = (sel) => document.querySelector(sel);

  // Construye el enlace de WhatsApp con un mensaje opcional
  const waLink = (extra = "") => {
    const msg = CONFIG.whatsappMessage + (extra ? ` ${extra}` : "");
    return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  };

  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function nav() {
    const items = DATA.nav.map((n) => `<li><a href="#${n.id}" data-nav="${n.id}">${esc(n.label)}</a></li>`).join("");
    $("#navLinks").insertAdjacentHTML("beforeend", items);
    $("#mobileLinks").innerHTML = DATA.nav
      .map((n, i) => `<li style="--i:${i}"><a href="#${n.id}"><span class="num">0${i + 1}</span>${esc(n.label)}</a></li>`)
      .join("");
    $("#footerLinks").innerHTML = DATA.nav.map((n) => `<li><a href="#${n.id}">${esc(n.label)}</a></li>`).join("");
  }

  function announcements() {
    // Se duplica la lista para que el desplazamiento sea continuo
    const line = CONFIG.announcements.map((t) => `<span>${esc(t)}</span>`).join("");
    $("#announcementTrack").innerHTML = line + line;
  }

  function perks() {
    $("#perksGrid").innerHTML = DATA.perks
      .map(
        (p) => `
        <div class="perk" data-reveal>
          <span class="perk__icon">${p.icon}</span>
          <div><strong>${esc(p.title)}</strong><p>${esc(p.text)}</p></div>
        </div>`
      )
      .join("");
  }

  function filters() {
    $("#filters").innerHTML = DATA.categories
      .map(
        (c, i) =>
          `<button class="filter${i === 0 ? " is-active" : ""}" role="tab" data-filter="${c.id}" aria-selected="${i === 0}">${esc(c.label)}</button>`
      )
      .join("");
  }

  function products() {
    $("#products").innerHTML = DATA.products
      .map((p) => {
        const media = p.image
          ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">`
          : `<span class="product__emoji">${p.emoji}</span>`;
        return `
        <article class="product" data-category="${p.category}" data-reveal>
          <div class="product__media">
            ${media}
            ${p.badge ? `<span class="product__badge">${esc(p.badge)}</span>` : ""}
          </div>
          <div class="product__body">
            <h3>${esc(p.name)}</h3>
            <p>${esc(p.text)}</p>
            <div class="product__footer">
              <span class="product__price">${esc(p.price || "Consultar precio")}</span>
              <a class="btn btn--primary btn--sm" href="${waLink(`Me interesa: ${p.name}.`)}" target="_blank" rel="noopener">Lo quiero 💝</a>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function occasions() {
    $("#occasionsGrid").innerHTML = DATA.occasions
      .map(
        (o) => `
        <a class="occasion" href="${waLink(`Es para: ${o.label}.`)}" target="_blank" rel="noopener" data-reveal>
          <span class="occasion__icon">${o.icon}</span>
          <span>${esc(o.label)}</span>
        </a>`
      )
      .join("");
  }

  function steps() {
    $("#steps").innerHTML = DATA.steps
      .map(
        (s, i) => `
        <li class="step" data-reveal>
          <span class="step__num">0${i + 1}</span>
          <span class="step__icon">${s.icon}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
        </li>`
      )
      .join("");
  }

  function gallery() {
    $("#gallery").innerHTML = DATA.gallery
      .map((g) => {
        const bg = g.image ? `url('${esc(g.image)}') center/cover` : g.gradient;
        return `
        <a class="tile ${g.size ? "tile--" + g.size : ""}" href="${CONFIG.instagram}" target="_blank" rel="noopener" style="background:${bg}" data-reveal>
          <span class="tile__label">${esc(g.label)}</span>
          <span class="tile__cta">Ver en Instagram →</span>
        </a>`;
      })
      .join("");
  }

  function faq() {
    $("#faqList").innerHTML = DATA.faq
      .map(
        (f) => `
        <details class="faq__item" data-reveal>
          <summary>${esc(f.q)}<span class="faq__icon" aria-hidden="true"></span></summary>
          <div class="faq__answer"><p>${esc(f.a)}</p></div>
        </details>`
      )
      .join("");
  }

  // Asigna enlaces a todos los elementos con data-wa, data-ig y data-tel
  function links() {
    document.querySelectorAll("[data-wa]").forEach((a) => (a.href = waLink()));
    document.querySelectorAll("[data-ig]").forEach((a) => (a.href = CONFIG.instagram));
    document.querySelectorAll("[data-tel]").forEach((a) => (a.href = `tel:+${CONFIG.whatsapp}`));
    document.querySelectorAll("[data-phone-label]").forEach((el) => (el.textContent = CONFIG.phoneLabel));
    $("#year").textContent = new Date().getFullYear();
    $("#countdownLabel").textContent = CONFIG.campaign.label;
  }

  function all() {
    nav();
    announcements();
    perks();
    filters();
    products();
    occasions();
    steps();
    gallery();
    faq();
    links();
  }

  return { all, waLink };
})();
