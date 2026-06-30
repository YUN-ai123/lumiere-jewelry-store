import type { Metadata } from "next";
import { ContentPage, type ContentSectionData } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Shipping",
  description: "International shipping times, tracking, duties, and delivery information for LUMIÈRE jewelry orders.",
};

const sections: ContentSectionData[] = [
  {
    title: "Order preparation",
    paragraphs: ["Each piece is checked and packed by hand. Please allow 1–2 business days for order preparation before dispatch. Orders placed on weekends or public holidays begin processing on the next business day."],
  },
  {
    title: "Shipping rates and timing",
    paragraphs: ["Complimentary standard shipping is available on orders over $75 USD. For orders below the threshold, available rates will be shown before an order is confirmed."],
    bullets: ["Standard international delivery: approximately 5–12 business days after dispatch.", "Delivery estimates are not guarantees and may vary by destination, carrier, or customs review."],
  },
  {
    title: "Tracking",
    paragraphs: ["Once your parcel leaves our studio, a dispatch email will include its tracking link. Tracking may take up to 48 hours to update after the first carrier scan."],
  },
  {
    title: "Duties and import taxes",
    paragraphs: ["International orders may be subject to duties, taxes, or local handling fees set by the destination country. These charges are not included in product or shipping prices and remain the recipient’s responsibility."],
  },
  {
    title: "Address changes",
    paragraphs: ["If an address needs to be corrected, email us as soon as possible. We can only update details before an order has been dispatched. LUMIÈRE cannot replace parcels delivered to an address entered incorrectly at checkout."],
  },
  {
    title: "Delays, loss, or damage",
    paragraphs: ["If tracking has not moved for seven business days, or your parcel arrives damaged, contact bonjour@lumiere-jewelry.com with your order number and clear photographs where relevant. We will review the case with the carrier and help with the next step."],
  },
];

export default function ShippingPage() {
  return <ContentPage title="Shipping" intro="From our hands to yours, with thoughtful packing and trackable international delivery." sections={sections} />;
}
