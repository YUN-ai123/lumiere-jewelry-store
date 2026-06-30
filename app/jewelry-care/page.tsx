import type { Metadata } from "next";
import { ContentPage, type ContentSectionData } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Jewelry Care",
  description: "Simple care guidance for freshwater pearls, gold-plated jewelry, sterling silver, and everyday LUMIÈRE pieces.",
};

const sections: ContentSectionData[] = [
  {
    title: "A simple daily ritual",
    bullets: ["Put jewelry on after perfume, lotion, hairspray, and makeup have dried.", "Remove pieces before showering, swimming, sleeping, or exercising.", "After wear, wipe gently with a clean, soft, dry cloth.", "Store pieces separately in their pouch or box, away from humidity and direct sunlight."],
  },
  {
    title: "Freshwater pearls",
    paragraphs: ["Pearls are naturally delicate and respond best to gentle wear. Avoid chemical cleaners, ultrasonic devices, soaking, and abrasive cloths. Wipe them softly after use and keep them away from hard jewelry that may scratch their surface."],
  },
  {
    title: "Gold-plated pieces",
    paragraphs: ["Plating will naturally soften with time and wear. Water, sweat, fragrance, cleaning products, and friction can speed that process. Clean only with a soft dry cloth—do not polish aggressively or use silver dip."],
  },
  {
    title: "Sterling silver",
    paragraphs: ["Sterling silver may develop a gentle patina when exposed to air and moisture. Use a silver polishing cloth with light pressure, avoiding pearls, plating, and intentionally oxidized details. Store in a dry, closed pouch when not worn."],
  },
  {
    title: "Chains, clasps, and storage",
    paragraphs: ["Fasten chains before storing and lay them flat to reduce tangling. Handle clasps at the fitting rather than pulling the chain. Keep each piece in its own compartment so metal and stones do not rub together."],
  },
  {
    title: "When a piece needs help",
    paragraphs: [<>If a clasp loosens, a stone shifts, or plating needs attention, stop wearing the piece and email <a href="mailto:bonjour@lumiere-jewelry.com">bonjour@lumiere-jewelry.com</a> with photographs. We will advise on the most suitable next step.</>],
  },
];

export default function JewelryCarePage() {
  return <ContentPage title="Jewelry Care" intro="A few quiet habits will help pearls keep their glow, plating stay warm, and everyday pieces remain beautiful for longer." sections={sections} />;
}
