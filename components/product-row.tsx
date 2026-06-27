import type { Product } from "@/types/product";
import { ProductCard } from "@/components/product-card";

export function ProductRow({ products }: { products: Product[] }) {
  return <div className="product-row">{products.map((product) => <ProductCard product={product} key={product.id} />)}</div>;
}
