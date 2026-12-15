import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { CONFIG, inr, media } from "../config.js";
import Reveal from "./Reveal.jsx";

export default function FinalCta() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1.05]);

  return (
    <section className="final" ref={ref}>
      <motion.img className="final__bg" src={media("hero-wide.jpg")} alt="" style={{ y, scale }} />
      <div className="final__veil" />
      <Reveal className="container final__inner">
        <p className="eyebrow eyebrow--light">Your signature, bottled</p>
        <h2>Fresh as the summit. <em>Unforgettable as amber.</em></h2>
        <p>
          Get Mountain Ice for <strong>{inr(CONFIG.price)}</strong> <s>{inr(CONFIG.mrp)}</s> while the launch offer lasts.
        </p>
        <a href="#order" className="btn btn--amber btn--lg">Get mine now</a>
      </Reveal>
    </section>
  );
}
