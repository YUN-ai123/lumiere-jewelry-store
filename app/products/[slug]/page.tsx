import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { ProductGallery } from "@/components/product-gallery";
import { ProductInformation } from "@/components/product-information";
import { ProductRow } from "@/components/product-row";
import { TrustStrip } from "@/components/trust-strip";
import { formatMoney, getAllProducts, getProductBySlug } from "@/lib/commerce/products";
import type { ProductCategory } from "@/types/product";

const categoryLabels: Record<ProductCategory, string> = { "项链": "Necklaces", "耳环": "Earrings", "戒指": "Rings", "手链": "Bracelets" };

export async function generateStaticParams() { return (await getAllProducts()).map((product) => ({ slug: product.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  if (!product) return {};
  return {
    title: product.seoTitle ? { absolute: product.seoTitle } : product.name,
    description: product.seoDescription ?? product.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();
  const related = (await getAllProducts()).filter((item) => item.id !== product.id).slice(0, 3);
  return <div className="product-page"><div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/products">All Jewelry</Link><span>/</span><span>{product.name}</span></div><section className="product-detail"><ProductGallery images={product.images} name={product.name} /><div className="product-summary"><p className="eyebrow">{categoryLabels[product.category]} · {product.englishName}</p><h1>{product.name}</h1><p className="product-summary__price">{formatMoney(product.price)} {product.compareAtPrice && <s>{formatMoney(product.compareAtPrice)}</s>}</p><p className="product-summary__description">{product.description}</p><div className="product-summary__facts"><div><span>Material</span><strong>{product.materialTag}</strong></div><div><span>Finish</span><strong>{product.color}</strong></div></div><AddToCart product={product} /><p className="purchase-note">Ships within 2 business days · Free shipping over $75</p><ProductInformation product={product} /></div></section><TrustStrip /><section className="product-story"><p className="eyebrow">THE STORY BEHIND IT</p><h2>A small piece,<br />a note about light.</h2><p>{product.story}</p></section><section className="related-products"><div className="section-top"><div><p className="eyebrow">PAIR IT WITH</p><h2>You may also love</h2></div><Link href="/products" className="text-link">View All</Link></div><ProductRow products={related} /></section></div>;
}
