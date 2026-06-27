"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BagIcon, CloseIcon, MenuIcon } from "@/components/icons";
import { useCart } from "@/components/cart-provider";

const links = [
  { href: "/products", label: "全部作品" },
  { href: "/products?category=项链", label: "项链" },
  { href: "/products?category=耳环", label: "耳环" },
  { href: "/#gift", label: "送礼灵感" },
  { href: "/#story", label: "品牌故事" },
];

export function Header() {
  const { itemCount, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <div className="announcement">首次订阅享 9 折 · 中国大陆顺丰包邮</div>
      <header className="site-header">
        <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="打开菜单"><MenuIcon /></button>
        <Link href="/" className="wordmark" aria-label="Lumière 首页"><span>LUMIÈRE</span><small>OBJECTS OF LIGHT</small></Link>
        <nav className="desktop-nav" aria-label="主导航">{links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}</nav>
        <button className="cart-button" onClick={openCart} aria-label={`购物车，${itemCount} 件商品`}><BagIcon /><span className="cart-label">购物车</span><span className="cart-count">{itemCount}</span></button>
      </header>
      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <button className="menu-backdrop" onClick={() => setMenuOpen(false)} aria-label="关闭菜单" />
        <aside className="menu-panel">
          <div className="menu-panel__header"><p className="wordmark wordmark--small">LUMIÈRE</p><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="关闭菜单"><CloseIcon /></button></div>
          <nav>{links.map((link, index) => <Link href={link.href} key={link.href}><span>0{index + 1}</span>{link.label}</Link>)}</nav>
          <div className="menu-panel__footer"><p>为日常，也为值得纪念的日子。</p><a href="mailto:bonjour@lumiere-jewelry.com">bonjour@lumiere-jewelry.com</a></div>
        </aside>
      </div>
    </>
  );
}
