import { lazy, Suspense, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { BG, CHAPTERS } from "../story.js";
import { CONFIG, QUICK_MSG, inr, media, savings, waLink } from "../config.js";
import { hasWebGL } from "../hooks.js";
import WaIcon from "./WaIcon.jsx";

const BottleScene = lazy(() => import("../three/BottleScene.jsx"));
const WEBGL = typeof window !== "undefined" && hasWebGL();

function Chapter({ progress, index, side, children }) {
  const [s, e] = CHAPTERS[index].range;
  const first = index === 0;
  const last = index === CHAPTERS.length - 1;
  const f = 0.04;
  const input = first ? [s, e - f, e] : last ? [s, s + f, 1] : [s, s + f, e - f, e];
  const opacity = useTransform(progress, input, first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(progress, input, first ? [0, 0, -70] : last ? [70, 0, 0] : [70, 0, 0, -70]);
  const blur = useTransform(opacity, (o) => `blur(${(1 - o) * 8}px)`);
  const pointerEvents = useTransform(opacity, (o) => (o > 0.6 ? "auto" : "none"));
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));

  return (
    <motion.div
      className={`chapter chapter--${side}`}
      style={{ opacity, y, filter: blur, pointerEvents, visibility }}
    >
      {children}
    </motion.div>
  );
}

function Title({ text }) {
  return (
    <h1 className="hero__title" aria-label={text}>
      {text.split(" ").map((word, wi) => (
        <span className="word" key={wi}>
          {[...word].map((ch, ci) => (
            <motion.span
              key={ci}
              aria-hidden="true"
              className={wi === 1 ? "amber" : undefined}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ delay: 0.15 + (wi * 8 + ci) * 0.045, duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
            >
              {ch}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  );
}

function NoteChapter({ num, when, title, notes, text }) {
  return (
    <div className="note-chapter">
      <span className="note-chapter__num">{num}</span>
      <p className="eyebrow">{when}</p>
      <h2>{title}</h2>
      <p className="note-chapter__notes">{notes}</p>
      <p className="note-chapter__text">{text}</p>
    </div>
  );
}

export default function ScrollStory() {
  const section = useRef(null);
  const stage = useRef(null);
  const inView = useInView(stage, { margin: "200px 0px" });
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const bg = useTransform(scrollYProgress, BG.at, BG.colors);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.04], [1, 0]);
  const railFill = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    let idx = 0;
    CHAPTERS.forEach((c, i) => { if (p >= c.range[0] - 0.02) idx = i; });
    setActive(idx);
  });

  const goTo = (i) => {
    const el = section.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    const target = i === 0 ? 0 : CHAPTERS[i].range[0] + 0.05;
    window.scrollTo({ top: top + travel * target, behavior: "smooth" });
  };

  return (
    <section className="story" ref={section} aria-label="Mountain Ice, the fragrance">
      <motion.div className="story__stage" ref={stage} style={{ backgroundColor: bg }}>
        {WEBGL ? (
          <Suspense fallback={<div className="story__loading" />}>
            <BottleScene progress={scrollYProgress} active={inView} eventSource={stage} />
          </Suspense>
        ) : (
          <img className="story__fallback" src={media("bottle-rock.jpg")} alt="Mountain Ice bottle beside its box" />
        )}

        <div className="story__chapters">
          <Chapter progress={scrollYProgress} index={0} side="left">
            <div className="intro">
              <p className="eyebrow">Mahek Perfume · Eau de Parfum · 50 ml</p>
              <Title text="Mountain Ice" />
              <motion.p className="hero__tag" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
                Cool as the peaks. Warm as amber.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }}>
                <p className="hero__lede">
                  A rush of crisp alpine air that slowly melts into a glowing amber trail.
                  Fresh enough for everyday wear, special enough to give.
                </p>
                <div className="price-line">
                  <span className="price-line__now">{inr(CONFIG.price)}</span>
                  <span className="price-line__was">{inr(CONFIG.mrp)}</span>
                  <span className="pill pill--amber">Save {inr(savings)}</span>
                </div>
                <div className="hero__ctas">
                  <a href="#order" className="btn btn--amber btn--lg">Claim launch price</a>
                  <a href={waLink(QUICK_MSG)} target="_blank" rel="noopener" className="btn btn--ghost btn--lg">
                    <WaIcon /> Order on WhatsApp
                  </a>
                </div>
                <ul className="hero__proof">
                  <li><strong>40+ yrs</strong><span>of perfumery</span></li>
                  <li><strong>EDP</strong><span>long-wear strength</span></li>
                  <li><strong>Gift-ready</strong><span>book-style box</span></li>
                </ul>
              </motion.div>
            </div>
          </Chapter>

          <Chapter progress={scrollYProgress} index={1} side="right">
            <NoteChapter
              num="01" when="Top notes · first spray" title={<>The <em>Ascent</em></>}
              notes="Frosted Mint · Bergamot · Pink Pepper"
              text="A bright, cold rush, like the first breath of air at the top of a mountain."
            />
          </Chapter>

          <Chapter progress={scrollYProgress} index={2} side="left">
            <NoteChapter
              num="02" when="Heart notes · after 30 minutes" title={<>The <em>Glacier</em></>}
              notes="Lavender · Sea Salt Accord · Geranium"
              text="Clean, mineral and airy. It stays fresh and elegant, never sharp."
            />
          </Chapter>

          <Chapter progress={scrollYProgress} index={3} side="right">
            <NoteChapter
              num="03" when="Base notes · hours later" title={<>The <em>Fireside</em></>}
              notes="Amber · Cedarwood · Soft Musk"
              text="The amber colour in the bottle becomes a warm, skin-close trail that people notice when you walk by."
            />
          </Chapter>

          <Chapter progress={scrollYProgress} index={4} side="center">
            <div className="signature">
              <p className="eyebrow">Your signature, bottled</p>
              <h2>Fresh as the summit. <em>Unforgettable as amber.</em></h2>
              <ul className="signature__specs">
                <li>Eau de Parfum</li><li>50 ml</li><li>Unisex</li><li>Book-style gift box</li>
              </ul>
              <a href="#order" className="btn btn--amber btn--lg">Get it for {inr(CONFIG.price)}</a>
            </div>
          </Chapter>
        </div>

        <nav className="rail" aria-label="Story chapters">
          <div className="rail__track"><motion.div className="rail__fill" style={{ scaleY: railFill }} /></div>
          {CHAPTERS.map((c, i) => (
            <button key={c.id} className={`rail__dot${i === active ? " is-active" : ""}`} onClick={() => goTo(i)}>
              <span>{c.label}</span>
            </button>
          ))}
        </nav>

        <motion.div className="scroll-hint" style={{ opacity: hintOpacity }} aria-hidden="true">
          <span>Scroll to explore</span>
          <motion.i animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
