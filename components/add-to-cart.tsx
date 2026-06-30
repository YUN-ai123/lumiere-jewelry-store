"use client";

import type { Product } from "@/types/product";
import { useCart } from "@/components/cart-provider";
import { BagIcon } from "@/components/icons";

export function AddToCart({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();
  return <div className="purchase-actions"><button className="button button--dark button--full" onClick={() => addItem(product)}><BagIcon />Add to Cart</button><button className="button button--text" onClick={openCart}>View Cart</button></div>;
}
