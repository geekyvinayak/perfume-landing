import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { CONFIG, discountPct, inr, media, waLink } from "../config.js";
import { pad, useCountdown } from "../hooks.js";
import Reveal from "./Reveal.jsx";
import WaIcon from "./WaIcon.jsx";

const clamp = (v) => Math.min(20, Math.max(1, parseInt(v, 10) || 1));

export default function Order() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const t = useCountdown(CONFIG.offerEndsAt);

  const [qty, setQty] = useState(1);
  const [name, setName] = useState("");
  const [isGift, setIsGift] = useState(false);
  const [note, setNote] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const q = clamp(qty);
    const lines = [
      "Hi Mahek! I'd like to place an order 🛍",
      "",
      `*Product:* ${CONFIG.productName}`,
      `*Quantity:* ${q}`,
      `*Total:* ${inr(CONFIG.price * q)} (launch offer)`,
    ];
    if (name.trim()) lines.push(`*Name:* ${name.trim()}`);
    if (isGift) lines.push(`*Gift:* Yes${note.trim() ? `\n*Gift message:* "${note.trim()}"` : ""}`);
    lines.push("", "My delivery address is:");
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  };

  const q = clamp(qty);

  return (
    <section className="section order" id="order" ref={ref}>
      <div className="container order__grid">
        <Reveal className="order__media">
          <motion.img src={media("alpine-poster.jpg")} alt="Mountain Ice 50ml Eau de Parfum" loading="lazy" style={{ y: imgY }} />
        </Reveal>

        <Reveal className="order__card" delay={0.12}>
          <span className="pill pill--amber">New Year launch offer</span>
          <h2>Mountain Ice <em>Eau de Parfum</em></h2>
          <p className="order__sub">50 ml · Unisex · Book-style gift box</p>

          <div className="price-line price-line--big">
            <span className="price-line__now">{inr(CONFIG.price)}</span>
            <span className="price-line__was">{inr(CONFIG.mrp)}</span>
            <span className="pill pill--ice">{discountPct}% OFF</span>
          </div>

          {!t.ended && (
            <div className="timer-box">
              <small>Launch price ends in</small>
              <div className="timer">
                {[["d", "Days"], ["h", "Hrs"], ["m", "Min"], ["s", "Sec"]].map(([k, l]) => (
                  <div key={k}>
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={t[k]}
                        initial={{ y: -14, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 14, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        {pad(t[k])}
                      </motion.span>
                    </AnimatePresence>
                    <small>{l}</small>
                  </div>
                ))}
              </div>
            </div>
          )}

          <form className="order__form" onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="qty">Quantity</label>
              <div className="qty" role="group" aria-label="Quantity">
                <button type="button" onClick={() => setQty(clamp(q - 1))} aria-label="Decrease quantity">−</button>
                <input
                  id="qty" type="number" min="1" max="20" inputMode="numeric"
                  value={qty} onChange={(e) => setQty(e.target.value)} onBlur={() => setQty(q)}
                />
                <button type="button" onClick={() => setQty(clamp(q + 1))} aria-label="Increase quantity">+</button>
              </div>
            </div>

            <div className="field">
              <label htmlFor="name">Your name <span className="opt">(optional)</span></label>
              <input id="name" type="text" autoComplete="name" placeholder="e.g. Priya Shah" value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <label className="toggle">
              <input type="checkbox" checked={isGift} onChange={(e) => setIsGift(e.target.checked)} />
              <span>🎁 This is a gift: add a personal message</span>
            </label>
            <AnimatePresence initial={false}>
              {isGift && (
                <motion.div
                  className="field"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  style={{ overflow: "hidden" }}
                >
                  <label htmlFor="giftMsg">Gift message</label>
                  <textarea id="giftMsg" rows="2" maxLength={200} placeholder="Happy Anniversary! ❤" value={note} onChange={(e) => setNote(e.target.value)} autoFocus />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="order__total">
              <span>Total</span>
              <span>
                <s>{inr(CONFIG.mrp * q)}</s>{" "}
                <motion.strong key={q} initial={{ scale: 1.15 }} animate={{ scale: 1 }}>{inr(CONFIG.price * q)}</motion.strong>
              </span>
            </div>

            <motion.button type="submit" className="btn btn--wa btn--lg btn--block" whileTap={{ scale: 0.97 }}>
              <WaIcon /> Order on WhatsApp
            </motion.button>
            <p className="order__how">
              Tap the button and WhatsApp opens with your order already typed out. Send it, share your
              address, and we confirm the delivery details with you.
            </p>
          </form>

          <ul className="assure">
            <li>✓ Authentic, straight from Mahek</li>
            <li>✓ Securely packed</li>
            <li>✓ Real humans on support</li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
