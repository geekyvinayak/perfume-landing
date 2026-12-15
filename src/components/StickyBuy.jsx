import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { CONFIG, inr } from "../config.js";

/* Phone-only buy bar: appears after the scroll story (which has its own
   buttons) and hides while the order form is on screen. */
export default function StickyBuy() {
  const { scrollY } = useScroll();
  const [past, setPast] = useState(false);
  const [orderVisible, setOrderVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", () => {
    const story = document.querySelector(".story");
    setPast(story ? story.getBoundingClientRect().bottom < window.innerHeight * 0.5 : false);
  });

  useEffect(() => {
    const el = document.getElementById("order");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOrderVisible(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {past && !orderVisible && (
        <motion.div
          className="sticky-buy"
          initial={{ y: "140%" }}
          animate={{ y: 0 }}
          exit={{ y: "140%" }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
        >
          <div>
            <strong>{inr(CONFIG.price)}</strong> <s>{inr(CONFIG.mrp)}</s>
            <small>Mountain Ice · 50 ml</small>
          </div>
          <a href="#order" className="btn btn--amber">Buy Now</a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
