import { useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { BULK_MSG, media, waLink } from "../config.js";
import { useMediaQuery } from "../hooks.js";

/* Full-screen cards that pin and stack: each new card slides up over
   the last, which shrinks and dims behind it. */

function ParallaxImg({ src, alt, className }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  return (
    <div ref={ref} className={`pimg ${className || ""}`}>
      <motion.img src={src} alt={alt} loading="lazy" style={{ scale, y }} />
    </div>
  );
}

/* Loads and plays only while on screen, so 11 MB of video isn't fetched up front. */
function InViewVideo({ src, poster }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView]);
  return (
    <video ref={ref} muted loop playsInline preload={inView ? "auto" : "none"} poster={poster}>
      <source src={src} type="video/mp4" />
    </video>
  );
}

function Gifting() {
  return (
    <div className="card-gift">
      <div className="card-gift__media">
        <ParallaxImg src={media("box-open-studio.jpg")} alt="Mountain Ice box opened like a book, the bottle in a velvet-lined compartment" />
        <span className="gift__badge">No wrapping<br />needed</span>
      </div>
      <div className="card-gift__copy">
        <p className="eyebrow">The gift that opens like a book</p>
        <h2>Make them say <em>“wow”</em> before the first spray</h2>
        <p className="card__lede">
          The Mountain Ice box is a hardcover keepsake. It opens like a book to show a printed welcome
          note on the left and the bottle resting in a dark velvet-lined compartment on the right.
        </p>
        <ul className="checks">
          <li><strong>Hardcover book-style box</strong>, made to be kept after the gift is opened</li>
          <li><strong>Printed welcome note</strong> inside the cover</li>
          <li><strong>Add your own gift message</strong> when you order and we'll pass it on</li>
          <li><strong>Bulk &amp; corporate gifting</strong> is available on request</li>
        </ul>
        <div className="occasions" aria-label="Perfect for">
          <span>🎄 Christmas</span><span>🥂 New Year</span><span>🎂 Birthdays</span>
          <span>💍 Anniversaries</span><span>💐 Weddings</span><span>🏢 Corporate</span>
        </div>
        <div className="gift__ctas">
          <a href="#order" className="btn btn--dark">Send it as a gift</a>
          <a href={waLink(BULK_MSG)} target="_blank" rel="noopener" className="btn btn--link">Bulk / corporate enquiry →</a>
        </div>
      </div>
    </div>
  );
}

function Unboxing() {
  return (
    <div className="card-unbox" id="unboxing">
      <div className="card-unbox__copy">
        <p className="eyebrow eyebrow--light">Real, unfiltered</p>
        <h2>See exactly what <em>arrives at your door</em></h2>
        <p className="card__lede">
          Filmed on a phone in our Ahmedabad store with no studio lights and no edits.
          This is the box you'll get.
        </p>
        <blockquote className="unbox__quote">
          “Welcome to a world where luxury meets fragrance… Because fragrance is more than a scent,
          it is your signature.”
          <small>Printed inside every box</small>
        </blockquote>
      </div>
      <div className="card-unbox__media">
        {[1, 2].map((n) => (
          <figure className="phone" key={n}>
            <InViewVideo src={media(`unbox-${n}.mp4`)} poster={media(`unbox-${n}-poster.jpg`)} />
            <figcaption>{n === 1 ? "The cover" : "The reveal"}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function Heritage() {
  const items = [
    ["1982", "A legacy of scent", "Mahek has been making fragrance in Ahmedabad for more than four decades."],
    ["EDP", "Eau de Parfum strength", "A higher concentration than an eau de toilette, so the scent stays with you longer."],
    ["50ml", "Made to be worn daily", "A generous bottle with a thick glass base and a satin-black sphere cap."],
    ["🇮🇳", "Made in India", "Crafted and packed in India, with full ingredients printed on every box."],
  ];
  return (
    <div className="card-heritage">
      <div className="card-heritage__head">
        <p className="eyebrow">Why Mahek</p>
        <h2>Four decades of <em>perfumery</em></h2>
        <ParallaxImg className="card-heritage__img" src={media("box-back.jpg")} alt="Back of the box with full ingredients and Mahek details" />
      </div>
      <div className="card-heritage__grid">
        {items.map(([num, title, text]) => (
          <div className="why__item" key={title}>
            <span className="why__num">{num}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const CARDS = [
  { id: "gift", tone: "light", Content: Gifting },
  { id: "unbox", tone: "dark", Content: Unboxing },
  { id: "heritage", tone: "ice", Content: Heritage },
];

function StackCard({ i, n, progress, stackable, tone, children }) {
  const target = 1 - (n - 1 - i) * 0.05;
  const scale = useTransform(progress, [i / n, 1], [1, target]);
  const shade = useTransform(progress, [i / n, 1], [0, (n - 1 - i) * 0.14]);
  return (
    <div className="stack__slot">
      <motion.article
        className={`stack__card stack__card--${tone}`}
        style={stackable ? { scale, top: `calc(-4vh + ${i * 26}px)` } : undefined}
      >
        {children}
        {stackable && <motion.div className="stack__shade" style={{ opacity: shade }} />}
      </motion.article>
    </div>
  );
}

export default function StackCards() {
  const ref = useRef(null);
  const stackable = useMediaQuery("(min-width: 960px) and (min-height: 680px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section ref={ref} id="gift" className={`stack${stackable ? " is-stacking" : ""}`}>
      {CARDS.map(({ id, tone, Content }, i) => (
        <StackCard key={id} i={i} n={CARDS.length} progress={scrollYProgress} stackable={stackable} tone={tone}>
          <Content />
        </StackCard>
      ))}
    </section>
  );
}
