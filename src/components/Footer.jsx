import "./Footer.css";
import { Instagram, Phone, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <h3>Biz bilan bog‘laning 📞</h3>
      <p>Har doim sizga xizmat qilishdan mamnunmiz!</p>

      <div className="footer-links">
        <a href="https://t.me/dal_coder" target="_blank" rel="noreferrer">
          <Send /> Telegram
        </a>
        <a href="https://instagram.com/dal_coder" target="_blank" rel="noreferrer">
          <Instagram /> Instagram
        </a>
        <a href="tel:+998936358292">
          <Phone /> +998 93 635 82 92
        </a>
      </div>

      <p className="copy">© 2025 FastFood Store. Barcha huquqlar himoyalangan.</p>
    </footer>
  );
}
