import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand"><p className="wordmark wordmark--footer"><span>LUMIÈRE</span><small>OBJECTS OF LIGHT</small></p><p>Wear the light. Keep the feeling.</p></div>
      <div className="footer-links"><div><p className="footer-title">COLLECTIONS</p><Link href="/products?category=necklaces">Necklaces</Link><Link href="/products?category=earrings">Earrings</Link><Link href="/products?category=rings">Rings</Link><Link href="/products?category=bracelets">Bracelets</Link></div><div><p className="footer-title">CLIENT CARE</p><Link href="/shipping">Shipping & Returns</Link><Link href="/returns">Returns</Link><Link href="/jewelry-care">Jewelry Care</Link><Link href="/faq">FAQ</Link><Link href="/contact">Contact Us</Link></div></div>
      <div className="footer-bottom"><span>© 2026 LUMIÈRE</span><span>Designed with intention · Made to be worn</span><span><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span></div>
    </footer>
  );
}
