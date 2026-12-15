/* =========================================================
   EDIT THESE VALUES: everything on the page updates from here.
   ========================================================= */
const CONFIG = {
  whatsapp: "917016690212",                       // country code + number, no "+" or spaces
  productName: "Mountain Ice Eau de Parfum 50ml",
  mrp: 1999,                                      // ₹ original price (shown struck through)
  price: 1299,                                    // ₹ launch price
  offerEndsAt: "2026-12-31T23:59:59+05:30",       // launch price deadline (IST)
  shippingLine: " · Free delivery across India",  // set to "" to hide
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const inr = (n) => "₹" + n.toLocaleString("en-IN");
const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const clampQty = (v) => Math.min(20, Math.max(1, parseInt(v, 10) || 1));

const end = new Date(CONFIG.offerEndsAt);
const offerLive = end.getTime() > Date.now();

/* After the deadline, show the full price only */
if (!offerLive) CONFIG.price = CONFIG.mrp;

/* ---------- Prices ---------- */
const qtyInput = $("#qty");
function render() {
  const qty = clampQty(qtyInput.value);
  const values = {
    price: inr(CONFIG.price),
    mrp: offerLive ? inr(CONFIG.mrp) : "",
    total: inr(CONFIG.price * qty),
    offerDate: end.toLocaleDateString("en-IN", { day: "numeric", month: "long" }),
    shippingLine: CONFIG.shippingLine,
  };
  $$("[data-bind]").forEach((el) => { el.textContent = values[el.dataset.bind] ?? ""; });
}
render();
if (!offerLive) $(".notice").hidden = true;

$$("[data-qty]").forEach((b) => b.addEventListener("click", () => {
  qtyInput.value = clampQty(Number(qtyInput.value) + Number(b.dataset.qty));
  render();
}));
qtyInput.addEventListener("input", render);
qtyInput.addEventListener("blur", () => { qtyInput.value = clampQty(qtyInput.value); render(); });

/* ---------- Plain-language deadline ---------- */
const deadline = $("[data-countdown-text]");
if (offerLive) {
  const days = Math.ceil((end - Date.now()) / 864e5);
  deadline.textContent = days <= 1
    ? "Launch price ends tonight"
    : `Launch price ends in ${days} days`;
}

/* ---------- Gift ---------- */
$("#isGift").addEventListener("change", (e) => {
  $("#giftField").hidden = !e.target.checked;
  if (e.target.checked) $("#giftMsg").focus();
});

/* ---------- WhatsApp ---------- */
const quickMsg = `Hello Mahek, I'd like to know more about ${CONFIG.productName}.`;
const bulkMsg = `Hello Mahek, I'm looking for a bulk price on ${CONFIG.productName}.\nQuantity: \nOccasion: \nCity: `;
$$("[data-wa]").forEach((a) => {
  a.href = waLink(a.dataset.wa === "bulk" ? bulkMsg : quickMsg);
  a.target = "_blank";
  a.rel = "noopener";
});

$("#orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const qty = clampQty(qtyInput.value);
  const name = $("#name").value.trim();
  const gift = $("#isGift").checked;
  const note = $("#giftMsg").value.trim();

  const lines = [
    "Hello Mahek, I'd like to order:",
    "",
    `${qty} × Mountain Ice, Eau de Parfum 50 ml`,
    `Total: ${inr(CONFIG.price * qty)}`,
  ];
  if (name) lines.push(`Name: ${name}`);
  if (gift) lines.push(`This is a gift.${note ? ` Message: "${note}"` : ""}`);
  lines.push("", "Delivery address:");

  window.open(waLink(lines.join("\n")), "_blank", "noopener");
});

/* ---------- Videos play only while on screen ---------- */
const vidObs = new IntersectionObserver((entries) => {
  entries.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) { v.preload = "auto"; v.play().catch(() => {}); }
    else v.pause();
  });
}, { threshold: 0.4 });
$$("video[data-autoplay]").forEach((v) => vidObs.observe(v));

/* ---------- Mobile order bar: hidden at top and while the order form is visible ---------- */
const bar = $("#mobileBar");
let orderVisible = false;
new IntersectionObserver(([en]) => { orderVisible = en.isIntersecting; update(); }, { threshold: 0.1 }).observe($("#order"));
function update() { bar.classList.toggle("is-visible", scrollY > 500 && !orderVisible); }
addEventListener("scroll", update, { passive: true });
update();

$("#year").textContent = new Date().getFullYear();
