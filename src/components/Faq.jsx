import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "./Reveal.jsx";

const QA = [
  ["Is Mountain Ice for men or women?", "Both. The fresh mint and bergamot opening and the warm amber base make it a true unisex scent. It works for anyone who likes fragrances that are clean but have depth."],
  ["How long does it last?", "Mountain Ice is an Eau de Parfum, the stronger concentration made for all-day wear. How long it lasts depends on your skin and the weather. For the longest wear, spray on your pulse points (wrists, neck, behind the ears) right after a shower, and don't rub it in."],
  ["How do I order?", "Tap any “Order on WhatsApp” button. WhatsApp opens with your order already typed out. Send it, share your delivery address, and our team confirms your order, payment and delivery details in the chat."],
  ["Can you send it directly as a gift?", "Yes. Tick “This is a gift” when you order, add your message, and share the recipient's address on WhatsApp. The book-style box is already gift-ready, so no wrapping is needed."],
  ["Do you offer bulk or corporate gifting?", "We do. Message us with the quantity and occasion and we'll share bulk pricing."],
  ["What are the ingredients?", "Ethanol Denat, Aqua (Water), Parfum, BHT, Amyl Cinnamal, Benzyl, Benzyl Salicylate, Citral, Citronellol, Limonene. For external use only. Avoid spraying in eyes and keep away from heat or flame."],
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section faq" id="faq">
      <div className="container container--narrow">
        <Reveal className="section__head">
          <p className="eyebrow">Questions</p>
          <h2>Good to <em>know</em></h2>
        </Reveal>
        <div className="faq__list">
          {QA.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <Reveal key={q} delay={i * 0.05} className={`faq__item${isOpen ? " is-open" : ""}`}>
                <button className="faq__q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                  {q}
                  <motion.span className="faq__icon" animate={{ rotate: isOpen ? 45 : 0 }}>+</motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq__a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                    >
                      <p>{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
