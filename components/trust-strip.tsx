import { BagIcon, CheckIcon } from "@/components/icons";

const items = [
  { title: "精美包装", copy: "附品牌礼盒与手写卡", icon: "gift" },
  { title: "安全支付", copy: "支付信息加密保护", icon: "check" },
  { title: "7 天退换", copy: "保留完整包装即可申请", icon: "return" },
  { title: "满 ¥399 包邮", copy: "中国大陆顺丰配送", icon: "bag" },
];

export function TrustStrip() {
  return <div className="trust-strip">{items.map((item) => <div className="trust-item" key={item.title}>{item.icon === "bag" ? <BagIcon /> : <CheckIcon />}<div><strong>{item.title}</strong><span>{item.copy}</span></div></div>)}</div>;
}
