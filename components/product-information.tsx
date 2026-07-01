import type { Product } from "@/types/product";

export function ProductInformation({ product }: { product: Product }) {
  const details = [
    { title: "Why You’ll Love It", content: <p>{product.description}</p> },
    { title: "Materials & Craft", content: <p>{product.material}</p> },
    ...(product.variants ? [{ title: "Available Finishes", content: <div className="detail-tags">{product.variants.map((item) => <span key={item}>{item}</span>)}</div> }] : []),
    { title: "Size & Fit", content: <p>{product.dimensions}</p> },
    { title: "Styling Notes", content: <div className="detail-tags">{product.wearingScenes.map((item) => <span key={item}>{item}</span>)}</div> },
    { title: "Gift-Ready Details", content: <div className="detail-tags">{product.giftFor.map((item) => <span key={item}>{item}</span>)}</div> },
    { title: "Care Instructions", content: <ul>{product.care.map((item) => <li key={item}>{item}</li>)}</ul> },
    { title: "Shipping & Returns", content: <p>{product.shippingAndReturns}</p> },
  ];
  return <div className="product-accordions">{details.map((detail, index) => <details key={detail.title} open={index === 0}><summary>{detail.title}<span>＋</span></summary><div className="accordion-content">{detail.content}</div></details>)}</div>;
}
