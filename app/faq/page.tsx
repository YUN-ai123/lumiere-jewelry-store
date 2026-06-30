import type { Metadata } from "next";
import { ContentPage, type ContentSectionData } from "@/components/content-page";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about LUMIÈRE jewelry materials, sizing, gifting, shipping, returns, and care.",
};

const sections: ContentSectionData[] = [
  { title: "What materials do you use?", paragraphs: ["Materials are listed on every product page. The collection includes freshwater pearls, sterling silver, stainless steel, and warm gold-tone plating. Selected earrings use hypoallergenic sterling silver posts; individual sensitivities can still vary."] },
  { title: "Will every pearl look the same?", paragraphs: ["No two freshwater pearls are identical. Gentle variations in shape, surface, and glow are part of their natural character and are not considered faults."] },
  { title: "How do I choose the right size?", paragraphs: ["Each product page includes measurements and fit notes. For necklaces, compare the listed length with a piece you already own. For rings, measure the inside diameter of a well-fitting ring and compare it with the product dimensions."] },
  { title: "Is the packaging gift-ready?", paragraphs: ["Yes. Pieces arrive in an ivory LUMIÈRE box or pouch designed for gifting and safe storage. A personal note can be included when gifting options become available at checkout."] },
  { title: "Do you ship internationally?", paragraphs: ["International delivery is planned for supported destinations, with complimentary standard shipping over $75 USD. Timing, tracking, and customs information are explained on our Shipping page."] },
  { title: "What is your return policy?", paragraphs: ["Eligible unworn pieces may be returned within 14 calendar days of delivery. Pierced earrings must retain their hygiene seal unless faulty. Please read the Returns page before sending a piece back."] },
  { title: "How should I care for my jewelry?", paragraphs: ["Keep pieces dry, apply perfume before dressing, and store each item separately. Pearls should be wiped gently after wear. Our Jewelry Care guide includes material-specific advice."] },
  { title: "Can I place an order now?", paragraphs: ["Not yet. This is a preview of the LUMIÈRE collection, and secure checkout is still being prepared. The site does not currently collect payments or accept completed orders."] },
  { title: "How can I contact you?", paragraphs: [<>Email <a href="mailto:bonjour@lumiere-jewelry.com">bonjour@lumiere-jewelry.com</a>. Client care usually replies within two business days.</>] },
];

export default function FaqPage() {
  return <ContentPage eyebrow="A FEW THINGS TO KNOW" title="Frequently Asked Questions" intro="Clear answers about our materials, gifting, delivery, returns, and the small rituals that keep jewelry beautiful." sections={sections} />;
}
