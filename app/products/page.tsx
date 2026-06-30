import type { Metadata } from "next";
import { ProductBrowser } from "@/components/product-browser";
import { getAllProducts } from "@/lib/commerce/products";
import type { ProductCategory } from "@/types/product";

export const metadata: Metadata = { title: "All Jewelry", description: "Explore delicate necklaces, earrings, rings, and cuffs by LUMIÈRE." };

const categoryMap: Record<string, ProductCategory> = {
  necklaces: "项链",
  earrings: "耳环",
  rings: "戒指",
  bracelets: "手链",
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const [products, query] = await Promise.all([getAllProducts(), searchParams]);
  const selectedCategory = categoryMap[query.category ?? ""] ?? "all";
  return <div className="catalog-page"><header className="catalog-hero"><p className="eyebrow">THE COLLECTION</p><h1>Small objects,<br /><em>lasting light</em></h1><p>Freshwater pearls, sterling silver, and warm gold tones—each piece designed to be worn often.</p></header><ProductBrowser products={products} initialCategory={selectedCategory} /></div>;
}
