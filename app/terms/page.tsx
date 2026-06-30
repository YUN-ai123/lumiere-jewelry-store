import type { Metadata } from "next";
import { ContentPage, type ContentSectionData } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms governing use of the LUMIÈRE jewelry website, product information, intellectual property, and future orders.",
};

const sections: ContentSectionData[] = [
  {
    title: "Using this website",
    paragraphs: ["By visiting this website, you agree to these Terms and our Privacy Policy. You must use the site lawfully and be able to enter a binding agreement under the laws that apply to you."],
  },
  {
    title: "Preview status and checkout",
    paragraphs: ["This website is currently a collection preview. Secure checkout is being prepared, and the site does not presently accept completed orders or payments. Displaying a product does not constitute an offer to sell until checkout is enabled and an order is accepted."],
  },
  {
    title: "Product information",
    paragraphs: ["We aim to describe materials, measurements, finishes, and colors accurately. Natural pearls and hand-finished details may vary slightly from photographs. Screen settings can also affect how colors appear."],
  },
  {
    title: "Future orders and pricing",
    paragraphs: ["When purchasing becomes available, prices, shipping rates, applicable taxes, and any duties will be shown before confirmation. We may correct obvious pricing or product errors and may decline or cancel an order where permitted by law. An order is accepted only when an order confirmation is issued."],
  },
  {
    title: "Intellectual property",
    paragraphs: ["The LUMIÈRE name, visual identity, photography, product copy, graphics, and website design are owned by or licensed to LUMIÈRE. They may not be copied, republished, sold, or used commercially without written permission."],
  },
  {
    title: "Prohibited use",
    bullets: ["Do not interfere with site security or operation.", "Do not introduce malicious code, scrape the site at unreasonable volume, or attempt unauthorized access.", "Do not use site content for misleading, unlawful, or infringing activity."],
  },
  {
    title: "Third-party services",
    paragraphs: ["The website may link to services we do not control. Their own terms and privacy practices apply. We are not responsible for third-party content or availability."],
  },
  {
    title: "Liability and consumer rights",
    paragraphs: ["To the extent permitted by law, the website is provided without guarantees of uninterrupted availability. Nothing in these Terms excludes rights or remedies that cannot legally be excluded, including mandatory consumer protections in your country."],
  },
  {
    title: "Changes and contact",
    paragraphs: [<>We may update these Terms as the store develops. The version posted here applies from its stated date. Questions may be sent to <a href="mailto:bonjour@lumiere-jewelry.com">bonjour@lumiere-jewelry.com</a>.</>],
  },
];

export default function TermsPage() {
  return <ContentPage eyebrow="LEGAL" title="Terms & Conditions" intro="The practical terms for using the LUMIÈRE website, written to be read rather than hidden." updated="June 30, 2026" sections={sections} />;
}
