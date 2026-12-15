const ITEMS = ["Since 1982", "Eau de Parfum · 50 ml", "Book-style gift box", "Made in India", "Order in 30 seconds on WhatsApp", "Unisex"];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee" aria-label="Highlights">
      <div className="marquee__track">
        {row.map((t, i) => (
          <span key={i} className="marquee__item">{t}<span className="marquee__sep">❄</span></span>
        ))}
      </div>
    </div>
  );
}
