import type { Metadata } from "next";
import { ProductBrowser } from "@/components/product-browser";
import { getAllProducts } from "@/lib/commerce/products";
import type { ProductCategory } from "@/types/product";

export const metadata: Metadata = { title: "全部作品", description: "探索 LUMIÈRE 项链、耳环、戒指与手链。" };

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const [products, query] = await Promise.all([getAllProducts(), searchParams]);
  const valid = ["项链", "耳环", "戒指", "手链"].includes(query.category ?? "") ? query.category as ProductCategory : "全部";
  return <div className="catalog-page"><header className="catalog-hero"><p className="eyebrow">THE COLLECTION</p><h1>留给日常的，<em>微小光芒</em></h1><p>天然珍珠、925 银与温柔金色。每一件，都为了被频繁佩戴。</p></header><ProductBrowser products={products} initialCategory={valid} /></div>;
}
