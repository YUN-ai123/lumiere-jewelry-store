import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, type ContentSectionData } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Checkout Coming Soon",
  description: "Secure checkout for LUMIÈRE jewelry is being prepared. No payment is collected on this preview site.",
};

const sections: ContentSectionData[] = [
  {
    title: "What this means",
    paragraphs: ["This preview does not currently accept payments or completed orders. No card or payment details are collected on this page."],
  },
  {
    title: "When checkout opens",
    paragraphs: ["You will be able to review delivery options, duties where applicable, and the final total before confirming an order. Secure payment details will be handled by an established checkout provider."],
  },
  {
    title: "Need help choosing?",
    paragraphs: [<>For sizing, gifting, or product questions, email <a href="mailto:bonjour@lumiere-jewelry.com">bonjour@lumiere-jewelry.com</a>. We usually reply within two business days.</>],
  },
];

export default function CheckoutPage() {
  return <ContentPage eyebrow="CHECKOUT" title="Secure checkout is being prepared." intro="The collection is ready to explore, but online payment is not live yet. Thank you for meeting us at this early chapter." sections={sections} actions={<Link href="/products" className="button button--dark">Continue Shopping</Link>} />;
}
