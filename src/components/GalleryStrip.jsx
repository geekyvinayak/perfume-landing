import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { media } from "../config.js";
import Reveal from "./Reveal.jsx";

/* Vertical scroll drives the strip sideways; each photo also drifts
   at its own speed for a layered parallax. */

const SHOTS = [
  { src: "alpine-poster.jpg", alt: "Mountain Ice bottle and box on ice with snowy mountains behind", speed: -40 },
  { src: "hero-wide.jpg", alt: "Mountain Ice box open on dark slate with ice crystals", speed: 30, wide: true },
  { src: "box-front.jpg", alt: "Front of the Mountain Ice gift box", speed: -60 },
  { src: "bottle-rock.jpg", alt: "Mountain Ice bottle at golden hour", speed: 50 },
  { src: "box-open-real.jpg", alt: "The opened box on the shop counter", speed: -30 },
];

function Shot({ s, progress }) {
  const y = useTransform(progress, [0, 1], [s.speed, -s.speed]);
  return (
    <motion.figure className={`gallery__shot${s.wide ? " gallery__shot--wide" : ""}`} style={{ y }}>
      <img src={media(s.src)} alt={s.alt} loading="lazy" />
    </motion.figure>
  );
}

export default function GalleryStrip() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-48%"]);

  return (
    <section className="gallery" ref={ref}>
      <Reveal className="section__head">
        <p className="eyebrow">Gallery</p>
        <h2>Bottled <em>altitude</em></h2>
      </Reveal>
      <motion.div className="gallery__track" style={{ x }}>
        {SHOTS.map((s) => <Shot key={s.src} s={s} progress={scrollYProgress} />)}
      </motion.div>
    </section>
  );
}
