import { BagIcon, CheckIcon } from "@/components/icons";

const items = [
  { title: "Gift-ready packaging", copy: "Ivory box and personal note", icon: "gift" },
  { title: "Secure checkout", copy: "Encrypted payment details", icon: "check" },
  { title: "14-day returns", copy: "Return unworn pieces with packaging", icon: "return" },
  { title: "Free shipping over $75", copy: "International delivery available", icon: "bag" },
];

export function TrustStrip() {
  return <div className="trust-strip">{items.map((item) => <div className="trust-item" key={item.title}>{item.icon === "bag" ? <BagIcon /> : <CheckIcon />}<div><strong>{item.title}</strong><span>{item.copy}</span></div></div>)}</div>;
}
