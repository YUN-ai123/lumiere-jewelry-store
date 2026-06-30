"use client";

import { useMemo, useState } from "react";
import type { Product, ProductCategory } from "@/types/product";
import { ProductCard } from "@/components/product-card";

type Filter = "all" | ProductCategory;
type Sort = "featured" | "newest" | "price-asc" | "price-desc";

const filters: { value: Filter; label: string; slug?: string }[] = [
  { value: "all", label: "All Jewelry" },
  { value: "项链", label: "Necklaces", slug: "necklaces" },
  { value: "耳环", label: "Earrings", slug: "earrings" },
  { value: "戒指", label: "Rings", slug: "rings" },
  { value: "手链", label: "Bracelets", slug: "bracelets" },
];

export function ProductBrowser({ products, initialCategory = "all" }: { products: Product[]; initialCategory?: Filter }) {
  const validCategories = filters.map((filter) => filter.value);
  const [category, setCategory] = useState<Filter>(validCategories.includes(initialCategory) ? initialCategory : "all");
  const [sort, setSort] = useState<Sort>("featured");
  const visible = useMemo(() => {
    const selected = category === "all" ? [...products] : products.filter((product) => product.category === category);
    if (sort === "newest") return selected.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    if (sort === "price-asc") return selected.sort((a, b) => a.price.amount - b.price.amount);
    if (sort === "price-desc") return selected.sort((a, b) => b.price.amount - a.price.amount);
    return selected.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller));
  }, [category, products, sort]);

  function chooseCategory(next: Filter) {
    setCategory(next);
    const selected = filters.find((filter) => filter.value === next);
    window.history.replaceState(null, "", next === "all" ? "/products" : `/products?category=${selected?.slug}`);
  }

  return (
    <div className="catalog-browser">
      <div className="catalog-controls">
        <div className="filter-tabs" aria-label="Jewelry categories">{filters.map((filter) => <button key={filter.value} onClick={() => chooseCategory(filter.value)} className={category === filter.value ? "is-active" : ""}>{filter.label}</button>)}</div>
        <label className="sort-control"><span>Sort by</span><select value={sort} onChange={(event) => setSort(event.target.value as Sort)}><option value="featured">Featured</option><option value="newest">Newest</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option></select></label>
      </div>
      <p className="result-count">{visible.length} {visible.length === 1 ? "piece" : "pieces"}</p>
      <div className="catalog-grid">{visible.map((product, index) => <ProductCard product={product} priority={index === 0} key={product.id} />)}</div>
    </div>
  );
}
