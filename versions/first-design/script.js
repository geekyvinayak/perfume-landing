/* =========================================================
   EDIT THESE VALUES: everything on the page updates from here.
   ========================================================= */
const CONFIG = {
  whatsapp: "917016690212",                  // country code + number, no "+" or spaces
  productName: "Mountain Ice Eau de Parfum 50ml",
  mrp: 1999,                                 // ₹ original price (shown struck-through)
  price: 1299,                               // ₹ launch price
  offerEndsAt: "2026-12-31T23:59:59+05:30",  // launch offer deadline (IST)
  shippingLine: " · Free delivery across India", // set to "" to hide
};

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const inr = (n) => "₹" + n.toLocaleString("en-IN");
const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

/* ---------- Bind prices ---------- */
const qtyInput = $("#qty");
function bindPrices() {
  const qty = Math.min(20, Math.max(1, parseInt(qtyInput.value, 10) || 1));
  const values = {
    price: inr(CONFIG.price),
    mrp: inr(CONFIG.mrp),
    savings: inr(CONFIG.mrp - CONFIG.price),
    discountPct: Math.round((1 - CONFIG.price / CONFIG.mrp) * 100),
    total: inr(CONFIG.price * qty),
    totalMrp: inr(CONFIG.mrp * qty),
    shippingLine: CONFIG.shippingLine,
  };
  $$("[data-bind]").forEach((el) => { el.textContent = values[el.dataset.bind] ?? ""; });
}
bindPrices();

/* ---------- Quantity ---------- */
$$("[data-qty]").forEach((btn) =>
  btn.addEventListener("click", () => {
    qtyInput.value = Math.min(20, Math.max(1, (parseInt(qtyInput.value, 10) || 1) + Number(btn.dataset.qty)));
    bindPrices();
  })
);
qtyInput.addEventListener("input", bindPrices);
qtyInput.addEventListener("blur", () => { qtyInput.value = Math.min(20, Math.max(1, parseInt(qtyInput.value, 10) || 1)); bindPrices(); });

/* ---------- Gift toggle ---------- */
$("#isGift").addEventListener("change", (e) => {
  $("#giftField").hidden = !e.target.checked;
  if (e.target.checked) $("#giftMsg").focus();
});

/* ---------- WhatsApp links ---------- */
const quickMsg = `Hi Mahek! I'm interested in ${CONFIG.productName} at the launch price of ${inr(CONFIG.price)}. Please share the details.`;
const bulkMsg = `Hi Mahek! I'd like a quote for bulk / corporate gifting of ${CONFIG.productName}.\nQuantity: \nOccasion: \nCity: `;
$$("[data-wa]").forEach((a) => {
  a.href = waLink(a.dataset.wa === "bulk" ? bulkMsg : quickMsg);
  a.target = "_blank";
  a.rel = "noopener";
});

$("#orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const qty = Math.min(20, Math.max(1, parseInt(qtyInput.value, 10) || 1));
  const name = $("#name").value.trim();
  const isGift = $("#isGift").checked;
  const note = $("#giftMsg").value.trim();

  const lines = [
    "Hi Mahek! I'd like to place an order 🛍",
    "",
    `*Product:* ${CONFIG.productName}`,
    `*Quantity:* ${qty}`,
    `*Total:* ${inr(CONFIG.price * qty)} (launch offer)`,
  ];
  if (name) lines.push(`*Name:* ${name}`);
  if (isGift) lines.push(`*Gift:* Yes${note ? `\n*Gift message:* "${note}"` : ""}`);
  lines.push("", "My delivery address is:");

  window.open(waLink(lines.join("\n")), "_blank", "noopener");
});

/* ---------- Countdown ---------- */
const end = new Date(CONFIG.offerEndsAt).getTime();
const pad = (n) => String(n).padStart(2, "0");
function tick() {
  const diff = end - Date.now();
  if (diff <= 0) {
    document.body.classList.add("offer-ended");
    return clearInterval(timerId);
  }
  const parts = {
    d: Math.floor(diff / 864e5),
    h: Math.floor((diff / 36e5) % 24),
    m: Math.floor((diff / 6e4) % 60),
    s: Math.floor((diff / 1e3) % 60),
  };
  $$("[data-cd]").forEach((el) => { el.textContent = pad(parts[el.dataset.cd]); });
}
const timerId = setInterval(tick, 1000);
tick();

/* ---------- Nav shadow + sticky mobile bar ---------- */
const nav = $("#nav");
const sticky = $("#stickyBuy");
const orderSection = $("#order");
let orderInView = false;
new IntersectionObserver(([en]) => { orderInView = en.isIntersecting; onScroll(); }, { threshold: 0.15 }).observe(orderSection);
function onScroll() {
  nav.classList.toggle("is-scrolled", scrollY > 10);
  sticky.classList.toggle("is-visible", scrollY > 600 && !orderInView);
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Reveal on scroll ---------- */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); revealObs.unobserve(en.target); }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach((el) => revealObs.observe(el));

/* ---------- Autoplay videos only when visible ---------- */
const vidObs = new IntersectionObserver((entries) => {
  entries.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) { v.preload = "auto"; v.play().catch(() => {}); }
    else v.pause();
  });
}, { threshold: 0.35 });
$$("video[data-autoplay]").forEach((v) => vidObs.observe(v));

/* ---------- Snowfall ---------- */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
function snow(canvas, count, color) {
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext("2d");
  let w, h, flakes, running = false;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  function resize() {
    w = canvas.offsetWidth; h = canvas.offsetHeight;
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function make() {
    return { x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.2 + 0.6, s: Math.random() * 0.5 + 0.25, d: Math.random() * Math.PI * 2, o: Math.random() * 0.5 + 0.35 };
  }
  resize();
  flakes = Array.from({ length: count }, make);
  addEventListener("resize", resize);
  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.d += 0.01; f.y += f.s; f.x += Math.sin(f.d) * 0.35;
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color},${f.o})`; ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  new IntersectionObserver(([en]) => {
    const was = running; running = en.isIntersecting;
    if (running && !was) requestAnimationFrame(frame);
  }).observe(canvas);
}
snow($("#snow"), 70, "130,185,198");
snow($("#snow2"), 60, "220,238,242");

$("#year").textContent = new Date().getFullYear();
