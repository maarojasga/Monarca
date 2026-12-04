(function () {
  "use strict";

  const cfg = window.MONARCA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = (n) => "$" + n.toLocaleString("es-CO");

  /* ---------- Ilustraciones (se usan si el producto no tiene foto) ---------- */
  const butterflySVG = (c1 = "#e3c98a", c2 = "#c9a24f") => `
    <svg viewBox="0 0 60 44" aria-hidden="true">
      <g class="wing">
        <path d="M30 22C24 8 8 0 3 6s4 16 14 17C7 25 4 36 11 39s15-6 19-17Z" fill="${c1}" stroke="${c2}" stroke-width="1.5"/>
        <path d="M30 22c6-14 22-22 27-16s-4 16-14 17c10 2 13 13 6 16s-15-6-19-17Z" fill="${c1}" stroke="${c2}" stroke-width="1.5"/>
      </g>
      <path d="M30 12v22" stroke="#141414" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`;

  const illus = {
    ramos: `<svg class="illus" viewBox="0 0 100 120"><path d="M50 70 35 115h30Z" fill="#141414"/><path d="M38 112h24" stroke="#c9a24f" stroke-width="3"/>
      <g fill="#c0506a"><circle cx="50" cy="38" r="14"/><circle cx="30" cy="50" r="12"/><circle cx="70" cy="50" r="12"/><circle cx="40" cy="64" r="11"/><circle cx="60" cy="64" r="11"/></g>
      <g fill="none" stroke="#8e2f45" stroke-width="2"><path d="M44 36q6-8 12 0"/><path d="M25 50q5-6 10 0"/><path d="M65 50q5-6 10 0"/></g>
      <path d="M22 66q-8-6-6-16M78 66q8-6 6-16" stroke="#5b8a5a" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
    arreglos: `<svg class="illus" viewBox="0 0 100 120"><rect x="22" y="70" width="56" height="42" rx="4" fill="#141414"/><path d="M22 82h56" stroke="#c9a24f" stroke-width="3"/>
      <g fill="#f2b6c6"><circle cx="34" cy="60" r="11"/><circle cx="66" cy="60" r="11"/></g><g fill="#c0506a"><circle cx="50" cy="52" r="13"/><circle cx="50" cy="70" r="9"/></g>
      <g fill="#fff"><circle cx="24" cy="46" r="6"/><circle cx="76" cy="46" r="6"/><circle cx="50" cy="32" r="6"/></g></svg>`,
    joyeria: `<svg class="illus" viewBox="0 0 100 100"><path d="M18 14q32 52 64 0" fill="none" stroke="#c9a24f" stroke-width="2.5"/>
      <path d="M50 48 38 62l12 22 12-22Z" fill="#e48aa0" stroke="#c9a24f" stroke-width="2.5" stroke-linejoin="round"/><path d="M38 62h24M50 48v36" stroke="#fff" stroke-width="1.2" opacity=".7"/>
      <circle cx="50" cy="45" r="3.5" fill="#e3c98a"/><g fill="#fff"><circle cx="22" cy="78" r="2"/><circle cx="80" cy="70" r="2.5"/><circle cx="74" cy="86" r="1.5"/></g></svg>`,
    chocolates: `<svg class="illus" viewBox="0 0 100 100"><rect x="12" y="22" width="76" height="60" rx="8" fill="#141414" stroke="#c9a24f" stroke-width="3"/>
      <g fill="#7b4b2e" stroke="#c9a24f" stroke-width="1.5"><circle cx="32" cy="40" r="9"/><circle cx="50" cy="40" r="9"/><circle cx="68" cy="40" r="9"/><circle cx="32" cy="64" r="9"/><circle cx="50" cy="64" r="9"/><circle cx="68" cy="64" r="9"/></g>
      <g fill="none" stroke="#e3c98a" stroke-width="1.5"><path d="M27 40q5-4 10 0M45 64q5-4 10 0M63 40q5-4 10 0"/></g></svg>`,
    combos: `<svg class="illus" viewBox="0 0 100 110"><path d="M70 10c10 0 16 8 16 18s-8 20-16 22c-8-2-16-12-16-22s6-18 16-18Z" fill="#c0506a"/><path d="M70 50q-4 20 4 50" stroke="#e3c98a" fill="none" stroke-width="1.5"/>
      <rect x="10" y="58" width="52" height="42" rx="5" fill="#2b241d" stroke="#c9a24f" stroke-width="3"/><path d="M36 58v42M10 76h52" stroke="#c9a24f" stroke-width="3"/>
      <g fill="#f2b6c6"><circle cx="24" cy="48" r="9"/><circle cx="42" cy="44" r="10"/></g></svg>`,
    peluches: `<svg class="illus" viewBox="0 0 100 100"><g fill="#a8774f"><circle cx="28" cy="24" r="11"/><circle cx="72" cy="24" r="11"/><circle cx="50" cy="42" r="26"/><ellipse cx="50" cy="80" rx="26" ry="20"/></g>
      <g fill="#d9b48f"><circle cx="28" cy="24" r="5"/><circle cx="72" cy="24" r="5"/><ellipse cx="50" cy="50" rx="11" ry="8"/><ellipse cx="50" cy="82" rx="14" ry="11"/></g>
      <circle cx="40" cy="38" r="3" fill="#141414"/><circle cx="60" cy="38" r="3" fill="#141414"/><ellipse cx="50" cy="47" rx="4" ry="3" fill="#141414"/>
      <path d="M44 64l6 4 6-4-6 8Z" fill="#c0506a"/></svg>`
  };

  const catLabel = { ramos: "Ramo", arreglos: "Arreglo", joyeria: "Joyería", chocolates: "Chocolates", combos: "Combo", peluches: "Peluche" };

  /* ---------- WhatsApp ---------- */
  const waLink = (text) => `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(text)}`;
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-whatsapp]");
    if (!a) return;
    e.preventDefault();
    window.open(waLink(a.dataset.whatsapp), "_blank", "noopener");
  });

  /* ---------- Datos del negocio ---------- */
  $$("[data-info]").forEach((el) => {
    const key = el.dataset.info;
    if (key === "instagram") {
      el.textContent = "@" + cfg.instagram;
      el.href = "https://instagram.com/" + cfg.instagram;
    } else {
      el.textContent = cfg[key];
    }
  });
  const map = $("[data-map]");
  if (map) map.src = "https://www.google.com/maps?q=" + encodeURIComponent(cfg.mapa) + "&output=embed";
  $("[data-year]").textContent = new Date().getFullYear();

  /* ---------- Mariposas de la portada ---------- */
  const bfWrap = $(".hero__butterflies");
  const bfs = [
    { top: "14%", left: "72%", s: 54, d: 8, r: -14, o: .95 },
    { top: "30%", left: "86%", s: 36, d: 6, r: 10, o: .8, delay: -2 },
    { top: "58%", left: "78%", s: 44, d: 9, r: -6, o: .85, delay: -4, rose: true },
    { top: "74%", left: "92%", s: 28, d: 7, r: 18, o: .7, delay: -1 },
    { top: "8%",  left: "92%", s: 24, d: 6.5, r: -20, o: .6, delay: -3, rose: true },
    { top: "44%", left: "64%", s: 22, d: 7.5, r: 8, o: .5, delay: -5 }
  ];
  bfs.forEach((b) => {
    const el = document.createElement("span");
    el.className = "butterfly";
    el.style.cssText = `top:${b.top};left:${b.left};--s:${b.s}px;--d:${b.d}s;--r:${b.r}deg;--o:${b.o};--delay:${b.delay || 0}s`;
    el.innerHTML = b.rose ? butterflySVG("#e48aa0", "#c0506a") : butterflySVG();
    bfWrap.appendChild(el);
  });

  /* ---------- Catálogo ---------- */
  const grid = $("#product-grid");

  function renderProducts(filter = "todos") {
    const list = cfg.productos.filter((p) => filter === "todos" || p.categoria === filter);
    grid.innerHTML = list.map((p, i) => `
      <article class="card" style="animation-delay:${i * 40}ms">
        <div class="card__media card__media--${p.categoria}">
          ${p.foto ? `<img src="${p.foto}" alt="${p.nombre}" loading="lazy">` : illus[p.categoria] || ""}
          <span class="card__tag">${catLabel[p.categoria] || ""}</span>
        </div>
        <div class="card__body">
          <h3 class="card__title">${p.nombre}</h3>
          <p class="card__desc">${p.descripcion}</p>
          <div class="card__foot">
            ${p.precio != null
              ? `<span class="card__price">${money(p.precio)}</span>`
              : `<span class="card__price card__price--ask">Precio a consultar</span>`}
            <button class="add-btn" data-add="${p.id}">Agregar</button>
          </div>
        </div>
      </article>`).join("");
  }

  $$(".chip").forEach((chip) => chip.addEventListener("click", () => {
    $$(".chip").forEach((c) => { c.classList.remove("is-active"); c.setAttribute("aria-selected", "false"); });
    chip.classList.add("is-active");
    chip.setAttribute("aria-selected", "true");
    renderProducts(chip.dataset.filter);
  }));

  /* ---------- Pedido (carrito) ---------- */
  const STORE_KEY = "monarca-pedido";
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (_) { cart = {}; }
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch (_) {} };
  const byId = (id) => cfg.productos.find((p) => p.id === id);

  const drawer = $(".drawer");
  const backdrop = $(".drawer-backdrop");
  const cartBtn = $(".cart-btn");

  function openDrawer() {
    backdrop.hidden = false;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    closeNav();
  }
  function closeDrawer() {
    backdrop.hidden = true;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  }

  function renderCart() {
    const ids = Object.keys(cart).filter(byId);
    const count = ids.reduce((n, id) => n + cart[id], 0);
    let total = 0, hasAsk = false;

    $("#cart-items").innerHTML = ids.map((id) => {
      const p = byId(id);
      if (p.precio != null) total += p.precio * cart[id]; else hasAsk = true;
      return `<li class="cart-item">
        <span class="cart-item__name">${p.nombre}</span>
        <span class="cart-item__qty">
          <button data-dec="${id}" aria-label="Quitar uno">−</button>${cart[id]}<button data-inc="${id}" aria-label="Agregar uno">+</button>
        </span>
        <span class="cart-item__price">${p.precio != null ? money(p.precio * cart[id]) : "Precio a consultar"}</span>
      </li>`;
    }).join("");

    $("#cart-empty").hidden = ids.length > 0;
    $("#cart-total").textContent = money(total) + (hasAsk ? " +" : "");
    $$("[data-cart-count]").forEach((el) => (el.textContent = count));
    $("#cart-send").disabled = ids.length === 0;
  }

  function toast(msg) {
    const t = $(".toast");
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("is-visible"), 2000);
  }

  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    if (add) {
      const id = add.dataset.add;
      cart[id] = (cart[id] || 0) + 1;
      toast(`🦋 ${byId(id).nombre} agregado a tu pedido`);
      cartBtn.classList.remove("bump"); void cartBtn.offsetWidth; cartBtn.classList.add("bump");
    } else if (inc) {
      cart[inc.dataset.inc]++;
    } else if (dec) {
      const id = dec.dataset.dec;
      if (--cart[id] <= 0) delete cart[id];
    } else return;
    save();
    renderCart();
  });

  cartBtn.addEventListener("click", openDrawer);
  $$("[data-close-drawer]").forEach((el) => el.addEventListener("click", closeDrawer));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

  $("#cart-send").addEventListener("click", () => {
    const ids = Object.keys(cart).filter(byId);
    if (!ids.length) return;
    let total = 0;
    const lines = ids.map((id) => {
      const p = byId(id);
      if (p.precio != null) total += p.precio * cart[id];
      return `• ${cart[id]} x ${p.nombre}${p.precio != null ? ` (${money(p.precio * cart[id])})` : " (precio a consultar)"}`;
    });
    const note = $("#cart-note").value.trim();
    const msg = [
      "Hola Monarca 🦋, quiero hacer este pedido:",
      "",
      ...lines,
      "",
      `Total estimado: ${money(total)}`,
      note ? `\nMensaje para la tarjeta: "${note}"` : "",
      "\n¿Me confirman disponibilidad y costo del domicilio? ¡Gracias!"
    ].join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  });

  /* ---------- Menú móvil ---------- */
  const navToggle = $(".nav-toggle");
  const nav = $("#nav");
  function closeNav() { nav.classList.remove("is-open"); navToggle.setAttribute("aria-expanded", "false"); }
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", closeNav));

  renderProducts();
  renderCart();
})();
