import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { CONFIG, inr } from "../config.js";

export default function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 10));

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
      <a href="#top" className="nav__brand" aria-label="Mahek Perfume home">
        <span className="nav__mark">M</span>
        <span className="nav__name">Mahek<small>Since 1982</small></span>
      </a>
      <nav className="nav__links" aria-label="Primary">
        <a href="#top">The Scent</a>
        <a href="#gift">Gifting</a>
        <a href="#unboxing">Unboxing</a>
        <a href="#faq">FAQ</a>
      </nav>
      <a href="#order" className="btn btn--dark btn--sm">Buy Now · {inr(CONFIG.price)}</a>
      <motion.div className="nav__progress" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}
