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

  const catLabel = { armados: "Ramo armado", ramos: "Ramo de flor", flores: "Flor suelta", arreglos: "Arreglo", joyeria: "Joyería", chocolates: "Chocolates", licores: "Licor", combos: "Combo", peluches: "Peluche" };
  // Precio como rango ("$30.000 – $45.000") o valor único
  const max = (p) => (p.precioMax != null && p.precioMax > p.precio ? p.precioMax : p.precio);
  const priceText = (p, qty = 1) => p.desde ? `Desde ${money(p.precio * qty)}` : (max(p) > p.precio ? `${money(p.precio * qty)} – ${money(max(p) * qty)}` : money(p.precio * qty));

  /* ---------- WhatsApp ---------- */
  const waLink = (text) => `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(text)}`;
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-whatsapp]");
    if (!a) return;
    e.preventDefault();
    window.open(waLink(a.dataset.whatsapp), "_blank", "noopener");
  });

  /* ---------- Datos del negocio ---------- */
  const igUrl = "https://www.instagram.com/" + cfg.instagram;
  $$("[data-info]").forEach((el) => {
    const key = el.dataset.info;
    if (key === "instagram") {
      // Permite cortar el usuario después de "@monarca" (o del primer guion bajo)
      el.textContent = "";
      ("@" + cfg.instagram).split(cfg.instagram.includes("_") ? /(?<=^@[^_]*_)/ : /(?<=^@monarca)/i).forEach((part, i) => {
        if (i) el.appendChild(document.createElement("wbr"));
        el.appendChild(document.createTextNode(part));
      });
      el.href = igUrl;
    } else if (key === "horario" && el.closest(".tile")) {
      el.textContent = "";
      cfg.horario.split(" · ").forEach((part, i) => {
        if (i) el.appendChild(document.createElement("br"));
        el.appendChild(document.createTextNode(part));
      });
    } else if (key === "instagram-icon") {
      el.href = igUrl;
    } else {
      el.textContent = cfg[key];
    }
  });

  // Número de WhatsApp: no mostrar el de ejemplo
  const phoneIsReal = !/^57300000000\d$/.test(cfg.whatsapp);
  $$("[data-phone]").forEach((el) => { el.textContent = phoneIsReal ? cfg.telefono : "Respondemos por chat"; });

  // Cómo llegar (Google Maps)
  $$("[data-directions]").forEach((el) => {
    el.href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(cfg.ubicacion || cfg.mapa);
  });

  // Abierto / cerrado según la hora de Bogotá
  (function openStatus() {
    const h = cfg.horas; const box = $("[data-status]");
    if (!h || !box) return;
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Bogota", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date()).map((p) => [p.type, p.value]));
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
    const now = +parts.hour * 60 + +parts.minute;
    const toMin = (t) => { const [a, b] = t.split(":").map(Number); return a * 60 + b; };
    const fmt = (t) => { const [a, b] = t.split(":").map(Number); const ap = a < 12 ? "a.m." : "p.m."; return `${a % 12 || 12}:${String(b).padStart(2, "0")} ${ap}`; };
    const names = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
    const openDay = (d) => h.dias.includes(d);
    let text, open = false;
    if (openDay(day) && now >= toMin(h.abre) && now < toMin(h.cierra)) {
      open = true;
      const left = toMin(h.cierra) - now;
      text = left <= 60 ? `Abierto · cierra pronto (${fmt(h.cierra)})` : `Abierto ahora · hasta las ${fmt(h.cierra)}`;
    } else {
      let d = day, add = 0;
      if (openDay(day) && now < toMin(h.abre)) add = 0;
      else { do { d = (d + 1) % 7; add++; } while (!openDay(d) && add < 7); }
      const when = add === 0 ? "hoy" : add === 1 ? "mañana" : "el " + names[d];
      text = `Cerrado · abrimos ${when} a las ${fmt(h.abre)}`;
    }
    box.classList.toggle("is-open", open);
    $("[data-status-text]", box).textContent = text;
    box.hidden = false;
  })();
  const map = $("[data-map]");
  if (map) map.src = cfg.mapaEmbed || "https://www.google.com/maps?q=" + encodeURIComponent(cfg.mapa) + "&output=embed";
  $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- Portada: jardín de noche ---------- */
  const rng = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const small = () => window.innerWidth < 700;

  // Luces desenfocadas
  (function bokeh() {
    const wrap = $(".scene__bokeh"); const r = rng(7);
    const colors = ["rgba(240,170,200,.9)", "rgba(190,160,235,.9)", "rgba(243,226,182,.9)", "rgba(228,138,160,.9)"];
    let html = "";
    for (let i = 0; i < 12; i++) {
      const s = 60 + r() * 220;
      html += `<span class="bokeh" style="width:${s}px;height:${s}px;left:${r() * 100}%;top:${r() * 85}%;--c:${colors[i % 4]};--b:${18 + r() * 30}px;--o:${.12 + r() * .22};--d:${10 + r() * 12}s;--x:${(r() - .5) * 80}px;--y:${(r() - .5) * 60}px"></span>`;
    }
    wrap.innerHTML = html;
  })();

  // Luciérnagas
  (function fireflies() {
    const wrap = $(".scene__fireflies"); const r = rng(21); const n = small() ? 26 : 48;
    let html = "";
    for (let i = 0; i < n; i++) {
      html += `<span class="firefly" style="left:${r() * 100}%;top:${20 + r() * 75}%;--s:${2 + r() * 2.5}px;--t:${2 + r() * 3}s;--d:${7 + r() * 9}s;--delay:${-r() * 6}s;--x:${(r() - .5) * 90}px;--y:${-20 - r() * 60}px"></span>`;
    }
    wrap.innerHTML = html;
  })();

  // Pradera de flores (se dibuja al tamaño real de la pantalla)
  function meadow(svg, front) {
    const W = svg.clientWidth, H = svg.clientHeight;
    if (!W || !H) return;
    const r = rng(front ? 3 : 11);
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const id = front ? "f" : "b";
    let out = `<defs>
      <radialGradient id="${id}rose"><stop offset="0" stop-color="${front ? "#ffd3e2" : "#8a4d78"}"/><stop offset="1" stop-color="${front ? "#c2588a" : "#4b2547"}"/></radialGradient>
      <radialGradient id="${id}lila"><stop offset="0" stop-color="${front ? "#e6dbff" : "#6f5b95"}"/><stop offset="1" stop-color="${front ? "#8c6bc0" : "#382a52"}"/></radialGradient>
      <linearGradient id="${id}stem" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${front ? "#14201a" : "#1a1420"}"/><stop offset="1" stop-color="${front ? "#4f7a58" : "#3a3346"}"/></linearGradient>
    </defs>`;
    const stem = `url(#${id}stem)`;
    const edgeOf = (x) => Math.abs(x - W / 2) / (W / 2);
    const tall = (x) => H * (0.18 + 0.78 * Math.pow(edgeOf(x), 1.6));

    // hierba
    for (let x = -10; x < W + 10; x += front ? 7 : 9) {
      const h = (20 + r() * 50) * (0.6 + edgeOf(x));
      const bend = (r() - .5) * 40;
      out += `<path d="M${x} ${H} Q${x + bend * .3} ${H - h * .6} ${x + bend} ${H - h}" stroke="${stem}" stroke-width="${1 + r() * 1.5}" fill="none" stroke-linecap="round"/>`;
    }
    // flores
    const n = Math.round(W / (front ? 34 : 26));
    for (let i = 0; i < n; i++) {
      const x = r() * W; const h = tall(x) * (0.55 + r() * 0.45);
      const tx = x + (r() - .5) * 40, ty = H - h;
      out += `<path d="M${x} ${H} Q${x + (tx - x) * .2} ${H - h * .5} ${tx} ${ty}" stroke="${stem}" stroke-width="${front ? 1.8 : 1.4}" fill="none"/>`;
      if (r() > .5) out += `<path d="M${(x + tx) / 2} ${H - h * .45} q${14 + r() * 10} ${-10 - r() * 8} ${26 + r() * 10} -4" stroke="${stem}" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8"/>`;
      const s = (front ? 9 : 7) + r() * (front ? 9 : 6) * (0.5 + edgeOf(x));
      const kind = r();
      const fill = r() > .35 ? `url(#${id}rose)` : `url(#${id}lila)`;
      if (kind < .45) {
        let spikes = "";
        for (let k = 0; k < 14; k++) {
          const a = Math.PI * (k / 13) + Math.PI;
          spikes += `<line x1="${tx}" y1="${ty}" x2="${tx + Math.cos(a) * s * 1.5}" y2="${ty + Math.sin(a) * s * 1.5}"/>`;
        }
        out += `<g stroke="${front ? "#e9a2c2" : "#6d3b62"}" stroke-width="1.2" stroke-linecap="round" opacity=".9">${spikes}</g><circle cx="${tx}" cy="${ty}" r="${s * .8}" fill="${fill}"/>`;
      } else if (kind < .8) {
        let petals = "";
        const p = 6 + Math.floor(r() * 3), rot = r() * 60;
        for (let k = 0; k < p; k++) petals += `<ellipse cx="${tx}" cy="${ty - s * .7}" rx="${s * .42}" ry="${s * .78}" transform="rotate(${rot + k * 360 / p} ${tx} ${ty})"/>`;
        out += `<g fill="${fill}">${petals}</g><circle cx="${tx}" cy="${ty}" r="${s * .3}" fill="${front ? "#f3d58f" : "#6e5a3a"}"/>`;
      } else {
        out += `<ellipse cx="${tx}" cy="${ty}" rx="${s * .45}" ry="${s * .8}" fill="${fill}" transform="rotate(${(r() - .5) * 30} ${tx} ${ty})"/>`;
      }
    }
    svg.innerHTML = out;
  }
  const meadows = [[$(".scene__meadow--back"), false], [$(".scene__meadow--front"), true]];
  let lastW = 0;
  const meadowObs = new ResizeObserver(() => {
    if (Math.abs(window.innerWidth - lastW) < 30) return;
    lastW = window.innerWidth;
    meadows.forEach(([svg, f]) => meadow(svg, f));
  });
  meadowObs.observe($(".hero"));

  // Mariposas
  (function butterflies() {
    const wrap = $(".scene__butterflies");
    const list = [
      { path: "fly-a", s: 34, d: 22, delay: -4, o: .95, rose: true },
      { path: "fly-b", s: 26, d: 28, delay: -15, o: .8 },
      { path: "fly-a", s: 20, d: 30, delay: -20, o: .6 },
      { path: "hover-a", s: 40, d: 9, x0: "8vw", y0: "30vh", o: .9, rose: true },
      { path: "hover-a", s: 30, d: 11, delay: -3, x0: "84vw", y0: "58vh", o: .85 },
      { path: "hover-a", s: 22, d: 8, delay: -5, x0: "90vw", y0: "18vh", o: .7, rose: true }
    ];
    wrap.innerHTML = list.map((b) => `<span class="butterfly" style="--path:${b.path};--s:${small() ? b.s * .75 : b.s}px;--d:${b.d}s;--delay:${b.delay || 0}s;--o:${b.o};--x0:${b.x0 || 0};--y0:${b.y0 || 0}">${b.rose ? butterflySVG("#f3b4c8", "#c0506a") : butterflySVG("#f3e2b6", "#c9a24f")}</span>`).join("");
  })();

  // Barra flotante más sólida al bajar
  const header = $(".header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Catálogo ---------- */
  const grid = $("#product-grid");

  function renderProducts(filter = "todos") {
    const list = cfg.productos.filter((p) => filter === "todos" || p.categoria === filter);
    grid.innerHTML = list.map((p, i) => `
      <article class="card" style="animation-delay:${i * 40}ms">
        <div class="card__media card__media--${p.categoria}">
          ${p.foto ? `<img src="${p.foto}" alt="${p.nombre}" loading="lazy">` : illus[p.categoria] || illus.ramos || ""}
          <span class="card__tag">${catLabel[p.categoria] || ""}</span>
        </div>
        <div class="card__body">
          <h3 class="card__title">${p.nombre}</h3>
          <p class="card__desc">${p.descripcion}</p>
          <div class="card__foot">
            ${p.precio != null
              ? `<span class="card__price">${priceText(p)}${p.unidad ? `<small>${p.unidad}</small>` : ""}</span>`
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
    let total = 0, totalMax = 0, hasAsk = false, desde = false;

    $("#cart-items").innerHTML = ids.map((id) => {
      const p = byId(id);
      if (p.desde) desde = true;
      if (p.precio != null) { total += p.precio * cart[id]; totalMax += max(p) * cart[id]; } else hasAsk = true;
      return `<li class="cart-item">
        <span class="cart-item__name">${p.nombre}</span>
        <span class="cart-item__qty">
          <button data-dec="${id}" aria-label="Quitar uno">−</button>${cart[id]}<button data-inc="${id}" aria-label="Agregar uno">+</button>
        </span>
        <span class="cart-item__price">${p.precio != null ? priceText(p, cart[id]) : "Precio a consultar"}</span>
      </li>`;
    }).join("");

    $("#cart-empty").hidden = ids.length > 0;
    $("#cart-total").textContent = desde ? `Desde ${money(total)}` + (hasAsk ? " +" : "") : (totalMax > total ? `${money(total)} – ${money(totalMax)}` : money(total)) + (hasAsk ? " +" : "");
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
    let total = 0, totalMax = 0, desde = false;
    const lines = ids.map((id) => {
      const p = byId(id);
      if (p.desde) desde = true;
      if (p.precio != null) { total += p.precio * cart[id]; totalMax += max(p) * cart[id]; }
      return `• ${cart[id]} x ${p.nombre}${p.precio != null ? ` (${priceText(p, cart[id])})` : " (precio a consultar)"}`;
    });
    const note = $("#cart-note").value.trim();
    const msg = [
      "Hola Monarca 🦋, quiero hacer este pedido:",
      "",
      ...lines,
      "",
      `Total estimado: ${desde ? `desde ${money(total)}` : totalMax > total ? `${money(total)} – ${money(totalMax)}` : money(total)} (sin envío)`,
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
  document.addEventListener("click", (e) => { if (!e.target.closest(".header")) closeNav(); });

  renderProducts();
  renderCart();
})();
