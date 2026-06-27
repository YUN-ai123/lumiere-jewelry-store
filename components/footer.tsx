import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand"><p className="wordmark wordmark--footer"><span>LUMIÈRE</span><small>OBJECTS OF LIGHT</small></p><p>把光佩戴在身上，也把温柔留给自己。</p></div>
      <div className="footer-links"><div><p className="footer-title">COLLECTIONS</p><Link href="/products?category=项链">项链</Link><Link href="/products?category=耳环">耳环</Link><Link href="/products?category=戒指">戒指</Link><Link href="/products?category=手链">手链</Link></div><div><p className="footer-title">CARE</p><Link href="/#faq">配送与退换</Link><Link href="/#faq">保养指南</Link><Link href="/#faq">常见问题</Link><a href="mailto:bonjour@lumiere-jewelry.com">联系我们</a></div></div>
      <div className="footer-bottom"><span>© 2026 LUMIÈRE</span><span>Shanghai · Made with intention</span><span>隐私 · 条款</span></div>
    </footer>
  );
}
