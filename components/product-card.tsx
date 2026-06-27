import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/commerce/products";
import type { Product } from "@/types/product";

const materialNames: Record<string, string> = {
  "淡水珍珠": "Freshwater Pearl",
  "天然珍珠": "Freshwater Pearl",
  "18K 镀金": "18K Gold Plated",
  "柔雾镀金": "Gold Plated",
  "925 银": "925 Silver",
  "低敏银针": "925 Silver",
};

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <article className="product-card">
      <Link href={`/products/${product.slug}`} className="product-card__image" aria-label={`查看 ${product.name}`}>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <Image src={product.images[0]} alt={product.name} fill priority={priority} sizes="(max-width: 767px) 72vw, (max-width: 1200px) 33vw, 25vw" />
      </Link>
      <div className="product-card__meta">
        <div><p className="micro-label">{product.englishName}</p><h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3><span className="material-tag">{materialNames[product.materialTag] ?? product.materialTag}</span></div>
        <div className="product-price"><strong>{formatMoney(product.price)}</strong>{product.compareAtPrice && <s>{formatMoney(product.compareAtPrice)}</s>}</div>
      </div>
    </article>
  );
}
