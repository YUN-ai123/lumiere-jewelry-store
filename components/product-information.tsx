import type { Product } from "@/types/product";

export function ProductInformation({ product }: { product: Product }) {
  const details = [
    { title: "材质与工艺", content: <p>{product.material}</p> },
    { title: "尺寸信息", content: <p>{product.dimensions}</p> },
    { title: "佩戴场景", content: <div className="detail-tags">{product.wearingScenes.map((item) => <span key={item}>{item}</span>)}</div> },
    { title: "送礼推荐", content: <div className="detail-tags">{product.giftFor.map((item) => <span key={item}>{item}</span>)}</div> },
    { title: "保养说明", content: <ul>{product.care.map((item) => <li key={item}>{item}</li>)}</ul> },
    { title: "物流与退换", content: <p>{product.shippingAndReturns}</p> },
  ];
  return <div className="product-accordions">{details.map((detail, index) => <details key={detail.title} open={index === 0}><summary>{detail.title}<span>＋</span></summary><div className="accordion-content">{detail.content}</div></details>)}</div>;
}
