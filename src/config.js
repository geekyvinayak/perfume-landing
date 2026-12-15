/* =========================================================
   EDIT THESE VALUES: prices, number and offer date for the
   whole site live here.
   ========================================================= */
export const CONFIG = {
  whatsapp: "917016690212",                     // country code + number, no "+" or spaces
  productName: "Mountain Ice Eau de Parfum 50ml",
  mrp: 1999,                                    // ₹ original price (shown struck through)
  price: 1299,                                  // ₹ launch price
  offerEndsAt: "2026-12-31T23:59:59+05:30",     // launch offer deadline (IST)
  shippingLine: "Free delivery across India",   // set to "" to hide
};

export const inr = (n) => "₹" + n.toLocaleString("en-IN");
export const discountPct = Math.round((1 - CONFIG.price / CONFIG.mrp) * 100);
export const savings = CONFIG.mrp - CONFIG.price;

export const waLink = (text) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

export const QUICK_MSG = `Hi Mahek! I'm interested in ${CONFIG.productName} at the launch price of ${inr(CONFIG.price)}. Please share the details.`;
export const BULK_MSG = `Hi Mahek! I'd like a quote for bulk / corporate gifting of ${CONFIG.productName}.\nQuantity: \nOccasion: \nCity: `;

/** Path to a file in assets/web (served as the public folder). */
export const media = (file) => `${import.meta.env.BASE_URL}${file}`;
