/* =========================================================================
   Store application — you normally don't need to edit this file.
   ========================================================================= */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem("shop_" + k)) ?? d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem("shop_" + k, JSON.stringify(v)); } catch { /* storage disabled */ } }
  };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- Language & currency ---------------- */
  const LANG_CODES = CONFIG.languages.map(l => l.code);
  /* Visitor's country from the browser locale, e.g. "de-CH" → "CH" (simplified Chinese without region → CN) */
  function browserCountry() {
    for (const l of navigator.languages || [navigator.language || ""]) {
      const parts = l.split("-");
      const r = parts.find((x, i) => i > 0 && /^[A-Za-z]{2}$/.test(x));
      if (r) return r.toUpperCase();
    }
    const fallback = { ja: "JP", ko: "KR", zh: "CN", hi: "IN", tr: "TR", ru: "RU", it: "IT", de: "DE", fr: "FR", pt: "BR", fa: "AF" };
    return fallback[(navigator.language || "").slice(0, 2)] || "";
  }

  /* Shipping region of a country */
  const COUNTRY_REGION = {};
  for (const [zone, codes] of Object.entries(REGIONS)) codes.split(" ").forEach(c => (COUNTRY_REGION[c] = zone));
  const regionOf = code => COUNTRY_REGION[code] || "africa";
  const zoneOf = code => CONFIG.shippingZones[regionOf(code)] || CONFIG.shippingZones.europe;
  const shipsTo = code => zoneOf(code).enabled !== false;
  const lowestFreeOver = () => Math.min(...Object.values(CONFIG.shippingZones).filter(z => z.enabled !== false).map(z => z.freeOver));

  function detectLang() {
    const saved = store.get("lang");
    if (LANG_CODES.includes(saved)) return saved;
    for (const l of navigator.languages || [navigator.language || "en"]) {
      const code = l.slice(0, 2).toLowerCase();
      if (LANG_CODES.includes(code)) return code;
    }
    return LANG_CODES[0];
  }
  function detectCurrency() {
    const saved = store.get("currency");
    if (CONFIG.currencies[saved]) return saved;
    const c = COUNTRY_CURRENCY[browserCountry()];
    return CONFIG.currencies[c] ? c : CONFIG.baseCurrency;
  }

  const state = {
    lang: detectLang(),
    currency: detectCurrency(),
    category: "all",
    search: "",
    sort: "default",
    maxPrice: Infinity,
    inStockOnly: false,
    showFavs: false,
    cart: store.get("cart", []),
    favs: store.get("favs", [])
  };

  const dict = () => I18N[state.lang] || I18N.en;
  function t(key, vars = {}) {
    let s = dict()[key] ?? I18N.en[key] ?? key;
    for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
    return s;
  }
  const LOCALES = { fa: "fa-AF", zh: "zh-CN", pt: "pt-BR", hi: "hi-IN" };
  const locale = () => {
    // Prefer the visitor's full browser locale for the chosen language (e.g. es-MX, pt-PT, en-GB)
    const nav = (navigator.languages || [navigator.language || ""]).find(l => l.toLowerCase().startsWith(state.lang + "-"));
    return nav || LOCALES[state.lang] || state.lang;
  };
  const num = n => new Intl.NumberFormat(locale()).format(n);
  const tr = obj => (typeof obj === "string" ? obj : obj?.[state.lang] || obj?.en || "");
  const colorName = key => dict().colors?.[key] || I18N.en.colors[key] || key;
  const catName = key => t("cat_" + key);

  function convert(amountBase) { return amountBase * (CONFIG.currencies[state.currency] || 1); }
  function money(amountBase) {
    try {
      return new Intl.NumberFormat(locale(), { style: "currency", currency: state.currency, currencyDisplay: "narrowSymbol" }).format(convert(amountBase));
    } catch {
      return `${convert(amountBase).toFixed(2)} ${state.currency}`;
    }
  }
  function countryName(code) {
    try { return new Intl.DisplayNames([locale()], { type: "region" }).of(code); } catch { return code; }
  }

  /* ---------------- Helpers ---------------- */
  const productById = id => PRODUCTS.find(p => p.id === id);
  const discount = p => (p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);
  const coverHTML = (p, colorKey, img) => {
    const src = img || p.images?.[0];
    return src ? `<img src="${esc(src)}" alt="${esc(tr(p.name))}" loading="lazy">` : clothingSVG(p.type, COLORS[colorKey || p.colors[0]]);
  };
  const waLink = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  const mailLink = (subject, body) => `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const persist = () => { store.set("cart", state.cart); store.set("favs", state.favs); };
  const ICON_HEART = `<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.5-9.3-9C1.2 8.6 3.3 5 6.8 5c2 0 3.4 1.1 4.2 2.4h2C13.8 6.1 15.2 5 17.2 5c3.5 0 5.6 3.6 4.1 7-2.3 4.5-9.3 9-9.3 9z"/></svg>`;

  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  /* ---------------- Static texts ---------------- */
  function applyLanguage() {
    const langInfo = CONFIG.languages.find(l => l.code === state.lang);
    document.documentElement.lang = state.lang;
    document.documentElement.dir = langInfo?.dir || "ltr";
    $$("[data-i18n]").forEach(el => (el.textContent = t(el.dataset.i18n)));
    $$("[data-i18n-ph]").forEach(el => (el.placeholder = t(el.dataset.i18nPh)));
    document.title = `${CONFIG.storeName} — ${t("hero_title")}`;
    $("#announce").textContent = t("announce", { amount: money(currentZone().freeOver) });
    $("#copyright").textContent = `© ${new Date().getFullYear()} ${CONFIG.storeName}. ${t("rights")}`;
  }

  function fillStoreInfo() {
    $("#logo").textContent = CONFIG.storeName;
    $("#footerLogo").textContent = CONFIG.storeName;
    $("#statProducts").textContent = PRODUCTS.length + "+";
    $("#waFloat").href = waLink("Hello!");
    $("#heroArt").innerHTML = PRODUCTS.slice(0, 6).map(p => `<div>${coverHTML(p)}</div>`).join("");
    const s = CONFIG.social;
    $("#socials").innerHTML = Object.entries(s).map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${k[0].toUpperCase() + k.slice(1)}</a>`).join("");
    $("#langSelect").innerHTML = CONFIG.languages.map(l => `<option value="${l.code}">${l.name}</option>`).join("");
    $("#currencySelect").innerHTML = Object.keys(CONFIG.currencies).map(c => `<option value="${c}">${c}</option>`).join("");
    $("#langSelect").value = state.lang;
    $("#currencySelect").value = state.currency;
  }

  function renderContact() {
    $("#contactList").innerHTML = `
      <li><span>${t("c_email")}</span><a href="mailto:${esc(CONFIG.email)}" dir="ltr">${esc(CONFIG.email)}</a></li>
      <li><span>${t("c_phone")}</span><a href="tel:${esc(CONFIG.phone.replace(/\s/g, ""))}" dir="ltr">${esc(CONFIG.phone)}</a></li>
      <li><span>${t("c_whatsapp")}</span><a href="${waLink("Hello!")}" target="_blank" rel="noopener" dir="ltr">+${esc(CONFIG.whatsapp)}</a></li>
      <li><span>${t("c_address")}</span><b>${esc(CONFIG.address)}</b></li>
      <li><span>${t("c_hours")}</span><b>${esc(CONFIG.hours)}</b></li>`;
  }

  function renderFAQ() {
    $("#faqList").innerHTML = [1, 2, 3, 4, 5].map(i => `<details><summary>${t("q" + i)}</summary><p>${t("a" + i)}</p></details>`).join("");
  }

  /* ---------------- Categories ---------------- */
  function renderCategories() {
    const art = { men: ["shirt", "blue"], women: ["dress", "red"], kids: ["tshirt", "yellow"], shoes: ["shoes", "brown"], accessories: ["bag", "beige"] };
    $("#catCards").innerHTML = CATEGORIES.filter(c => c !== "all").map(c => {
      const n = PRODUCTS.filter(p => p.category === c).length;
      return `<button class="cat-card" data-cat="${c}">${clothingSVG(art[c][0], COLORS[art[c][1]])}<b>${catName(c)}</b><small>${t("items_count", { n: num(n) })}</small></button>`;
    }).join("");
    $("#chips").innerHTML = [...CATEGORIES, "sale"].map(c =>
      `<button class="chip ${state.category === c && !state.showFavs ? "active" : ""}" data-cat="${c}">${catName(c)}</button>`).join("");
    $("#footerCats").innerHTML = CATEGORIES.filter(c => c !== "all").map(c => `<li><button class="link" data-cat="${c}">${catName(c)}</button></li>`).join("")
      + `<li><button class="link" data-cat="sale">${catName("sale")}</button></li>`;
  }

  function setCategory(cat) {
    state.category = cat;
    state.showFavs = false;
    renderCategories();
    renderGrid();
  }

  /* ---------------- Product grid ---------------- */
  function filteredProducts() {
    const q = state.search.toLowerCase();
    let list = PRODUCTS.filter(p => {
      if (state.showFavs) return state.favs.includes(p.id);
      if (state.category === "sale" && !discount(p)) return false;
      if (!["all", "sale"].includes(state.category) && p.category !== state.category) return false;
      if (q) {
        const hay = [...Object.values(p.name), ...Object.values(p.description), catName(p.category)].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (p.price > state.maxPrice) return false;
      if (state.inStockOnly && p.stock <= 0) return false;
      return true;
    });
    const sorters = {
      new: (a, b) => b.isNew - a.isNew || b.id - a.id,
      low: (a, b) => a.price - b.price,
      high: (a, b) => b.price - a.price,
      discount: (a, b) => discount(b) - discount(a)
    };
    if (sorters[state.sort]) list = [...list].sort(sorters[state.sort]);
    return list;
  }

  function productCard(p) {
    const d = discount(p);
    const fav = state.favs.includes(p.id);
    const out = p.stock <= 0;
    return `<article class="product">
      <div class="product-img" data-open="${p.id}">
        ${coverHTML(p)}
        <div class="tags">
          ${out ? `<span class="tag out">${t("sold_out")}</span>` : ""}
          ${!out && d ? `<span class="tag sale">${t("off", { n: num(d) })}</span>` : ""}
          ${p.isNew ? `<span class="tag new">${t("new")}</span>` : ""}
        </div>
        <button class="fav ${fav ? "on" : ""}" data-fav="${p.id}" aria-label="${t("wishlist")}">${ICON_HEART}</button>
        ${out ? "" : `<button class="btn btn-dark quick-add" data-open="${p.id}">${t("choose")}</button>`}
      </div>
      <div class="product-info">
        <h3 data-open="${p.id}">${esc(tr(p.name))}</h3>
      </div>
      <div class="swatches">${p.colors.map(c => `<span class="swatch" style="background:${COLORS[c]}" title="${esc(colorName(c))}"></span>`).join("")}</div>
      <div class="price"><b class="${d ? "now-sale" : ""}">${money(p.price)}</b>${d ? `<del>${money(p.oldPrice)}</del>` : ""}</div>
    </article>`;
  }

  function renderGrid() {
    const list = filteredProducts();
    $("#grid").innerHTML = list.length ? list.map(productCard).join("") : `<div class="empty">${t("no_results")}</div>`;
    $("#resultCount").textContent = state.showFavs ? t("favorites_count", { n: num(list.length) }) : t("results", { n: num(list.length) });
  }

  function setupPriceRange() {
    const max = Math.ceil(Math.max(...PRODUCTS.map(p => p.price)));
    const range = $("#priceRange");
    range.max = max;
    if (!isFinite(state.maxPrice)) { state.maxPrice = max; range.value = max; }
    $("#priceLabel").textContent = money(+range.value);
  }

  /* ---------------- Product detail ---------------- */
  function openProduct(id) {
    const p = productById(id);
    if (!p) return;
    const sel = { color: p.colors[0], size: p.sizes.length === 1 ? p.sizes[0] : null, qty: 1, img: p.images?.[0] };
    const d = discount(p);
    const stock = p.stock <= 0 ? `<span class="stock-out">● ${t("out_of_stock")}</span>`
      : p.stock < 10 ? `<span class="stock-low">● ${t("low_stock", { n: num(p.stock) })}</span>`
      : `<span class="stock-ok">● ${t("in_stock")}</span>`;
    const body = $("#productBody");
    body.innerHTML = `
      <div>
        <div class="gallery-main" id="galleryMain">${coverHTML(p, sel.color, sel.img)}</div>
        ${p.images?.length > 1 ? `<div class="thumbs">${p.images.map((src, i) => `<img src="${esc(src)}" data-img="${esc(src)}" class="${i === 0 ? "active" : ""}" alt="">`).join("")}</div>` : ""}
      </div>
      <div class="detail">
        <span class="eyebrow">${catName(p.category)}</span>
        <h2>${esc(tr(p.name))}</h2>
        <div class="price"><b class="${d ? "now-sale" : ""}">${money(p.price)}</b>${d ? `<del>${money(p.oldPrice)}</del> <span class="tag sale">${t("off", { n: num(d) })}</span>` : ""}</div>
        <p class="muted">${esc(tr(p.description))}</p>
        <div>${stock}</div>
        <div class="option-title"><span>${t("color")}: <span id="selColor">${esc(colorName(sel.color))}</span></span></div>
        <div class="options">${p.colors.map((c, i) => `<button class="color-opt ${i === 0 ? "active" : ""}" data-color="${c}" style="background:${COLORS[c]}" aria-label="${esc(colorName(c))}" title="${esc(colorName(c))}"></button>`).join("")}</div>
        <div class="option-title"><span>${t("size")}</span><button class="link" data-sizeguide style="text-decoration:underline">${t("size_guide")}</button></div>
        <div class="options">${p.sizes.map(s => `<button class="opt ${sel.size === s ? "active" : ""}" data-size="${esc(s)}">${esc(s)}</button>`).join("")}</div>
        <div class="option-title"><span>${t("qty")}</span></div>
        <div class="qty"><button data-q="-1" aria-label="-">−</button><span id="qtyVal">${num(1)}</span><button data-q="1" aria-label="+">+</button></div>
        <div class="actions">
          <button class="btn btn-dark" id="addToCart" ${p.stock <= 0 ? "disabled" : ""}>${p.stock <= 0 ? t("sold_out") : t("add_to_cart")}</button>
          <button class="btn btn-outline ${state.favs.includes(p.id) ? "on" : ""}" data-fav="${p.id}" aria-label="${t("wishlist")}">${ICON_HEART}</button>
        </div>
        <a class="btn btn-wa btn-block" style="margin-top:10px" target="_blank" rel="noopener"
           href="${waLink(`${tr(p.name)} (${t("sku")} ${p.id})`)}">${t("ask_whatsapp")}</a>
        <ul class="perks">
          <li>✓ ${t("f_ship_t")} — ${t("f_ship_d")}</li>
          <li>✓ ${t("f_ret_t")} — ${t("f_ret_d")}</li>
          <li>✓ ${t("f_pay_t")} — ${t("f_pay_d")}</li>
          <li class="sku">${t("sku")}: ${String(p.id).padStart(5, "0")}</li>
        </ul>
      </div>`;

    body.onclick = e => {
      const b = e.target.closest("button, img[data-img]");
      if (!b) return;
      if (b.dataset.color) {
        sel.color = b.dataset.color;
        $$(".color-opt", body).forEach(x => x.classList.toggle("active", x === b));
        $("#selColor").textContent = colorName(sel.color);
        if (!sel.img) $("#galleryMain").innerHTML = coverHTML(p, sel.color);
      } else if (b.dataset.img) {
        sel.img = b.dataset.img;
        $$(".thumbs img", body).forEach(x => x.classList.toggle("active", x === b));
        $("#galleryMain").innerHTML = coverHTML(p, sel.color, sel.img);
      } else if (b.dataset.size) {
        sel.size = b.dataset.size;
        $$(".opt", body).forEach(x => x.classList.toggle("active", x === b));
      } else if (b.dataset.q) {
        sel.qty = Math.min(Math.max(1, sel.qty + +b.dataset.q), Math.max(1, p.stock));
        $("#qtyVal").textContent = num(sel.qty);
      } else if (b.id === "addToCart") {
        if (!sel.size) return toast(t("select_size"));
        if (addToCart(p, sel)) { closeModals(); openCart(); }
      }
    };
    showModal("#productModal");
  }

  /* ---------------- Modals ---------------- */
  let lastFocus = null;
  function showModal(sel) {
    lastFocus = document.activeElement;
    $(sel).hidden = false;
    document.body.style.overflow = "hidden";
    $(sel + " .close")?.focus();
  }
  function closeModals() {
    $$(".modal").forEach(m => (m.hidden = true));
    if (!$("#cartDrawer").classList.contains("open")) document.body.style.overflow = "";
    lastFocus?.focus?.();
  }
  function openInfo(html, narrow = true) {
    $("#infoBody").innerHTML = html;
    $("#infoBox").classList.toggle("narrow", narrow);
    showModal("#infoModal");
  }
  function openPolicy(key) {
    let extra = "";
    if (key === "shipping") {
      const zones = Object.entries(CONFIG.shippingZones).filter(([, z]) => z.enabled !== false);
      extra = `<h3>${t("ship_rates")}</h3><table class="size-table">
        <tr><th>${t("region")}</th><th>${t("ship_standard").split("·")[0]}</th><th>${t("ship_express").split("·")[0]}</th><th>${t("free")}</th></tr>
        ${zones.map(([k, z]) => `<tr><td>${t("zone_" + k)}</td><td>${money(z.standard)}</td><td>${money(z.express)}</td><td>≥ ${money(z.freeOver)}</td></tr>`).join("")}
      </table>`;
    }
    openInfo(`<div class="policy"><h2>${t("p_" + key)}</h2><p>${t("p_" + key + "_body")}</p>${extra}</div>`);
  }
  function openSizeGuide() {
    const rows = [["XS", "2", "6", "34", "80–84", "62–66"], ["S", "4–6", "8–10", "36–38", "86–90", "68–72"], ["M", "8–10", "12–14", "40–42", "92–96", "74–78"],
      ["L", "12–14", "16–18", "44–46", "98–104", "80–86"], ["XL", "16–18", "20–22", "48–50", "106–112", "88–94"], ["XXL", "20–22", "24–26", "52–54", "114–120", "96–102"]];
    openInfo(`<div class="policy"><h2>${t("size_guide")}</h2>
      <table class="size-table"><tr><th>${t("sg_size")}</th><th>${t("sg_us")}</th><th>${t("sg_uk")}</th><th>${t("sg_eu")}</th><th>${t("sg_chest")}</th><th>${t("sg_waist")}</th></tr>
      ${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`);
  }

  /* ---------------- Cart ---------------- */
  function qtyInCart(id) { return state.cart.filter(i => i.id === id).reduce((s, i) => s + i.qty, 0); }
  function addToCart(p, sel) {
    if (qtyInCart(p.id) + sel.qty > p.stock) { toast(t("only_n", { n: num(p.stock) })); return false; }
    const key = `${p.id}|${sel.size}|${sel.color}`;
    const line = state.cart.find(i => i.key === key);
    if (line) line.qty += sel.qty;
    else state.cart.push({ key, id: p.id, size: sel.size, color: sel.color, qty: sel.qty });
    persist();
    updateBadges();
    toast(t("added"));
    return true;
  }
  function changeQty(key, delta) {
    const line = state.cart.find(i => i.key === key);
    if (!line) return;
    const p = productById(line.id);
    if (delta > 0 && qtyInCart(line.id) >= p.stock) return toast(t("only_n", { n: num(p.stock) }));
    line.qty += delta;
    if (line.qty <= 0) state.cart = state.cart.filter(i => i.key !== key);
    persist(); updateBadges(); renderCart();
  }
  /* Destination used before checkout: saved customer country, else the visitor's country */
  function currentCountry() {
    const saved = store.get("customer", {}).country;
    const c = saved || browserCountry();
    return COUNTRY_CODES.includes(c) && shipsTo(c) ? c : "";
  }
  function currentZone() {
    const c = currentCountry();
    return c ? zoneOf(c) : { ...CONFIG.shippingZones.europe, freeOver: lowestFreeOver() };
  }
  function totals(method = "standard", country = currentCountry()) {
    const zone = country ? zoneOf(country) : currentZone();
    const subtotal = state.cart.reduce((s, i) => s + (productById(i.id)?.price || 0) * i.qty, 0);
    let shipping = 0;
    if (subtotal > 0) {
      shipping = method === "express" ? zone.express : (subtotal >= zone.freeOver ? 0 : zone.standard);
    }
    return { subtotal, shipping, total: subtotal + shipping };
  }
  function updateBadges() {
    const n = state.cart.reduce((s, i) => s + i.qty, 0);
    const setBadge = (el, v) => { el.textContent = num(v); v ? el.removeAttribute("data-zero") : el.setAttribute("data-zero", ""); };
    setBadge($("#cartCount"), n);
    setBadge($("#favCount"), state.favs.length);
  }
  function renderCart() {
    state.cart = state.cart.filter(i => productById(i.id));
    if (!state.cart.length) {
      $("#cartItems").innerHTML = `<div class="empty">${t("cart_empty")}</div>`;
      $("#cartFoot").innerHTML = `<button class="btn btn-dark btn-block" id="continueBtn">${t("continue_shopping")}</button>`;
      return;
    }
    $("#cartItems").innerHTML = state.cart.map(i => {
      const p = productById(i.id);
      return `<div class="cart-item">
        <div class="thumb">${coverHTML(p, i.color)}</div>
        <div><b>${esc(tr(p.name))}</b><small>${t("color")}: ${esc(colorName(i.color))} · ${t("size")}: ${esc(i.size)}</small>
          <div class="qty" style="margin-top:8px"><button data-dec="${esc(i.key)}">−</button><span>${num(i.qty)}</span><button data-inc="${esc(i.key)}">+</button></div></div>
        <div class="end"><b>${money(p.price * i.qty)}</b><button class="remove" data-remove="${esc(i.key)}">${t("remove")}</button></div>
      </div>`;
    }).join("");
    const tt = totals();
    const freeOver = currentZone().freeOver;
    const left = freeOver - tt.subtotal;
    const pct = Math.min(100, (tt.subtotal / freeOver) * 100);
    $("#cartFoot").innerHTML = `
      <div class="hint">${left > 0 ? t("free_ship_left", { amount: money(left) }) : t("free_ship_ok")}</div>
      <div class="progress"><div style="width:${pct}%"></div></div>
      <div class="row"><span>${t("subtotal")}</span><b>${money(tt.subtotal)}</b></div>
      <div class="row"><span>${t("shipping")}</span><span>${tt.shipping ? money(tt.shipping) : t("free")}</span></div>
      <div class="row total"><span>${t("total")}</span><span>${money(tt.total)}</span></div>
      <button class="btn btn-dark btn-block" id="checkoutBtn" style="margin-top:12px">${t("checkout")}</button>`;
  }
  function openCart() {
    renderCart();
    $("#cartDrawer").classList.add("open");
    $("#cartDrawer").setAttribute("aria-hidden", "false");
    $("#overlay").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeCart() {
    $("#cartDrawer").classList.remove("open");
    $("#cartDrawer").setAttribute("aria-hidden", "true");
    $("#overlay").hidden = true;
    document.body.style.overflow = "";
  }

  /* ---------------- Checkout ---------------- */
  function guessCountry() { return currentCountry(); }
  function openCheckout() {
    if (!state.cart.length) return;
    const c = store.get("customer", {});
    const country = c.country || guessCountry();
    const countries = COUNTRY_CODES.filter(shipsTo).map(code => [code, countryName(code)]).sort((a, b) => a[1].localeCompare(b[1], locale()));
    closeCart();
    openInfo(`
      <form class="checkout" id="orderForm" novalidate>
        <div class="form">
          <h2 style="margin:0">${t("checkout_title")}</h2>
          <fieldset class="fieldset"><legend>${t("contact_info")}</legend>
            <input name="name" required autocomplete="name" placeholder="${t("full_name")} *" value="${esc(c.name)}">
            <div class="form-row">
              <div><input name="email" type="email" required autocomplete="email" placeholder="${t("email")} *" value="${esc(c.email)}"></div>
              <div><input name="phone" type="tel" required autocomplete="tel" dir="ltr" placeholder="${t("phone")} *" value="${esc(c.phone)}"></div>
            </div>
          </fieldset>
          <fieldset class="fieldset"><legend>${t("delivery")}</legend>
            <select name="country" required autocomplete="country">
              <option value="">${t("country")} *</option>
              ${countries.map(([code, name]) => `<option value="${code}" ${code === country ? "selected" : ""}>${esc(name)}</option>`).join("")}
            </select>
            <div class="form-row">
              <div><input name="city" required autocomplete="address-level2" placeholder="${t("city")} *" value="${esc(c.city)}"></div>
              <div><input name="postal" autocomplete="postal-code" placeholder="${t("postal")}" value="${esc(c.postal)}"></div>
            </div>
            <input name="address" required autocomplete="street-address" placeholder="${t("address")} *" value="${esc(c.address)}">
            <label class="radio-card"><span><input type="radio" name="method" value="standard" checked> ${t("ship_standard")}</span><b id="stdPrice"></b></label>
            <label class="radio-card"><span><input type="radio" name="method" value="express"> ${t("ship_express")}</span><b id="expPrice"></b></label>
          </fieldset>
          <fieldset class="fieldset"><legend>${t("payment")}</legend>
            ${CONFIG.payments.map((k, i) => `<label class="radio-card"><span><input type="radio" name="payment" value="${k}" ${i === 0 ? "checked" : ""}> ${t(k)}</span></label>`).join("")}
          </fieldset>
          <textarea name="note" rows="2" placeholder="${t("note")}"></textarea>
          <fieldset class="fieldset"><legend>${t("send_via")}</legend>
            <div class="form-row">
              <label class="radio-card"><span><input type="radio" name="via" value="whatsapp" checked> ${t("via_whatsapp")}</span></label>
              <label class="radio-card"><span><input type="radio" name="via" value="email"> ${t("via_email")}</span></label>
            </div>
          </fieldset>
        </div>
        <aside class="summary">
          <h3>${t("order_summary")}</h3>
          ${state.cart.map(i => {
            const p = productById(i.id);
            return `<div class="summary-item"><span>${esc(tr(p.name))} × ${num(i.qty)}<br><small class="muted">${esc(colorName(i.color))} · ${esc(i.size)}</small></span><b>${money(p.price * i.qty)}</b></div>`;
          }).join("")}
          <div id="sumTotals"></div>
          <button class="btn btn-dark btn-block" type="submit" style="margin-top:14px">${t("place_order")}</button>
        </aside>
      </form>`, false);

    const form = $("#orderForm");
    const refresh = () => {
      const country = form.country.value;
      const zone = country ? zoneOf(country) : currentZone();
      const tt = totals(form.method.value, country);
      $("#stdPrice").textContent = totals("standard", country).shipping ? money(zone.standard) : t("free");
      $("#expPrice").textContent = money(zone.express);
      $("#sumTotals").innerHTML = `
        <div class="row" style="margin-top:10px"><span>${t("subtotal")}</span><span>${money(tt.subtotal)}</span></div>
        <div class="row"><span>${t("shipping")}</span><span>${tt.shipping ? money(tt.shipping) : t("free")}</span></div>
        <div class="row total"><span>${t("total")}</span><span>${money(tt.total)}</span></div>`;
    };
    form.addEventListener("change", refresh);
    form.addEventListener("submit", submitOrder);
    refresh();
  }

  function submitOrder(e) {
    e.preventDefault();
    const form = e.target;
    const invalid = [...form.elements].find(el => el.required && !el.checkValidity());
    if (invalid) { invalid.reportValidity(); invalid.focus(); return; }
    const f = Object.fromEntries(new FormData(form));
    store.set("customer", { name: f.name, email: f.email, phone: f.phone, country: f.country, city: f.city, postal: f.postal, address: f.address });

    const tt = totals(f.method, f.country);
    const orderId = "ORD-" + Date.now().toString(36).toUpperCase().slice(-6);
    // The order message is always written in English + the customer's language is noted, so the store owner can read every order.
    const fmt = n => `${(convert(n)).toFixed(2)} ${state.currency}`;
    const lines = state.cart.map((i, n) => {
      const p = productById(i.id);
      return `${n + 1}. ${p.name.en} (#${p.id}) — ${I18N.en.colors[i.color] || i.color}, ${i.size} × ${i.qty} = ${fmt(p.price * i.qty)}`;
    });
    const msg = [
      `🛍️ NEW ORDER ${orderId}`, "",
      ...lines, "",
      `Subtotal: ${fmt(tt.subtotal)}`,
      `Shipping (${f.method}): ${tt.shipping ? fmt(tt.shipping) : "Free"}`,
      `TOTAL: ${fmt(tt.total)}`, "",
      `Name: ${f.name}`, `Email: ${f.email}`, `Phone: ${f.phone}`,
      `Country: ${new Intl.DisplayNames(["en"], { type: "region" }).of(f.country)}`,
      `City: ${f.city}${f.postal ? " " + f.postal : ""}`, `Address: ${f.address}`,
      `Payment: ${I18N.en[f.payment]}`, `Language: ${state.lang}`,
      f.note ? `Note: ${f.note}` : ""
    ].filter(Boolean).join("\n");

    const link = f.via === "email" ? mailLink(`Order ${orderId}`, msg) : waLink(msg);
    const orders = store.get("orders", []);
    orders.push({ id: orderId, date: new Date().toISOString(), items: state.cart, currency: state.currency, total: tt.total, customer: f });
    store.set("orders", orders);
    if (f.via === "email") location.href = link; else window.open(link, "_blank", "noopener");

    state.cart = [];
    persist(); updateBadges();
    $("#infoBox").classList.add("narrow");
    $("#infoBody").innerHTML = `<div class="success">
      <div class="big">✓</div>
      <h2>${t("order_done")}</h2>
      <p>${t("order_no")}: <b>${orderId}</b></p>
      <p class="muted">${t("order_done_text")}</p>
      <div class="actions" style="justify-content:center">
        <a class="btn ${f.via === "email" ? "btn-dark" : "btn-wa"}" href="${esc(link)}" target="_blank" rel="noopener">${t("open_again")}</a>
        <button class="btn btn-outline" data-close>${t("close")}</button>
      </div></div>`;
  }

  /* ---------------- Events ---------------- */
  function rerenderAll() {
    applyLanguage();
    renderCategories();
    renderContact();
    renderFAQ();
    setupPriceRange();
    renderGrid();
    updateBadges();
    if ($("#cartDrawer").classList.contains("open")) renderCart();
  }

  function bindEvents() {
    document.addEventListener("click", e => {
      const el = e.target.closest("[data-fav],[data-open],[data-cat],[data-close],[data-remove],[data-inc],[data-dec],[data-policy],[data-sizeguide],#checkoutBtn,#continueBtn");
      if (!el) {
        if (e.target.classList.contains("modal")) closeModals();
        return;
      }
      if (el.dataset.fav) {
        e.preventDefault(); e.stopPropagation();
        const id = +el.dataset.fav;
        state.favs = state.favs.includes(id) ? state.favs.filter(x => x !== id) : [...state.favs, id];
        persist(); updateBadges(); renderGrid();
        el.classList.toggle("on", state.favs.includes(id));
        toast(state.favs.includes(id) ? "♥ " + t("wishlist") : "♡ " + t("wishlist"));
        return;
      }
      if (el.dataset.open) return openProduct(+el.dataset.open);
      if (el.dataset.cat) {
        e.preventDefault();
        setCategory(el.dataset.cat);
        $("#nav").classList.remove("open");
        if (!el.classList.contains("chip")) $("#shop").scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (el.dataset.close !== undefined) return closeModals();
      if (el.dataset.remove) { state.cart = state.cart.filter(i => i.key !== el.dataset.remove); persist(); updateBadges(); return renderCart(); }
      if (el.dataset.inc) return changeQty(el.dataset.inc, 1);
      if (el.dataset.dec) return changeQty(el.dataset.dec, -1);
      if (el.dataset.policy) return openPolicy(el.dataset.policy);
      if (el.dataset.sizeguide !== undefined) return openSizeGuide();
      if (el.id === "checkoutBtn") return openCheckout();
      if (el.id === "continueBtn") { closeCart(); $("#shop").scrollIntoView({ behavior: "smooth" }); }
    });

    $("#cartBtn").onclick = openCart;
    $("#closeCart").onclick = closeCart;
    $("#overlay").onclick = closeCart;
    $("#sizeGuideLink").onclick = openSizeGuide;
    $("#searchBtn").onclick = () => { $("#shop").scrollIntoView({ behavior: "smooth" }); setTimeout(() => $("#search").focus(), 400); };
    $("#favBtn").onclick = () => {
      state.showFavs = !state.showFavs;
      renderCategories(); renderGrid();
      $("#shop").scrollIntoView({ behavior: "smooth" });
    };
    $("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
    $$("#nav a").forEach(a => a.addEventListener("click", () => $("#nav").classList.remove("open")));
    document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModals(); closeCart(); } });

    $("#langSelect").onchange = e => { state.lang = e.target.value; store.set("lang", state.lang); rerenderAll(); };
    $("#currencySelect").onchange = e => { state.currency = e.target.value; store.set("currency", state.currency); rerenderAll(); };

    let searchTimer;
    $("#search").addEventListener("input", e => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => { state.search = e.target.value.trim(); renderGrid(); }, 120);
    });
    $("#sort").onchange = e => { state.sort = e.target.value; renderGrid(); };
    $("#priceRange").addEventListener("input", e => {
      state.maxPrice = +e.target.value;
      $("#priceLabel").textContent = money(state.maxPrice);
      renderGrid();
    });
    $("#inStockOnly").onchange = e => { state.inStockOnly = e.target.checked; renderGrid(); };

    $("#contactForm").addEventListener("submit", e => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.target));
      location.href = mailLink(`Message from ${f.name}`, `${f.msg}\n\n— ${f.name} <${f.email}>`);
      e.target.reset();
      toast(t("msg_sent"));
    });
    $("#newsForm").addEventListener("submit", e => {
      e.preventDefault();
      const list = store.get("newsletter", []);
      list.push(e.target.querySelector("input").value);
      store.set("newsletter", list);
      e.target.reset();
      toast(t("subscribed"));
    });
  }

  /* ---------------- Start ---------------- */
  fillStoreInfo();
  bindEvents();
  rerenderAll();
})();
