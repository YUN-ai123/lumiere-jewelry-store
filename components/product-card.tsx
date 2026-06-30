import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/commerce/products";
import type { Product } from "@/types/product";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <article className="product-card">
      <Link href={`/products/${product.slug}`} className="product-card__image" aria-label={`View ${product.name}`}>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <Image src={product.images[0]} alt={product.name} fill priority={priority} sizes="(max-width: 767px) 72vw, (max-width: 1200px) 33vw, 25vw" />
      </Link>
      <div className="product-card__meta">
        <div><p className="micro-label">{product.englishName}</p><h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3><span className="material-tag">{product.materialTag}</span></div>
        <div className="product-price"><strong>{formatMoney(product.price)}</strong>{product.compareAtPrice && <s>{formatMoney(product.compareAtPrice)}</s>}</div>
      </div>
    </article>
  );
}
