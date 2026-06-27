import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { ProductGallery } from "@/components/product-gallery";
import { ProductInformation } from "@/components/product-information";
import { ProductRow } from "@/components/product-row";
import { TrustStrip } from "@/components/trust-strip";
import { formatMoney, getAllProducts, getProductBySlug } from "@/lib/commerce/products";

export async function generateStaticParams() { return (await getAllProducts()).map((product) => ({ slug: product.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const product = await getProductBySlug((await params).slug); return product ? { title: product.name, description: product.description } : {}; }

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();
  const related = (await getAllProducts()).filter((item) => item.id !== product.id).slice(0, 3);
  return <div className="product-page"><div className="breadcrumbs"><Link href="/">首页</Link><span>/</span><Link href="/products">全部作品</Link><span>/</span><span>{product.name}</span></div><section className="product-detail"><ProductGallery images={product.images} name={product.name} /><div className="product-summary"><p className="eyebrow">{product.category} · {product.englishName}</p><h1>{product.name}</h1><p className="product-summary__price">{formatMoney(product.price)} {product.compareAtPrice && <s>{formatMoney(product.compareAtPrice)}</s>}</p><p className="product-summary__description">{product.description}</p><div className="product-summary__facts"><div><span>材质</span><strong>{product.materialTag}</strong></div><div><span>颜色</span><strong>{product.color}</strong></div></div><AddToCart product={product} /><p className="purchase-note">现货 48 小时内发出 · 满 ¥399 顺丰包邮</p><ProductInformation product={product} /></div></section><TrustStrip /><section className="product-story"><p className="eyebrow">THE STORY BEHIND</p><h2>一件作品，<br />一段关于光的注脚。</h2><p>{product.story}</p></section><section className="related-products"><div className="section-top"><div><p className="eyebrow">PAIR IT WITH</p><h2>推荐搭配</h2></div><Link href="/products" className="text-link">查看全部</Link></div><ProductRow products={related} /></section></div>;
}
