import type { Metadata } from "next";
import { ContentPage, type ContentSectionData } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Returns",
  description: "Read the 14-day return policy for unworn LUMIÈRE jewelry and learn how refunds are processed.",
};

const sections: ContentSectionData[] = [
  {
    title: "Our 14-day return window",
    paragraphs: ["You may request a return within 14 calendar days of delivery. To be eligible, pieces must be unworn, unaltered, and returned with their original pouch, box, tags, and any protective seals intact."],
  },
  {
    title: "Hygiene and final-sale exclusions",
    paragraphs: ["For hygiene reasons, pierced earrings cannot be returned once their protective seal has been opened, unless the item is faulty. Personalized pieces, gift cards, and items clearly marked final sale are also non-returnable."],
  },
  {
    title: "How to request a return",
    bullets: ["Email bonjour@lumiere-jewelry.com with your order number and the piece you wish to return.", "Wait for return authorization and packing instructions before sending anything back.", "Use a tracked service and retain proof of postage until your refund is complete."],
  },
  {
    title: "Return shipping",
    paragraphs: ["Return shipping costs are the customer’s responsibility unless the piece arrived damaged or an incorrect item was sent. Original delivery charges, duties, and import taxes are not refundable."],
  },
  {
    title: "Refunds",
    paragraphs: ["Approved refunds are issued to the original payment method after inspection, usually within 5–10 business days. Your bank or payment provider may require additional time before the credit appears."],
  },
  {
    title: "Faulty or incorrect pieces",
    paragraphs: ["Please contact us within 48 hours of delivery with photographs of the piece and packaging. We will arrange an appropriate replacement, repair, or refund after review."],
  },
  {
    title: "Exchanges",
    paragraphs: ["Direct exchanges are not currently available. The simplest option is to return the original piece and place a new order when checkout becomes available."],
  },
];

export default function ReturnsPage() {
  return <ContentPage title="Returns" intro="We hope every piece feels just right. If it does not, our return process is simple and considered." sections={sections} />;
}
