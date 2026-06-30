import type { Metadata } from "next";
import { ContentPage, type ContentSectionData } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact LUMIÈRE client care for jewelry, sizing, gifting, shipping, or return questions.",
};

const sections: ContentSectionData[] = [
  {
    title: "Client care",
    paragraphs: [<>Email us at <a href="mailto:bonjour@lumiere-jewelry.com">bonjour@lumiere-jewelry.com</a>. We usually reply within two business days, Monday through Friday.</>],
  },
  {
    title: "Order support",
    paragraphs: ["For help with an order, include your full name, order number, and the email address used at checkout. For a damaged item, attach clear photographs of the piece and its packaging."],
  },
  {
    title: "Product and gifting advice",
    paragraphs: ["Not sure about length, finish, or a gift? Tell us a little about the occasion and the style you have in mind. We will help you narrow the choice without the hard sell."],
  },
  {
    title: "Press and partnerships",
    paragraphs: ["For editorial requests, styling loans, or thoughtful brand collaborations, use the same email with “Press” or “Partnership” in the subject line."],
  },
  {
    title: "A note about this preview",
    paragraphs: ["This website is currently in preview. Secure checkout is being prepared, and no payment details are collected through the site at this stage."],
  },
];

export default function ContactPage() {
  return <ContentPage title="Contact Us" intro="Questions about a piece, a gift, or an order? We are here to help with warm, straightforward advice." sections={sections} actions={<a className="button button--dark" href="mailto:bonjour@lumiere-jewelry.com">Email Client Care</a>} />;
}
