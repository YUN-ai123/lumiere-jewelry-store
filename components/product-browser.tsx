"use client";

import { useMemo, useState } from "react";
import type { Product, ProductCategory } from "@/types/product";
import { ProductCard } from "@/components/product-card";

type Filter = "全部" | ProductCategory;
type Sort = "featured" | "newest" | "price-asc" | "price-desc";
const filters: Filter[] = ["全部", "项链", "耳环", "戒指", "手链"];

export function ProductBrowser({ products, initialCategory = "全部" }: { products: Product[]; initialCategory?: Filter }) {
  const [category, setCategory] = useState<Filter>(filters.includes(initialCategory) ? initialCategory : "全部");
  const [sort, setSort] = useState<Sort>("featured");
  const visible = useMemo(() => {
    const selected = category === "全部" ? [...products] : products.filter((product) => product.category === category);
    if (sort === "newest") return selected.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    if (sort === "price-asc") return selected.sort((a, b) => a.price.amount - b.price.amount);
    if (sort === "price-desc") return selected.sort((a, b) => b.price.amount - a.price.amount);
    return selected.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller));
  }, [category, products, sort]);

  function chooseCategory(next: Filter) {
    setCategory(next);
    window.history.replaceState(null, "", next === "全部" ? "/products" : `/products?category=${encodeURIComponent(next)}`);
  }

  return (
    <div className="catalog-browser">
      <div className="catalog-controls">
        <div className="filter-tabs" aria-label="商品分类">{filters.map((filter) => <button key={filter} onClick={() => chooseCategory(filter)} className={category === filter ? "is-active" : ""}>{filter}</button>)}</div>
        <label className="sort-control"><span>排序</span><select value={sort} onChange={(event) => setSort(event.target.value as Sort)}><option value="featured">精选推荐</option><option value="newest">新品优先</option><option value="price-asc">价格：从低到高</option><option value="price-desc">价格：从高到低</option></select></label>
      </div>
      <p className="result-count">{visible.length} 件作品</p>
      <div className="catalog-grid">{visible.map((product, index) => <ProductCard product={product} priority={index === 0} key={product.id} />)}</div>
    </div>
  );
}
