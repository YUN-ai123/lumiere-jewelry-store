"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BagIcon, CloseIcon, MenuIcon } from "@/components/icons";
import { useCart } from "@/components/cart-provider";

const links = [
  { href: "/products", label: "All Jewelry" },
  { href: "/products?category=necklaces", label: "Necklaces" },
  { href: "/products?category=earrings", label: "Earrings" },
  { href: "/#gift", label: "Gifts" },
  { href: "/#story", label: "Story" },
];

export function Header() {
  const { itemCount, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <div className="announcement">Complimentary shipping over $75 · 14-day returns</div>
      <header className="site-header">
        <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu"><MenuIcon /></button>
        <Link href="/" className="wordmark" aria-label="LUMIÈRE home"><span>LUMIÈRE</span><small>OBJECTS OF LIGHT</small></Link>
        <nav className="desktop-nav" aria-label="Primary navigation">{links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}</nav>
        <button className="cart-button" onClick={openCart} aria-label={`Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}><BagIcon /><span className="cart-label">Cart</span><span className="cart-count">{itemCount}</span></button>
      </header>
      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <button className="menu-backdrop" onClick={() => setMenuOpen(false)} aria-label="Close menu" />
        <aside className="menu-panel">
          <div className="menu-panel__header"><p className="wordmark wordmark--small">LUMIÈRE</p><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><CloseIcon /></button></div>
          <nav>{links.map((link, index) => <Link href={link.href} key={link.href}><span>0{index + 1}</span>{link.label}</Link>)}</nav>
          <div className="menu-panel__footer"><p>For everyday rituals and the moments worth remembering.</p><a href="mailto:bonjour@lumiere-jewelry.com">bonjour@lumiere-jewelry.com</a></div>
        </aside>
      </div>
    </>
  );
}
