import type { Metadata } from "next";
import { ContentPage, type ContentSectionData } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how LUMIÈRE handles personal information, cookies, data choices, and privacy requests.",
};

const sections: ContentSectionData[] = [
  {
    title: "Information we collect",
    paragraphs: ["We may collect information you choose to provide, such as your name, email address, delivery details, support messages, and newsletter preferences. We also receive limited technical information, including device type, browser, pages viewed, approximate location, and cookie identifiers."],
  },
  {
    title: "How we use information",
    bullets: ["To operate, secure, and improve the website.", "To respond to questions and provide client care.", "To send requested brand emails, with an unsubscribe option in every message.", "To prepare and fulfil orders when secure checkout becomes available.", "To meet legal, tax, fraud-prevention, and record-keeping obligations."],
  },
  {
    title: "Payments",
    paragraphs: ["This preview site does not currently collect payments. When secure checkout becomes available, payment information will be handled by the selected payment provider. LUMIÈRE will not store full card numbers."],
  },
  {
    title: "Cookies and analytics",
    paragraphs: ["Cookies and similar technologies may remember preferences, keep the site working, measure performance, and help us understand how visitors use the collection. You can limit cookies through your browser settings, although some site features may work differently."],
  },
  {
    title: "When information is shared",
    paragraphs: ["We may share only what is necessary with service providers that support hosting, analytics, email, delivery, fraud prevention, and future order processing. We do not sell personal information. We may also disclose information when required by law or to protect the rights and safety of our customers, business, or others."],
  },
  {
    title: "International processing and retention",
    paragraphs: ["Our providers may process information in countries other than your own. Where required, appropriate contractual safeguards are used. We keep information only as long as reasonably necessary for the purpose collected, including legal and accounting requirements."],
  },
  {
    title: "Your choices and rights",
    paragraphs: ["Depending on where you live, you may request access, correction, deletion, restriction, portability, or withdrawal of consent. You may unsubscribe from marketing at any time. We may need to verify your identity before completing a request."],
  },
  {
    title: "Security and children",
    paragraphs: ["We use reasonable administrative and technical safeguards, but no online system can be guaranteed completely secure. The site is not directed to children under 16, and we do not knowingly collect their personal information."],
  },
  {
    title: "Contact",
    paragraphs: [<>For privacy questions or requests, email <a href="mailto:bonjour@lumiere-jewelry.com">bonjour@lumiere-jewelry.com</a> with “Privacy” in the subject line.</>],
  },
];

export default function PrivacyPage() {
  return <ContentPage eyebrow="LEGAL" title="Privacy Policy" intro="We believe privacy should feel clear and considered. This page explains what we collect, why we use it, and the choices available to you." updated="June 30, 2026" sections={sections} />;
}
