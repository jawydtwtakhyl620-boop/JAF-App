// ======================================================
//  منطق سایت — معمولاً نیازی به تغییر این فایل نیست
// ======================================================
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fa = n => Number(n).toLocaleString("fa-IR");
const money = n => `${fa(n)} ${STORE.currency}`;
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const state = {
  category: "all",
  search: "",
  sort: "default",
  maxPrice: Math.max(...PRODUCTS.map(p => p.price)),
  inStockOnly: false,
  cart: JSON.parse(localStorage.getItem("jaf_cart") || "[]"),
  favs: JSON.parse(localStorage.getItem("jaf_favs") || "[]"),
  showFavs: false
};
const save = () => {
  localStorage.setItem("jaf_cart", JSON.stringify(state.cart));
  localStorage.setItem("jaf_favs", JSON.stringify(state.favs));
};
const findProduct = id => PRODUCTS.find(p => p.id === id);
const discount = p => (p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);
const imageHTML = (p, colorHex) =>
  p.image ? `<img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" loading="lazy">` : clothingSVG(p.type, colorHex || p.colors[0]?.hex);

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 2200);
}
const waLink = text => `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`;

// ---------- معلومات فروشگاه ----------
function fillStoreInfo() {
  document.title = STORE.fullName;
  $("#logo").textContent = STORE.name;
  $("#heroTitle").textContent = STORE.fullName;
  $("#heroSlogan").textContent = STORE.slogan;
  $("#footerSlogan").textContent = STORE.slogan;
  $$(".store-name").forEach(e => (e.textContent = STORE.fullName));
  $("#topbar").textContent = `ارسال رایگان برای خریدهای بالای ${money(STORE.freeShippingFrom)} | تماس: \u2066${STORE.phone}\u2069`;
  $("#shipText").textContent = `رایگان بالای ${money(STORE.freeShippingFrom)}`;
  $("#copyright").textContent = `© ${fa(new Date().getFullYear())} ${STORE.fullName} — تمام حقوق محفوظ است`;
  $("#waFloat").href = waLink("سلام، سوال داشتم.");
  $("#contactList").innerHTML = `
    <li>📞 تلفن: <a href="tel:${STORE.phone.replace(/\s/g, "")}" dir="ltr">${STORE.phone}</a></li>
    <li>💬 واتساپ: <a href="${waLink("سلام")}" target="_blank" dir="ltr">+${STORE.whatsapp}</a></li>
    <li>✉️ ایمیل: <a href="mailto:${STORE.email}">${STORE.email}</a></li>
    <li>📍 آدرس: ${STORE.address}</li>
    <li>🕘 ساعات کاری: ${STORE.workHours}</li>`;
  $("#socials").innerHTML = `<a href="${STORE.instagram}" target="_blank">Instagram</a><a href="${STORE.facebook}" target="_blank">Facebook</a><a href="${waLink("سلام")}" target="_blank">WhatsApp</a>`;
  $("#heroArt").innerHTML = PRODUCTS.slice(0, 6).map(p => `<div>${imageHTML(p)}</div>`).join("");
}

// ---------- دسته‌بندی ----------
function renderCategories() {
  const typeFor = { men: "shirt", women: "dress", kids: "tshirt", shoes: "shoes", accessories: "bag" };
  const colorFor = { men: "#3b5b8c", women: "#b3263a", kids: "#f2c94c", shoes: "#5a3a22", accessories: "#d4a017" };
  $("#catCards").innerHTML = CATEGORIES.filter(c => c.id !== "all").map(c => {
    const count = PRODUCTS.filter(p => p.category === c.id).length;
    return `<div class="cat-card" data-cat="${c.id}">${clothingSVG(typeFor[c.id], colorFor[c.id])}<b>${c.name}</b><small>${fa(count)} مدل</small></div>`;
  }).join("");
  const chips = [...CATEGORIES, { id: "sale", name: "🔥 تخفیف‌دار" }];
  $("#chips").innerHTML = chips.map(c => `<button class="chip" data-cat="${c.id}">${c.name}</button>`).join("");
}
function setCategory(cat) {
  state.category = cat;
  state.showFavs = false;
  $$(".chip").forEach(ch => ch.classList.toggle("active", ch.dataset.cat === cat));
  renderGrid();
}

// ---------- لیست محصولات ----------
function filtered() {
  let list = PRODUCTS.filter(p => {
    if (state.showFavs) return state.favs.includes(p.id);
    if (state.category === "sale" && !discount(p)) return false;
    if (!["all", "sale"].includes(state.category) && p.category !== state.category) return false;
    if (state.search && !(p.name + " " + p.description).includes(state.search)) return false;
    if (p.price > state.maxPrice) return false;
    if (state.inStockOnly && p.stock <= 0) return false;
    return true;
  });
  const sorters = {
    new: (a, b) => b.isNew - a.isNew || b.id - a.id,
    cheap: (a, b) => a.price - b.price,
    expensive: (a, b) => b.price - a.price,
    discount: (a, b) => discount(b) - discount(a)
  };
  if (sorters[state.sort]) list = [...list].sort(sorters[state.sort]);
  return list;
}
function productCard(p) {
  const d = discount(p);
  return `<article class="product">
    <div class="product-img" data-open="${p.id}">
      ${imageHTML(p)}
      ${p.stock <= 0 ? `<span class="tag out">ناموجود</span>` : d ? `<span class="tag sale">${fa(d)}٪ تخفیف</span>` : ""}
      ${p.isNew ? `<span class="tag new">جدید</span>` : ""}
      <button class="fav ${state.favs.includes(p.id) ? "on" : ""}" data-fav="${p.id}" title="علاقه‌مندی">${state.favs.includes(p.id) ? "♥" : "♡"}</button>
    </div>
    <div class="product-info">
      <h3 data-open="${p.id}">${escapeHTML(p.name)}</h3>
      <div class="swatches">${p.colors.map(c => `<span class="swatch" style="background:${c.hex}" title="${c.name}"></span>`).join("")}</div>
      <div class="price"><b>${money(p.price)}</b>${d ? `<del>${fa(p.oldPrice)}</del>` : ""}</div>
      <button class="btn btn-primary btn-block" data-open="${p.id}" ${p.stock <= 0 ? "disabled" : ""}>${p.stock <= 0 ? "تمام شد" : "انتخاب و خرید"}</button>
    </div>
  </article>`;
}
function renderGrid() {
  const list = filtered();
  $("#grid").innerHTML = list.length ? list.map(productCard).join("") : `<div class="empty">هیچ لباسی پیدا نشد 😕</div>`;
  $("#resultCount").textContent = state.showFavs ? `علاقه‌مندی‌های شما: ${fa(list.length)} مورد` : `${fa(list.length)} محصول`;
}

// ---------- جزئیات محصول ----------
function openProduct(id) {
  const p = findProduct(id);
  if (!p) return;
  const sel = { size: p.sizes.length === 1 ? p.sizes[0] : null, color: p.colors[0], qty: 1 };
  const d = discount(p);
  const stockText = p.stock <= 0 ? `<span class="stock-out">ناموجود</span>`
    : p.stock < 10 ? `<span class="stock-low">فقط ${fa(p.stock)} عدد باقی مانده</span>`
    : `<span class="stock-ok">موجود در انبار</span>`;
  const catName = CATEGORIES.find(c => c.id === p.category)?.name || "";
  $("#productBody").innerHTML = `
    <div class="detail-img" id="detailImg">${imageHTML(p, sel.color.hex)}</div>
    <div class="detail">
      <small class="meta">${catName}</small>
      <h2>${escapeHTML(p.name)}</h2>
      <div class="price"><b>${money(p.price)}</b>${d ? `<del>${money(p.oldPrice)}</del> <span class="tag sale" style="position:static">${fa(d)}٪</span>` : ""}</div>
      <p>${escapeHTML(p.description)}</p>
      <p class="meta">جنس: ${escapeHTML(p.material || "-")} | ${stockText}</p>
      <div class="option-title">رنگ: <span id="colorName">${p.colors[0].name}</span></div>
      <div class="options">${p.colors.map((c, i) => `<button class="color-opt ${i === 0 ? "active" : ""}" data-color="${i}" style="background:${c.hex}" title="${c.name}"></button>`).join("")}</div>
      <div class="option-title">سایز:</div>
      <div class="options">${p.sizes.map(s => `<button class="opt ${sel.size === s ? "active" : ""}" data-size="${s}">${s}</button>`).join("")}</div>
      <div class="option-title">تعداد:</div>
      <div class="qty"><button data-q="1">+</button><span id="qtyVal">${fa(1)}</span><button data-q="-1">−</button></div>
      <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap">
        <button class="btn btn-primary" id="addToCart" ${p.stock <= 0 ? "disabled" : ""}>افزودن به سبد خرید</button>
        <a class="btn btn-green" target="_blank" href="${waLink(`سلام، درباره «${p.name}» (کد ${p.id}) سوال داشتم.`)}">سوال در واتساپ</a>
      </div>
    </div>`;
  const body = $("#productBody");
  body.onclick = e => {
    const t = e.target;
    if (t.dataset.color !== undefined) {
      sel.color = p.colors[+t.dataset.color];
      $$(".color-opt", body).forEach(b => b.classList.toggle("active", b === t));
      $("#colorName").textContent = sel.color.name;
      $("#detailImg").innerHTML = imageHTML(p, sel.color.hex);
    }
    if (t.dataset.size) {
      sel.size = t.dataset.size;
      $$(".opt", body).forEach(b => b.classList.toggle("active", b === t));
    }
    if (t.dataset.q) {
      sel.qty = Math.min(Math.max(1, sel.qty + +t.dataset.q), Math.max(1, p.stock));
      $("#qtyVal").textContent = fa(sel.qty);
    }
    if (t.id === "addToCart") {
      if (!sel.size) return toast("لطفاً سایز را انتخاب کنید");
      addToCart(p, sel);
      closeModals();
    }
  };
  $("#productModal").hidden = false;
}
function closeModals() { $$(".modal").forEach(m => (m.hidden = true)); }

// ---------- سبد خرید ----------
function addToCart(p, sel) {
  const key = `${p.id}|${sel.size}|${sel.color.name}`;
  const existing = state.cart.find(i => i.key === key);
  const qtyInCart = state.cart.filter(i => i.id === p.id).reduce((s, i) => s + i.qty, 0);
  if (qtyInCart + sel.qty > p.stock) return toast(`فقط ${fa(p.stock)} عدد موجود است`);
  if (existing) existing.qty += sel.qty;
  else state.cart.push({ key, id: p.id, size: sel.size, color: sel.color.name, colorHex: sel.color.hex, qty: sel.qty });
  save();
  updateCounts();
  toast("به سبد خرید اضافه شد ✓");
}
function totals() {
  const subtotal = state.cart.reduce((s, i) => s + (findProduct(i.id)?.price || 0) * i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= STORE.freeShippingFrom ? 0 : STORE.shippingCost;
  return { subtotal, shipping, total: subtotal + shipping };
}
function updateCounts() {
  $("#cartCount").textContent = fa(state.cart.reduce((s, i) => s + i.qty, 0));
  $("#favCount").textContent = fa(state.favs.length);
}
function renderCart() {
  state.cart = state.cart.filter(i => findProduct(i.id));
  if (!state.cart.length) {
    $("#cartItems").innerHTML = `<div class="empty">سبد خرید شما خالی است 🛍️</div>`;
    $("#cartFoot").innerHTML = `<a href="#shop" class="btn btn-primary btn-block" id="goShop">رفتن به فروشگاه</a>`;
    return;
  }
  $("#cartItems").innerHTML = state.cart.map(i => {
    const p = findProduct(i.id);
    return `<div class="cart-item">
      <div class="thumb">${imageHTML(p, i.colorHex)}</div>
      <div><b>${escapeHTML(p.name)}</b><small>سایز: ${i.size} | رنگ: ${i.color}</small><small>${money(p.price)}</small>
        <button class="remove" data-remove="${i.key}">حذف</button></div>
      <div class="qty"><button data-inc="${i.key}">+</button><span>${fa(i.qty)}</span><button data-dec="${i.key}">−</button></div>
    </div>`;
  }).join("");
  const t = totals();
  const left = STORE.freeShippingFrom - t.subtotal;
  $("#cartFoot").innerHTML = `
    ${left > 0 ? `<div class="hint">با ${money(left)} خرید بیشتر، ارسال رایگان می‌شود!</div>` : `<div class="hint">ارسال شما رایگان است 🎉</div>`}
    <div class="row"><span>جمع خرید</span><span>${money(t.subtotal)}</span></div>
    <div class="row"><span>هزینه ارسال</span><span>${t.shipping ? money(t.shipping) : "رایگان"}</span></div>
    <div class="row total"><span>مبلغ نهایی</span><span>${money(t.total)}</span></div>
    <button class="btn btn-primary btn-block" id="checkoutBtn" style="margin-top:10px">ثبت سفارش</button>`;
}
function changeQty(key, delta) {
  const item = state.cart.find(i => i.key === key);
  if (!item) return;
  const p = findProduct(item.id);
  const qtyInCart = state.cart.filter(i => i.id === item.id).reduce((s, i) => s + i.qty, 0);
  if (delta > 0 && qtyInCart >= p.stock) return toast(`فقط ${fa(p.stock)} عدد موجود است`);
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(i => i.key !== key);
  save(); updateCounts(); renderCart();
}
function openCart() {
  renderCart();
  $("#cartDrawer").classList.add("open");
  $("#overlay").hidden = false;
}
function closeCart() {
  $("#cartDrawer").classList.remove("open");
  $("#overlay").hidden = true;
}

// ---------- ثبت سفارش ----------
function openCheckout() {
  const saved = JSON.parse(localStorage.getItem("jaf_customer") || "{}");
  const t = totals();
  $("#checkoutBody").innerHTML = `
    <form class="form" id="orderForm">
      <h3>ثبت سفارش</h3>
      <label>نام و تخلص *</label><input name="name" required value="${escapeHTML(saved.name || "")}">
      <label>شماره تماس *</label><input name="phone" required dir="ltr" pattern="[0-9+\\s]{9,16}" placeholder="07xx xxx xxx" value="${escapeHTML(saved.phone || "")}">
      <label>ولایت *</label>
      <select name="province" required>${STORE.provinces.map(pr => `<option ${saved.province === pr ? "selected" : ""}>${pr}</option>`).join("")}</select>
      <label>آدرس کامل *</label><textarea name="address" rows="2" required>${escapeHTML(saved.address || "")}</textarea>
      <label>روش پرداخت</label>
      <select name="payment"><option>پرداخت نقد هنگام تحویل</option><option>حواله / انتقال بانکی</option></select>
      <label>یادداشت (اختیاری)</label><textarea name="note" rows="2"></textarea>
      <div class="row total"><span>مبلغ قابل پرداخت</span><span>${money(t.total)}</span></div>
      <button class="btn btn-green" type="submit">ثبت و ارسال سفارش در واتساپ</button>
      <small class="meta">بعد از ثبت، واتساپ باز می‌شود و فقط دکمه «ارسال» را بزنید.</small>
    </form>`;
  $("#orderForm").onsubmit = submitOrder;
  closeCart();
  $("#checkoutModal").hidden = false;
}
function submitOrder(e) {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  localStorage.setItem("jaf_customer", JSON.stringify({ name: f.name, phone: f.phone, province: f.province, address: f.address }));
  const t = totals();
  const orderId = "JAF-" + Date.now().toString().slice(-6);
  const lines = state.cart.map((i, n) => {
    const p = findProduct(i.id);
    return `${n + 1}. ${p.name} (کد ${p.id}) — سایز ${i.size}، رنگ ${i.color} × ${i.qty} = ${money(p.price * i.qty)}`;
  });
  const msg = [
    `🛍️ سفارش جدید — ${orderId}`, "",
    ...lines, "",
    `جمع خرید: ${money(t.subtotal)}`,
    `هزینه ارسال: ${t.shipping ? money(t.shipping) : "رایگان"}`,
    `مبلغ نهایی: ${money(t.total)}`, "",
    `👤 نام: ${f.name}`, `📞 تلفن: ${f.phone}`, `📍 ولایت: ${f.province}`, `🏠 آدرس: ${f.address}`,
    `💵 پرداخت: ${f.payment}`, f.note ? `📝 یادداشت: ${f.note}` : ""
  ].join("\n");
  const orders = JSON.parse(localStorage.getItem("jaf_orders") || "[]");
  orders.push({ id: orderId, date: new Date().toISOString(), items: state.cart, total: t.total, customer: f });
  localStorage.setItem("jaf_orders", JSON.stringify(orders));
  window.open(waLink(msg), "_blank");
  state.cart = [];
  save(); updateCounts();
  $("#checkoutBody").innerHTML = `<div class="success">
    <div class="big">✅</div><h3>سفارش شما ثبت شد</h3>
    <p>شماره سفارش: <b>${orderId}</b></p>
    <p>اگر واتساپ باز نشد، روی دکمه زیر بزنید. همکاران ما به زودی با شما تماس می‌گیرند.</p>
    <a class="btn btn-green" target="_blank" href="${waLink(msg)}">ارسال سفارش در واتساپ</a>
  </div>`;
}

// ---------- رویدادها ----------
function bindEvents() {
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-open],[data-fav],[data-cat],[data-close],[data-remove],[data-inc],[data-dec],#checkoutBtn,#goShop");
    if (!t) {
      if (e.target.classList.contains("modal")) closeModals();
      return;
    }
    if (t.dataset.fav) {
      e.stopPropagation();
      const id = +t.dataset.fav;
      state.favs = state.favs.includes(id) ? state.favs.filter(x => x !== id) : [...state.favs, id];
      save(); updateCounts(); renderGrid();
      return;
    }
    if (t.dataset.open) return openProduct(+t.dataset.open);
    if (t.dataset.cat) {
      setCategory(t.dataset.cat);
      if (!t.classList.contains("chip")) $("#shop").scrollIntoView();
      return;
    }
    if (t.dataset.close !== undefined) return closeModals();
    if (t.dataset.remove) { state.cart = state.cart.filter(i => i.key !== t.dataset.remove); save(); updateCounts(); return renderCart(); }
    if (t.dataset.inc) return changeQty(t.dataset.inc, 1);
    if (t.dataset.dec) return changeQty(t.dataset.dec, -1);
    if (t.id === "checkoutBtn") return openCheckout();
    if (t.id === "goShop") return closeCart();
  });
  $("#cartBtn").onclick = openCart;
  $("#closeCart").onclick = closeCart;
  $("#overlay").onclick = closeCart;
  $("#favBtn").onclick = () => {
    state.showFavs = !state.showFavs;
    $$(".chip").forEach(ch => ch.classList.remove("active"));
    if (!state.showFavs) setCategory("all"); else renderGrid();
    $("#shop").scrollIntoView();
  };
  $("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
  $$("#nav a").forEach(a => (a.onclick = () => $("#nav").classList.remove("open")));
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModals(); closeCart(); } });

  $("#search").oninput = e => { state.search = e.target.value.trim(); renderGrid(); };
  $("#sort").onchange = e => { state.sort = e.target.value; renderGrid(); };
  const range = $("#priceRange");
  range.max = state.maxPrice;
  range.value = state.maxPrice;
  $("#priceLabel").textContent = money(state.maxPrice);
  range.oninput = () => { state.maxPrice = +range.value; $("#priceLabel").textContent = money(range.value); renderGrid(); };
  $("#inStockOnly").onchange = e => { state.inStockOnly = e.target.checked; renderGrid(); };

  $("#contactForm").onsubmit = e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    window.open(waLink(`پیام از سایت\nنام: ${f.name}\nتلفن: ${f.phone}\n\n${f.msg}`), "_blank");
    e.target.reset();
    toast("ممنون! پیام شما فرستاده شد");
  };
}

// ---------- شروع ----------
fillStoreInfo();
renderCategories();
setCategory("all");
updateCounts();
bindEvents();
