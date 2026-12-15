import { QUICK_MSG, waLink } from "../config.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <div className="nav__brand nav__brand--light">
            <span className="nav__mark">M</span>
            <span className="nav__name">Mahek Perfume<small>Since 1982 · Ahmedabad</small></span>
          </div>
          <p className="footer__small">Fragrance is more than a scent. It is your signature.</p>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href={waLink(QUICK_MSG)} target="_blank" rel="noopener">WhatsApp: +91 70166 90212</a></li>
            <li><a href="mailto:info@mahekperfume.com">info@mahekperfume.com</a></li>
            <li><a href="https://mahekperfume.com" target="_blank" rel="noopener">mahekperfume.com</a></li>
            <li><a href="https://instagram.com/mahek_perfume_ahmedabad" target="_blank" rel="noopener">@mahek_perfume_ahmedabad</a></li>
          </ul>
        </div>
        <div>
          <h4>Caution</h4>
          <p className="footer__small">Inflammable. Do not use near heat or flame. Avoid spraying in eyes. Keep out of reach of children. For external use only.</p>
        </div>
      </div>
      <p className="footer__copy">© {new Date().getFullYear()} Mahek Perfume. Made in India.</p>
    </footer>
  );
}
