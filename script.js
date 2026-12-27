/* ============================================================
   إعدادات المتجر: عدّل هنا
   ============================================================ */
// رقم الواتساب بالصيغة الدولية بدون + أو صفر في الأول. مثال لرقم مصري: 201012345678
const WHATSAPP_NUMBER = "201154209139";
const STORE_NAME = "Mo PC Store";
const CURRENCY = "ج.م";
// عنوان موقعك الحقيقي بعد النشر (بدون / في الآخر). بيتستخدم في بيانات جوجل المنظمة.
const SITE_URL = "https://YOUR-DOMAIN.com";

const CATEGORIES = [
  { id: "laptop",  name: "لابتوب" },
  { id: "gpu",     name: "كروت شاشة" },
  { id: "cpu",     name: "معالجات" },
  { id: "ram",     name: "رامات" },
  { id: "storage", name: "هاردات و SSD" },
  { id: "acc",     name: "ملحقات" }
];

/* المنتجات: ضيف أو عدّل أو امسح براحتك.
   image: مسار صورة المنتج (مثل "images/ram.jpg"). لو سبته فاضي بيظهر رسم بديل حسب القسم.
   badge: شارة خضراء اختيارية فوق الصورة (مثل "RTX 4070").
   sales: رقم بيحدد ترتيب "الأعلى مبيعاً". */
const PRODUCTS = [
  { id: 1,  cat: "ram",     name: "رامات Corsair Vengeance 32GB DDR5",  price: 5200,  sales: 980, image: "./images/ram.jpg",    badge: "", specs: [["السعة","32GB (2×16)"],["النوع","DDR5"],["السرعة","6000MHz"]] },
  { id: 2,  cat: "cpu",     name: "معالج AMD Ryzen 7 7800X3D",          price: 18500, sales: 940, image: "./images/cpu.jpg",    badge: "", specs: [["الأنوية","8 / 16 خيط"],["السرعة","حتى 5.0GHz"],["السوكت","AM5"]] },
  { id: 3,  cat: "gpu",     name: "كارت شاشة NVIDIA RTX 4080 16GB",     price: 38900, sales: 900, image: "./images/gpu.jpg",    badge: "", specs: [["الذاكرة","16GB GDDR6X"],["الناقل","PCIe 4.0"],["التبريد","3 مراوح"]] },
  { id: 4,  cat: "laptop",  name: "لابتوب جيمنج ASUS ROG Strix G16",    price: 45500, sales: 860, image: "./images/laptop.jpg", badge: "RTX 4070", specs: [["المعالج","Core i9-13980HX"],["الكرت","RTX 4070 8GB"],["الرام","16GB DDR5"],["التخزين","1TB SSD"]] },
  { id: 5,  cat: "acc",     name: "ماذربورد ASUS ROG STRIX B650-E",     price: 14200, sales: 820, image: "./images/motherboard.jpg", badge: "", specs: [["السوكت","AM5"],["الرام","DDR5"],["الحجم","ATX"]] },
  { id: 6,  cat: "acc",     name: "كيس NZXT H7 Flow",                   price: 5400,  sales: 780, image: "./images/case.jpg", badge: "", specs: [["الحجم","Mid Tower"],["اللون","أسود"],["المراوح","2 أمامية"]] },
  { id: 7,  cat: "acc",     name: "مبرد مائي Corsair iCUE H150i 360mm", price: 8900,  sales: 740, image: "./images/cooler.jpg", badge: "", specs: [["النوع","مبرد مائي AIO"],["الحجم","360mm"],["الإضاءة","RGB"]] },
  { id: 8,  cat: "acc",     name: "كيبورد ميكانيكال Logitech G Pro X",  price: 4300,  sales: 700, image: "./images/keyboard.jpg", badge: "", specs: [["السويتش","GX Blue"],["الحجم","TKL"],["الإضاءة","RGB"]] },
  { id: 9,  cat: "laptop",  name: "لابتوب Lenovo LOQ 15 – RTX 4050",    price: 36900, sales: 660, image: "./images/laptop-lenovo-loq.jpg", badge: "RTX 4050", specs: [["المعالج","Core i5-12450H"],["الكرت","RTX 4050 6GB"],["الرام","16GB DDR5"],["التخزين","512GB SSD"]] },
  { id: 10, cat: "gpu",     name: "كارت شاشة MSI RTX 4060 Ventus 2X",   price: 17800, sales: 640, image: "./images/gpu-rtx4060.jpg", badge: "", specs: [["الذاكرة","8GB GDDR6"],["الناقل","PCIe 4.0"],["التبريد","مروحتين"]] },
  { id: 11, cat: "cpu",     name: "معالج Intel Core i5-12400F",         price: 5900,  sales: 620, image: "./images/cpu-i5-12400f.jpg", badge: "", specs: [["الأنوية","6 / 12 خيط"],["السرعة","حتى 4.4GHz"],["السوكت","LGA1700"]] },
  { id: 12, cat: "laptop",  name: "لابتوب HP 15 – Core i5",             price: 23500, sales: 600, image: "./images/laptop-hp15.jpg", badge: "", specs: [["المعالج","Core i5-1235U"],["الرام","8GB DDR4"],["التخزين","512GB SSD"],["الشاشة",'15.6" FHD']] },
  { id: 13, cat: "ram",     name: "رامات Kingston Fury 16GB DDR4 3200", price: 1650,  sales: 590, image: "./images/ram-kingston.jpg", badge: "", specs: [["السعة","16GB (2×8)"],["النوع","DDR4"],["السرعة","3200MHz"]] },
  { id: 14, cat: "storage", name: "هارد Samsung 980 NVMe SSD 1TB",      price: 3400,  sales: 560, image: "./images/ssd-samsung-980.jpg", badge: "", specs: [["السعة","1TB"],["الواجهة","M.2 NVMe"],["القراءة","حتى 3500MB/s"]] },
  { id: 15, cat: "storage", name: "هارد WD Blue 2TB",                   price: 2300,  sales: 540, image: "./images/hdd-wd-blue.jpg", badge: "", specs: [["السعة","2TB"],["الواجهة","SATA III"],["السرعة","7200 RPM"]] },
  { id: 16, cat: "acc",     name: "ماوس Logitech G102 للألعاب",         price: 750,   sales: 500, image: "./images/mouse.jpg", badge: "", specs: [["الدقة","8000 DPI"],["التوصيل","USB سلكي"],["الإضاءة","RGB"]] }
];

/* ============================================================
   كود المتجر
   ============================================================ */
const CART_KEY = "mopc_cart_v1";
const $ = (s) => document.querySelector(s);
const fmt = (n) => n.toLocaleString("en-US");
const money = (n) => `${fmt(n)} ${CURRENCY}`;

const grid = $("#grid"), chips = $("#chips"), empty = $("#empty"), search = $("#search");
const drawer = $("#drawer"), overlay = $("#overlay");
const cartItems = $("#cartItems"), cartFoot = $("#cartFoot");

let activeCat = "all";
let sortBy = "sales";      // "sales" | "price"
let priceAsc = true;
let cart = loadCart();
let lastFocus = null;

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- Views (الرئيسية / المنتجات) ---------- */
function setView(name) {
  const isProducts = name === "products";
  $("#view-home").hidden = isProducts;
  $("#view-products").hidden = !isProducts;
  document.body.classList.toggle("is-home", !isProducts);
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === "products" && isProducts));
  renderChips();
}

function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || "home";
  if (h === "products") { setView("products"); window.scrollTo(0, 0); return; }
  if (h === "contact") { $("#contact").scrollIntoView(); return; }
  setView("home");
  if (h === "how") { const el = $("#how"); if (el) el.scrollIntoView(); }
  else window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

function goProducts() {
  if (location.hash !== "#products") location.hash = "products"; else route();
}

/* ---------- Helpers ---------- */
function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
    const clean = {};
    for (const [id, qty] of Object.entries(raw)) {
      if (PRODUCTS.some((p) => p.id === Number(id)) && Number.isInteger(qty) && qty > 0) clean[id] = qty;
    }
    return clean;
  } catch (e) { return {}; }
}
function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* التخزين غير متاح */ }
}

function placeholderSvg(cat) {
  const s = 'viewBox="0 0 120 90" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const icons = {
    laptop:  `<svg ${s}><rect x="22" y="14" width="76" height="46" rx="4"/><path d="M8 68h104l-8 8H16z"/></svg>`,
    gpu:     `<svg ${s}><rect x="8" y="22" width="104" height="40" rx="4"/><circle cx="40" cy="42" r="13"/><circle cx="80" cy="42" r="13"/><path d="M16 62v8M104 62v8"/></svg>`,
    cpu:     `<svg ${s}><rect x="30" y="20" width="60" height="50" rx="4"/><rect x="45" y="32" width="30" height="26"/><path d="M40 20v-8M60 20v-8M80 20v-8M40 70v8M60 70v8M80 70v8M30 36h-8M30 54h-8M90 36h8M90 54h8"/></svg>`,
    ram:     `<svg ${s}><rect x="8" y="26" width="104" height="30" rx="3"/><rect x="20" y="34" width="14" height="14"/><rect x="44" y="34" width="14" height="14"/><rect x="68" y="34" width="14" height="14"/><path d="M16 56v8M28 56v8M40 56v8M52 56v8M68 56v8M80 56v8M92 56v8M104 56v8"/></svg>`,
    storage: `<svg ${s}><rect x="26" y="14" width="68" height="62" rx="5"/><circle cx="60" cy="45" r="16"/><circle cx="60" cy="45" r="3"/><path d="M82 24h4"/></svg>`,
    acc:     `<svg ${s}><rect x="38" y="12" width="44" height="66" rx="22"/><path d="M60 12v28M38 40h44"/></svg>`
  };
  return icons[cat] || icons.acc;
}

/* ---------- Catalog ---------- */
function renderChips() {
  const all = [{ id: "all", name: "الكل" }, ...CATEGORIES];
  chips.innerHTML = all.map((c) =>
    `<button class="chip" role="tab" data-cat="${esc(c.id)}" aria-selected="${c.id === activeCat}">${esc(c.name)}</button>`
  ).join("");
}

function sortedList() {
  const q = search.value.trim().toLowerCase();
  const list = PRODUCTS.filter((p) =>
    (activeCat === "all" || p.cat === activeCat) &&
    (!q || p.name.toLowerCase().includes(q))
  );
  if (sortBy === "price") list.sort((a, b) => (priceAsc ? a.price - b.price : b.price - a.price));
  else list.sort((a, b) => b.sales - a.sales);
  return list;
}

function renderGrid() {
  const list = sortedList();
  empty.hidden = list.length > 0;
  grid.innerHTML = list.map((p) => {
    const media = p.image
      ? `<img src="${esc(p.image)}" data-cat="${esc(p.cat)}" alt="${esc(p.name)} بسعر ${fmt(p.price)} ${CURRENCY}" width="456" height="316" loading="lazy">`
      : placeholderSvg(p.cat);
    const specs = p.specs.map(([k, v]) => `<li><span>${esc(k)}</span><span>${esc(v)}</span></li>`).join("");
    return `
      <article class="card">
        <div class="card-media">${media}${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ""}</div>
        <div class="card-body">
          <h3>${esc(p.name)}</h3>
          <div class="price">${fmt(p.price)} ${CURRENCY}</div>
          <div class="card-actions">
            <button class="add" data-add="${p.id}">أضف للسلة</button>
            <button class="spec-btn" data-spec="${p.id}" aria-expanded="false" aria-label="المواصفات">
              <svg width="18" height="18" aria-hidden="true"><use href="#i-list"/></svg><span>المواصفات</span>
            </button>
          </div>
          <ul class="specs" id="specs-${p.id}" hidden>${specs}</ul>
        </div>
      </article>`;
  }).join("");
  $("#priceDir").textContent = sortBy === "price" ? (priceAsc ? "▲" : "▼") : "";
  document.querySelectorAll(".sortbar button").forEach((b) => b.classList.toggle("on", b.dataset.sort === sortBy));
}

/* ---------- Cart ---------- */
function cartLines() {
  return Object.entries(cart).map(([id, qty]) => ({ p: PRODUCTS.find((x) => x.id === Number(id)), qty })).filter((l) => l.p);
}
function cartTotal() { return cartLines().reduce((s, l) => s + l.p.price * l.qty, 0); }
function cartQty() { return cartLines().reduce((s, l) => s + l.qty, 0); }

function renderCart() {
  const lines = cartLines();
  $("#cartCount").textContent = fmt(cartQty());
  $("#cartTotal").textContent = money(cartTotal());

  if (!lines.length) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <p>السلة فاضية. ضيف منتجات من القائمة وهتظهر هنا.</p>
        <button class="btn btn-amber" data-close>تصفح المنتجات</button>
      </div>`;
    cartFoot.hidden = true;
    return;
  }
  cartFoot.hidden = false;
  cartItems.innerHTML = lines.map(({ p, qty }) => `
    <div class="line">
      <div>
        <div class="line-name">${esc(p.name)}</div>
        <div class="unit">${money(p.price)} للقطعة</div>
      </div>
      <div class="line-price">${money(p.price * qty)}</div>
      <div class="line-ctrl">
        <div class="qty">
          <button data-dec="${p.id}" aria-label="تقليل الكمية">−</button>
          <span aria-label="الكمية">${fmt(qty)}</span>
          <button data-inc="${p.id}" aria-label="زيادة الكمية">+</button>
        </div>
        <button class="remove" data-rm="${p.id}">حذف</button>
      </div>
    </div>`).join("");
}

function changeCart(id, delta, silent) {
  const key = String(id);
  const next = (cart[key] || 0) + delta;
  if (next <= 0) delete cart[key]; else cart[key] = Math.min(next, 99);
  saveCart();
  renderCart();
  if (delta > 0 && !silent) {
    const b = $("#cartCount");
    b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  }
}

/* ---------- Drawer ---------- */
function openCart() {
  lastFocus = document.activeElement;
  renderCart();
  overlay.hidden = false;
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  $("#closeCart").focus();
}
function closeCart() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  overlay.hidden = true;
  if (lastFocus) lastFocus.focus();
}

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- WhatsApp ---------- */
function waLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}${text ? "?text=" + encodeURIComponent(text) : ""}`;
}

function buildOrderMessage() {
  const lines = cartLines();
  const name = $("#custName").value.trim();
  const addr = $("#custAddr").value.trim();
  const rows = lines.map(({ p, qty }, i) =>
    `${i + 1}) ${p.name}\n    الكمية: ${qty} × ${money(p.price)} = ${money(p.price * qty)}`
  ).join("\n");
  return [
    `طلب جديد من ${STORE_NAME}`,
    "",
    rows,
    "",
    `الإجمالي: ${money(cartTotal())}`,
    name ? `الاسم: ${name}` : "",
    addr ? `العنوان: ${addr}` : "",
    "",
    "برجاء تأكيد التوفر وطريقة التوصيل."
  ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
}

function checkout() {
  if (!cartLines().length) return toast("السلة فاضية");
  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER) || WHATSAPP_NUMBER === "201000000000") {
    return toast("حط رقم الواتساب بتاعك في أول ملف script.js");
  }
  window.open(waLink(buildOrderMessage()), "_blank", "noopener");
}

/* ---------- Events ---------- */
chips.addEventListener("click", (e) => {
  const b = e.target.closest("[data-cat]");
  if (!b) return;
  activeCat = b.dataset.cat;
  renderChips();
  renderGrid();
  goProducts();
});

search.addEventListener("input", () => {
  renderGrid();
  if (search.value.trim()) goProducts();
});

document.querySelector(".sortbar").addEventListener("click", (e) => {
  const b = e.target.closest("[data-sort]");
  if (!b) return;
  if (b.dataset.sort === "price") {
    if (sortBy === "price") priceAsc = !priceAsc; else { sortBy = "price"; priceAsc = true; }
  } else sortBy = "sales";
  renderGrid();
});

grid.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) {
    changeCart(add.dataset.add, 1);
    const old = add.textContent;
    add.textContent = "اتضاف ✓";
    add.classList.add("done");
    setTimeout(() => { add.textContent = old; add.classList.remove("done"); }, 1100);
    return;
  }
  const sp = e.target.closest("[data-spec]");
  if (sp) {
    const list = $(`#specs-${sp.dataset.spec}`);
    const open = list.hidden;
    list.hidden = !open;
    sp.setAttribute("aria-expanded", String(open));
  }
});

grid.addEventListener("error", (e) => {
  const img = e.target;
  if (!img || img.tagName !== "IMG") return;
  const box = img.parentElement;
  img.remove();
  box.insertAdjacentHTML("afterbegin", placeholderSvg(img.dataset.cat));
}, true);

cartItems.addEventListener("click", (e) => {
  const t = e.target;
  if (t.closest("[data-close]")) { closeCart(); goProducts(); return; }
  const inc = t.closest("[data-inc]"), dec = t.closest("[data-dec]"), rm = t.closest("[data-rm]");
  if (inc) changeCart(inc.dataset.inc, 1, true);
  if (dec) changeCart(dec.dataset.dec, -1);
  if (rm) changeCart(rm.dataset.rm, -(cart[rm.dataset.rm] || 0));
});

$("#openCart").addEventListener("click", openCart);
$("#waBar").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer.classList.contains("open")) closeCart(); });
$("#checkout").addEventListener("click", checkout);
$("#clearCart").addEventListener("click", () => {
  if (!confirm("تفريغ السلة بالكامل؟")) return;
  cart = {}; saveCart(); renderCart();
});
$("#footerWa").href = waLink(`أهلاً ${STORE_NAME}، عندي استفسار.`);

/* ---------- SEO: بيانات المنتجات المنظمة لجوجل (بتتولد من PRODUCTS) ---------- */
function injectProductSchema() {
  const abs = (u) => (/^https?:/.test(u) ? u : `${SITE_URL}/${u.replace(/^\//, "")}`);
  const loads = PRODUCTS.filter((p) => p.image).map((p) => new Promise((res) => {
    const im = new Image();
    im.onload = () => res(p);
    im.onerror = () => res(null);
    im.src = p.image;
  }));
  Promise.all(loads).then((list) => {
    const items = list.filter(Boolean).map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        image: abs(p.image),
        sku: "MOPC-" + p.id,
        offers: {
          "@type": "Offer",
          url: SITE_URL + "/#products",
          price: String(p.price),
          priceCurrency: "EGP",
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition"
        }
      }
    }));
    if (!items.length) return;
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", name: "منتجات Mo PC Store", itemListElement: items });
    document.head.appendChild(s);
  });
}
injectProductSchema();

/* ---------- Init ---------- */
renderGrid();
renderCart();
route();

/* ============================================================
   حركة المعالج في الهيرو: نبضات مضيئة بتجري على المسارات
   ============================================================ */
(function circuitFx() {
  const svg = document.querySelector(".chip-art");
  if (!svg) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const NS = "http://www.w3.org/2000/svg";
  const COLORS = { cyan: "#9af3ff", purple: "#e0b3ff", amber: "#ffe29a" };
  const layer = svg.querySelector("#pulses");
  const nodes = [...svg.querySelectorAll(".node")].map((el) => ({
    el, x: +el.getAttribute("cx"), y: +el.getAttribute("cy"), off: 0
  }));

  /* شبكة خلايا فوق قلب المعالج بتنور وتطفي كأنه بيحسب */
  const [ccx, ccy, cs] = svg.dataset.core.split(",").map(Number);
  const P = (x, y) => [ccx + x - y, ccy + 0.5 * (x + y)];
  const cellsG = svg.querySelector("#cells");
  const cells = [];
  const CW = 13, GAP = 4, START = -(3 * CW + 2 * GAP) / 2;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const x0 = START + c * (CW + GAP), y0 = START + r * (CW + GAP);
    const poly = document.createElementNS(NS, "polygon");
    poly.setAttribute("points", [P(x0, y0), P(x0 + CW, y0), P(x0 + CW, y0 + CW), P(x0, y0 + CW)].map((p) => p.join(",")).join(" "));
    poly.setAttribute("fill", "#1b2fa8");
    poly.setAttribute("opacity", "0");
    cellsG.appendChild(poly);
    cells.push(poly);
  }
  const CELL_COLORS = ["#1b2fa8", "#7c1fd1", "#0a7fa8"];

  /* نبضتين على كل مسار: واحدة طالعة من المعالج وواحدة داخلة عليه */
  const SEG = 46;
  const pulses = [];
  svg.querySelectorAll(".trace").forEach((path, i) => {
    const len = path.getTotalLength();
    const color = COLORS[path.dataset.c] || COLORS.cyan;
    [0, 1].forEach((k) => {
      const lit = document.createElementNS(NS, "path");
      lit.setAttribute("d", path.getAttribute("d"));
      lit.setAttribute("stroke", color);
      lit.setAttribute("stroke-width", "3");
      lit.setAttribute("stroke-dasharray", SEG + " " + (len + SEG * 2));
      lit.setAttribute("opacity", "0");
      const dot = document.createElementNS(NS, "circle");
      dot.setAttribute("r", "4.5");
      dot.setAttribute("fill", color);
      dot.setAttribute("opacity", "0");
      layer.appendChild(lit);
      layer.appendChild(dot);
      pulses.push({
        path, len, lit, dot,
        forward: k === 0,
        speed: 60 + Math.random() * 70,
        p: -Math.random() * len * (0.3 + (i % 5) * 0.15)
      });
    });
  });

  let running = true, last = performance.now(), cellTimer = 0;

  function frame(now) {
    if (!running) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;

    pulses.forEach((s) => {
      s.p += s.speed * dt;
      if (s.p > s.len + SEG) {            // خلصت: استنى شوية وابدأ من تاني بسرعة جديدة
        s.p = -Math.random() * s.len * 0.5;
        s.speed = 60 + Math.random() * 70;
      }
      const visible = s.p >= 0 && s.p <= s.len;
      const head = s.forward ? s.p : s.len - s.p;
      const start = s.forward ? head - SEG : head;
      const pt = s.path.getPointAtLength(Math.min(Math.max(head, 0), s.len));
      s.dot.setAttribute("cx", pt.x);
      s.dot.setAttribute("cy", pt.y);
      s.dot.setAttribute("opacity", visible ? "1" : "0");
      s.lit.setAttribute("stroke-dashoffset", -start);
      s.lit.setAttribute("opacity", s.p > -SEG && s.p < s.len + SEG ? ".95" : "0");

      if (visible) {                       // لما النبضة تعدي على نقطة، النقطة تنور
        nodes.forEach((n) => {
          if (Math.abs(n.x - pt.x) < 7 && Math.abs(n.y - pt.y) < 7) {
            n.off = now + 450;
            n.el.classList.add("flash");
          }
        });
      }
    });
    nodes.forEach((n) => { if (n.off && now > n.off) { n.off = 0; n.el.classList.remove("flash"); } });

    cellTimer += dt;
    if (cellTimer > 0.22) {
      cellTimer = 0;
      cells.forEach((c) => {
        const on = Math.random() > 0.5;
        c.setAttribute("fill", CELL_COLORS[(Math.random() * 3) | 0]);
        c.setAttribute("opacity", on ? (0.45 + Math.random() * 0.4).toFixed(2) : "0");
      });
    }
    requestAnimationFrame(frame);
  }

  /* وقف الحركة لما الهيرو يختفي من الشاشة */
  new IntersectionObserver((entries) => {
    const on = entries[0].isIntersecting;
    if (on && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
    if (!on) running = false;
  }).observe(svg);

  requestAnimationFrame(frame);
})();
