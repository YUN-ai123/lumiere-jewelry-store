"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/types/product";
import { BagIcon, CheckIcon, CloseIcon, MinusIcon, PlusIcon } from "@/components/icons";

export interface CartItem {
  product: Product;
  quantity: number;
}

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  isOpen: boolean;
  addItem: (product: Product) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "lumiere-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try { setItems(JSON.parse(saved) as CartItem[]); } catch { window.localStorage.removeItem(STORAGE_KEY); }
    }
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (isReady) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, isReady]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  function addItem(product: Product) {
    setItems((current) => {
      const found = current.find((item) => item.product.id === product.id);
      if (found) return current.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...current, { product, quantity: 1 }];
    });
    setToast(`${product.name} 已加入购物车`);
  }

  function updateQuantity(productId: string, quantity: number) {
    if (quantity < 1) return removeItem(productId);
    setItems((current) => current.map((item) => item.product.id === productId ? { ...item, quantity } : item));
  }

  function removeItem(productId: string) {
    setItems((current) => current.filter((item) => item.product.id !== productId));
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const value = useMemo(() => ({ items, itemCount, isOpen, addItem, updateQuantity, removeItem, openCart: () => setIsOpen(true), closeCart: () => setIsOpen(false) }), [items, itemCount, isOpen]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
      {toast && <div className="cart-toast" role="status"><CheckIcon />{toast}</div>}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}

function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem } = useCart();
  const [checkoutNote, setCheckoutNote] = useState(false);
  const subtotal = items.reduce((sum, item) => sum + item.product.price.amount * item.quantity, 0);

  return (
    <div className={`cart-layer ${isOpen ? "is-open" : ""}`} aria-hidden={!isOpen}>
      <button className="cart-backdrop" onClick={closeCart} aria-label="关闭购物车" tabIndex={isOpen ? 0 : -1} />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="购物车">
        <div className="cart-drawer__header">
          <div><p className="eyebrow">YOUR SELECTION</p><h2>购物车 <span>({items.length})</span></h2></div>
          <button className="icon-button" onClick={closeCart} aria-label="关闭购物车"><CloseIcon /></button>
        </div>
        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-empty"><BagIcon width={28} height={28} /><h3>珠宝盒还是空的</h3><p>从一件让你心动的小物开始。</p><Link href="/products" onClick={closeCart} className="text-link">浏览全部作品</Link></div>
          ) : items.map(({ product, quantity }) => (
            <article className="cart-item" key={product.id}>
              <Link href={`/products/${product.slug}`} onClick={closeCart} className="cart-item__image"><Image src={product.images[0]} alt={product.name} fill sizes="96px" /></Link>
              <div className="cart-item__info">
                <div><p className="micro-label">{product.englishName}</p><h3>{product.name}</h3><p className="muted">{product.color}</p></div>
                <div className="cart-item__actions">
                  <div className="quantity-control"><button onClick={() => updateQuantity(product.id, quantity - 1)} aria-label="减少数量"><MinusIcon /></button><span>{quantity}</span><button onClick={() => updateQuantity(product.id, quantity + 1)} aria-label="增加数量"><PlusIcon /></button></div>
                  <div><p>¥{product.price.amount * quantity}</p><button className="remove-button" onClick={() => removeItem(product.id)}>移除</button></div>
                </div>
              </div>
            </article>
          ))}
        </div>
        {items.length > 0 && <div className="cart-drawer__footer">
          <div className="subtotal"><span>预计总价</span><strong>¥{subtotal}</strong></div>
          <p className="shipping-note">中国大陆顺丰包邮 · 结账时计算优惠</p>
          <button className="button button--dark button--full" onClick={() => setCheckoutNote(true)}>前往结账</button>
          {checkoutNote && <p className="checkout-note" role="status">结账接口已预留，可接入 Shopify Checkout 或 Stripe Checkout。</p>}
        </div>}
      </aside>
    </div>
  );
}
