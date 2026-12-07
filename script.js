/* =========================================================
   YUGI's – one shared script for every page (demo, no back end)
   Edit the data at the top: BUSINESS, PRODUCTS, FAQS, CUSTOMER_PROOF.
   ========================================================= */

/* Contact details. Leave a field empty ("") and it will not be shown. */
const BUSINESS = {
  phone: "",
  email: "",
  social: "",
  hours: "",
  address: "Davao City"   // also used for the map on the Contact page
};

/* Real customer proof only. Empty = the section stays hidden on the homepage.
   Add entries like: { quote: "Message from the customer", name: "First name", order: "What they ordered", image: "feedback1.png" }
   (image is optional, for a screenshot of a real message) */
const CUSTOMER_PROOF = [];

const PRODUCTS = [
  { id: "blueberry", name: "Blueberry Baked Cheesecake", price: 750, unit: "6-inch whole cake", cat: "Cakes", img: "blueberry.png", featured: true,
    desc: "Baked cheesecake with blueberry topping and whipped cream." },
  { id: "mango", name: "Mango Chiffon Cake", price: 780, unit: "5-inch bento cake", cat: "Cakes", img: "idk2.png", featured: true,
    desc: "Chiffon layers with cream and fresh mango." },
  { id: "strawberry", name: "Strawberry Macaron Cake", price: 1100, unit: "6-inch whole cake", cat: "Cakes", img: "strawberry.png", featured: true,
    desc: "Cream cake topped with strawberries, macarons and chocolate." },
  { id: "choco-coconut", name: "Choco Coconut Cake", price: 950, unit: "6-inch whole cake", cat: "Cakes", img: "choky.png",
    desc: "Chocolate cake with a coconut cream layer and ganache top." },
  { id: "golden-crunch", name: "Golden Crunch Cake", price: 900, unit: "6-inch whole cake", cat: "Cakes", img: "idk.png",
    desc: "Cream cake with a golden crunchy topping." },
  { id: "bee-cupcakes", name: "Bumblebee Cupcakes", price: 480, unit: "box of 6", cat: "Cupcakes & Bars", img: "cake2.jpeg",
    desc: "Chocolate cupcakes with piped flowers and sugar bees." },
  { id: "blondie", name: "Almond Butterscotch Blondie", price: 70, unit: "per piece", cat: "Cupcakes & Bars", img: "butterscotch.png",
    desc: "Butterscotch bar topped with sliced almonds." },
  { id: "sakura-cups", name: "Sakura Choco Cups", price: 95, unit: "per cup", cat: "Dessert Cups", img: "sakurakeyk.png",
    desc: "Cookie crumbs, pink cream and chocolate ganache in a cup." }
];

const FAQS = [
  ["Ordering", "How far ahead should I order?", "Ready-made items need 1 day notice. Custom cakes need at least 3 days."],
  ["Ordering", "How do I pay?", "This is a demo, so no payment is taken. In the real shop, we would confirm payment by message after you order."],
  ["Ordering", "Can I change or cancel my order?", "Message us as early as you can. Changes are easier the further ahead of your date you are."],
  ["Custom Cakes", "Can you copy a cake from a photo?", "Upload your inspiration in the custom cake form and we will tell you what we can match."],
  ["Custom Cakes", "Do you make allergen-free cakes?", "Tell us about any allergies in your inquiry. We will let you know what we can and cannot do."],
  ["Pickup & Delivery", "How do pickup and delivery work?", "Choose pickup or delivery at checkout, along with a date and time. We confirm the details by message."]
];

const NAV = [["index.html", "Home"], ["shop.html", "Menu & Shop"], ["inquiry.html", "Custom Cakes"], ["about.html", "About"], ["faq-contact.html", "FAQ & Contact"]];

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const peso = (n) => "₱" + n.toLocaleString("en-PH");
const prod = (id) => PRODUCTS.find((p) => p.id === id);
const page = location.pathname.split("/").pop() || "index.html";
const daysFromNow = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString("en-CA"); };

/* ---------- shared header, footer, map ---------- */
const PARTS = {
  header: `<header class="site-header"><div class="container nav-inner">
      <a href="index.html" class="brand"><img src="YUGI.png" alt="YUGI's Cakes home" /></a>
      <nav class="nav-links" id="navLinks" aria-label="Main">${NAV.map(([h, t]) => `<a href="${h}"${h === page ? ' class="active" aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
      <button class="btn nav-toggle" id="navToggle" aria-expanded="false" aria-controls="navLinks">Menu</button>
      <button class="btn" id="cartTrigger">Cart (<span id="cartCount">0</span>)</button>
    </div></header>`,
  footer: `<footer class="site-footer"><div class="container footer-inner">
      <div><a href="index.html" class="brand"><img src="YUGI.png" alt="YUGI's Cakes home" /></a>
        <p>Balanced portions, quality ingredients, worth every bite.</p></div>
      <nav class="footer-links" aria-label="Footer">${NAV.slice(1).map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</nav>
    </div></footer>`,
  map: BUSINESS.address
    ? `<section class="section"><div class="container stack"><h2>Location</h2>
        <iframe class="map" title="Map of ${BUSINESS.address}" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.address)}&output=embed"></iframe>
      </div></section>`
    : ""
};
$$("[data-include]").forEach((el) => (el.outerHTML = PARTS[el.dataset.include]));

const navToggle = $("#navToggle"), navLinks = $("#navLinks");
navToggle.addEventListener("click", () => {
  navToggle.setAttribute("aria-expanded", String(navLinks.classList.toggle("open")));
});

document.body.insertAdjacentHTML("beforeend", `
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <div class="overlay" id="overlay"></div>
  <aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle">
    <div class="drawer-head"><h2 class="drawer-title" id="drawerTitle">Your cart</h2><button class="btn" id="drawerClose">Close</button></div>
    <div class="drawer-body" id="drawerBody"></div>
    <div class="drawer-foot" id="drawerFoot"></div>
  </aside>`);
const overlay = $("#overlay"), drawer = $("#drawer"), toastEl = $("#toast");

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

/* ---------- cart ---------- */
let cart = [];
try { cart = JSON.parse(localStorage.getItem("yugiCart")) || []; } catch (e) {}
cart = Array.isArray(cart) ? cart.filter((i) => i && prod(i.id) && i.qty > 0) : [];
let view = "cart";      // cart | checkout | done
let orderRef = "";
let lastFocus = null;

const total = () => cart.reduce((s, i) => s + prod(i.id).price * i.qty, 0);
const count = () => cart.reduce((s, i) => s + i.qty, 0);

function saveCart() {
  try { localStorage.setItem("yugiCart", JSON.stringify(cart)); } catch (e) {}
  $("#cartCount").textContent = count();
  if (view === "cart") renderDrawer();
}

function addToCart(id, qty = 1, note = "") {
  const found = cart.find((i) => i.id === id && i.note === note);
  if (found) found.qty += qty; else cart.push({ id, qty, note });
  saveCart();
  toast(`Added "${prod(id).name}" to cart`);
}

function openDrawer() {
  view = "cart";
  lastFocus = document.activeElement;
  renderDrawer();
  drawer.classList.add("open");
  overlay.classList.add("show");
  $("#drawerClose").focus();
}

function closeAll() {
  drawer.classList.remove("open");
  overlay.classList.remove("show");
  $("#productModal")?.classList.remove("show");
  if (view === "done") view = "cart";
  lastFocus?.focus?.();
  lastFocus = null;
}

function renderDrawer() {
  const body = $("#drawerBody"), foot = $("#drawerFoot");
  $("#drawerTitle").textContent = { cart: "Your cart", checkout: "Checkout", done: "Order placed" }[view];

  if (view === "cart") {
    if (!cart.length) {
      body.innerHTML = `<h3>Your cart is empty</h3><p>Choose something from the menu.</p><a href="shop.html" class="btn" style="justify-self:start">View the menu</a>`;
      foot.hidden = true;
      return;
    }
    foot.hidden = false;
    body.innerHTML = cart.map((it, idx) => {
      const p = prod(it.id);
      return `<div class="cart-item">
        <img src="${p.img}" alt="" />
        <div><h3>${p.name}</h3>${it.note ? `<small>Inscription: ${it.note}</small>` : ""}
          <div class="qty"><button class="btn" data-dec="${idx}" aria-label="Decrease quantity">−</button><span>${it.qty}</span><button class="btn" data-inc="${idx}" aria-label="Increase quantity">+</button></div></div>
        <div class="cart-end"><strong>${peso(p.price * it.qty)}</strong><button class="link" data-rm="${idx}">Remove</button></div>
      </div>`;
    }).join("");
    foot.innerHTML = `<div class="total-row"><span>Subtotal</span><span>${peso(total())}</span></div>
      <button class="btn" data-go="checkout">Checkout</button>`;
  }

  if (view === "checkout") {
    foot.hidden = false;
    body.innerHTML = `<form id="checkoutForm" class="stack">
      <div class="radios" role="radiogroup" aria-label="Fulfillment">
        <label><input type="radio" name="ful" value="pickup" checked /> Pickup</label>
        <label><input type="radio" name="ful" value="delivery" /> Delivery</label>
      </div>
      <label class="field">Full name<input name="name" autocomplete="name" required /></label>
      <label class="field">Phone<input name="phone" type="tel" autocomplete="tel" required /></label>
      <label class="field" id="addrField" hidden>Delivery address<textarea name="addr" rows="2"></textarea></label>
      <label class="field">Date<input name="date" type="date" min="${daysFromNow(1)}" required /></label>
      <label class="field">Time<select name="time" required>
        <option value="">Choose a time</option>
        ${["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM"].map((t) => `<option>${t}</option>`).join("")}</select></label>
    </form>`;
    foot.innerHTML = `<div class="total-row"><span>Total</span><span>${peso(total())}</span></div>
      <p>Delivery fee, if any, is confirmed after you order.</p>
      <button class="btn" type="submit" form="checkoutForm">Place order</button>
      <button class="btn" data-go="cart">Back to cart</button>`;
  }

  if (view === "done") {
    foot.hidden = true;
    body.innerHTML = `<h3>Thank you for your order</h3>
      <p>Your order number is <strong>${orderRef}</strong>. We will message you to confirm the details.</p>
      <a href="shop.html" class="btn" style="justify-self:start">Back to the menu</a>`;
  }
}

drawer.addEventListener("click", (e) => {
  const t = e.target.closest("button");
  if (!t) return;
  const d = t.dataset;
  if (d.inc !== undefined) cart[+d.inc].qty++;
  else if (d.dec !== undefined) { if (--cart[+d.dec].qty < 1) cart.splice(+d.dec, 1); }
  else if (d.rm !== undefined) cart.splice(+d.rm, 1);
  else if (d.go) { view = d.go; renderDrawer(); return; }
  else return;
  saveCart();
});
drawer.addEventListener("change", (e) => {
  if (e.target.name !== "ful") return;
  const delivery = e.target.value === "delivery";
  $("#addrField").hidden = !delivery;
  $("#addrField textarea").required = delivery;
});
drawer.addEventListener("submit", (e) => {
  e.preventDefault();
  orderRef = "#YC-" + Math.floor(1000 + Math.random() * 9000);
  cart = [];
  view = "done";
  saveCart();
  renderDrawer();
});

$("#cartTrigger").addEventListener("click", openDrawer);
$("#drawerClose").addEventListener("click", closeAll);
overlay.addEventListener("click", closeAll);
document.addEventListener("keydown", (e) => e.key === "Escape" && closeAll());
$("#cartCount").textContent = count();

/* ---------- product cards (Home + Shop) ---------- */
const cardHTML = (p) => `<article class="card">
  <div class="card-img" data-open="${p.id}"><img src="${p.img}" alt="${p.name}" loading="lazy" /></div>
  <div class="card-body">
    <div class="card-row"><h3>${p.name}</h3><span class="price">${peso(p.price)}</span></div>
    <span class="unit">${p.unit}</span>
    <p>${p.desc}</p>
    <div class="card-actions">
      <button class="btn" data-add="${p.id}">Add to cart</button>
      <button class="link" data-open="${p.id}">View details</button>
    </div>
  </div></article>`;

document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) return addToCart(add.dataset.add);
  const open = e.target.closest("[data-open]");
  if (open) {
    if ($("#productGrid")) { lastFocus = open; openProduct(open.dataset.open); }
    else location.href = `shop.html?item=${encodeURIComponent(open.dataset.open)}`;
  }
});

const featured = $("#featuredGrid");
if (featured) featured.innerHTML = PRODUCTS.filter((p) => p.featured).map(cardHTML).join("");

/* ---------- home: real customer proof (hidden until filled) ---------- */
const proof = $("#proofSection");
if (proof && CUSTOMER_PROOF.length) {
  $("#proofList").innerHTML = CUSTOMER_PROOF.map((r) => `<blockquote>
      ${r.image ? `<img src="${r.image}" alt="Message from ${r.name}" />` : ""}
      ${r.quote ? `<p>${r.quote}</p>` : ""}
      <footer>${r.name}${r.order ? `, ${r.order}` : ""}</footer></blockquote>`).join("");
  proof.hidden = false;
}

/* ---------- shop: filters + details pop-up ---------- */
const grid = $("#productGrid");
if (grid) {
  const cats = ["All", ...new Set(PRODUCTS.map((p) => p.cat))];
  const filters = $("#shopFilters");
  const renderGrid = (cat) => {
    $$("button", filters).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
    grid.innerHTML = PRODUCTS.filter((p) => cat === "All" || p.cat === cat).map(cardHTML).join("");
  };
  filters.innerHTML = cats.map((c) => `<button class="btn" data-cat="${c}" aria-pressed="false">${c}</button>`).join("");
  filters.addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) renderGrid(b.dataset.cat); });
  renderGrid("All");

  document.body.insertAdjacentHTML("beforeend", `<div class="modal" id="productModal" role="dialog" aria-modal="true" aria-labelledby="mTitle"></div>`);
  const modal = $("#productModal");

  window.openProduct = (id) => {
    const p = prod(id);
    let qty = 1;
    modal.innerHTML = `<div class="modal-img"><img src="${p.img}" alt="${p.name}" /></div>
      <div class="modal-body">
        <h2 id="mTitle">${p.name}</h2>
        <p><span class="price">${peso(p.price)}</span> · ${p.unit}</p>
        <p>${p.desc}</p>
        <label class="field">Inscription (optional)
          <textarea id="mNote" rows="2" maxlength="60" placeholder="e.g. Happy Birthday, Mama!"></textarea></label>
        <div class="qty"><button class="btn" data-q="-1" aria-label="Decrease quantity">−</button><span id="mQty">1</span><button class="btn" data-q="1" aria-label="Increase quantity">+</button></div>
        <div class="row"><button class="btn" id="mAdd">Add to cart</button><button class="btn" data-close>Close</button></div>
      </div>`;
    modal.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.q) { qty = Math.max(1, qty + +b.dataset.q); $("#mQty").textContent = qty; }
      if (b.dataset.close !== undefined) closeAll();
      if (b.id === "mAdd") { addToCart(id, qty, $("#mNote").value.trim()); closeAll(); }
    };
    modal.classList.add("show");
    overlay.classList.add("show");
    $("[data-close]", modal).focus();
  };

  const wanted = new URLSearchParams(location.search).get("item");
  if (wanted && prod(wanted)) openProduct(wanted);
}

/* ---------- custom cakes: 3-step inquiry form ---------- */
const inq = $("#inquiryForm");
if (inq) {
  const steps = $$(".form-step");
  let step = 0;
  const go = (n) => {
    step = n;
    steps.forEach((s, i) => (s.hidden = i !== n));
    $("#stepLabel").textContent = `Step ${n + 1} of ${steps.length}`;
    $("#iBack").hidden = n === 0;
    $("#iNext").hidden = n === steps.length - 1;
    $("#iSubmit").hidden = n !== steps.length - 1;
  };
  const stepFields = (n) => $$("input, select, textarea", steps[n]);
  inq.elements.eventDate.min = daysFromNow(3);

  $("#iNext").addEventListener("click", () => {
    if (stepFields(step).every((f) => f.reportValidity())) go(step + 1);
  });
  $("#iBack").addEventListener("click", () => go(step - 1));
  inq.elements.photos.addEventListener("change", (e) => {
    $("#fileList").textContent = [...e.target.files].map((f) => f.name).join(", ");
  });
  inq.addEventListener("submit", (e) => {
    e.preventDefault();
    if (step < steps.length - 1) return $("#iNext").click();   // Enter key moves to the next step
    for (let i = 0; i < steps.length; i++) {
      const bad = stepFields(i).find((f) => !f.checkValidity());
      if (bad) { go(i); bad.reportValidity(); return; }
    }
    inq.hidden = true;
    $("#stepLabel").hidden = true;
    $("#iRef").textContent = "YC-" + Math.floor(1000 + Math.random() * 9000);
    $("#iDone").hidden = false;
    $("#iDone").scrollIntoView();
  });
  go(0);
}

/* ---------- FAQ: filters + search ---------- */
const faqList = $("#faqList");
if (faqList) {
  let cat = "All", q = "";
  const cats = ["All", ...new Set(FAQS.map((f) => f[0]))];
  const filters = $("#faqFilters");
  filters.innerHTML = cats.map((c) => `<button class="btn" data-cat="${c}" aria-pressed="false">${c}</button>`).join("");
  const render = () => {
    $$("button", filters).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
    const rows = FAQS.filter(([c, a, b]) => (cat === "All" || c === cat) && (a + " " + b).toLowerCase().includes(q));
    faqList.innerHTML = rows.length
      ? rows.map(([, a, b]) => `<details><summary>${a}</summary><p>${b}</p></details>`).join("")
      : `<p>No matching questions. Send us a message below.</p>`;
  };
  filters.addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) { cat = b.dataset.cat; render(); } });
  $("#faqSearch").addEventListener("input", (e) => { q = e.target.value.toLowerCase().trim(); render(); });
  render();
}

/* ---------- contact ---------- */
const info = $("#contactInfo");
if (info) {
  const rows = [["Phone", BUSINESS.phone], ["Email", BUSINESS.email], ["Social", BUSINESS.social], ["Hours", BUSINESS.hours], ["Location", BUSINESS.address]]
    .filter(([, v]) => v);
  info.innerHTML = rows.map(([k, v]) => `<div class="item"><h3>${k}</h3><p>${v}</p></div>`).join("");
  info.hidden = !rows.length;
}
$("#contactForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  toast("Message sent. We will reply as soon as we can.");
});
