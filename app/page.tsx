import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { NewsletterForm } from "@/components/newsletter-form";
import { ProductRow } from "@/components/product-row";
import { SectionHeading } from "@/components/section-heading";
import { getBestsellers, getNewProducts } from "@/lib/commerce/products";

const scenes = [
  { title: "Gifts with Meaning", en: "A GIFT, KEPT CLOSE", copy: "Thoughtful pieces, beautiful packaging, and room for your own words.", image: "/products/scene-gift.svg", href: "/products?category=necklaces" },
  { title: "Everyday Romance", en: "EVERYDAY LIGHT", copy: "Delicate enough to forget you are wearing it—beautiful enough to be noticed.", image: "/products/scene-daily.svg", href: "/products?category=rings" },
  { title: "Desk to Dinner", en: "FROM NINE TO LATE", copy: "Soft shine that moves easily from a white shirt to evening plans.", image: "/products/scene-date.svg", href: "/products?category=earrings" },
];

const reviews = [
  { quote: "The pearls are not perfectly round, which is exactly why they feel so alive. Even opening the box felt like receiving something truly considered.", name: "Lin · Shanghai", product: "Celeste Pearl Drop Earrings" },
  { quote: "I have worn the Nocturne necklace almost every day for two weeks. The onyx is tiny, but it makes even a simple knit feel complete.", name: "Céline · Hangzhou", product: "Nocturne Onyx Necklace" },
  { quote: "The open space in the ring is beautiful and easy to stack. I have already been asked where it is from more than once.", name: "Mia · Shenzhen", product: "Étoile Orbit Ring" },
];

export default async function HomePage() {
  const [newProducts, bestsellers] = await Promise.all([getNewProducts(3), getBestsellers(4)]);
  return <>
    <section className="hero">
      <div className="hero__copy"><p className="eyebrow hero-fade hero-fade--1">THE NEW ROMANTICS · 2026</p><h1 className="hero-fade hero-fade--2">Wear the <em>light</em>,<br />every day</h1><p className="hero__lead hero-fade hero-fade--3">Freshwater pearls, warm gold tones, and soft romantic details for the rituals that make an ordinary day feel your own.</p><div className="hero__actions hero-fade hero-fade--4"><Link className="button button--dark" href="/products">Explore the Collection <ArrowIcon /></Link><Link className="text-link" href="#story">Our Story</Link></div><p className="hero__note">925 STERLING SILVER · NATURAL PEARLS · SMALL BATCH</p></div>
      <div className="hero__visual hero-fade hero-fade--2"><div className="hero__frame"><Image src="/products/hero-stage.svg" alt="Celeste pearl earrings arranged on silk and a ceramic jewelry tray" fill priority sizes="(max-width: 800px) 100vw, 58vw" /></div><div className="hero__caption"><span>01</span><p>CELESTE<br />PEARL DROPS</p></div><div className="hero__seal">L<small>EST.</small><span>2026</span></div></div>
    </section>

    <section className="manifesto"><p className="eyebrow">OUR PHILOSOPHY</p><p>Jewelry is never the final detail.<br />It is how a day becomes a memory—<em>and how you return to yourself.</em></p></section>

    <section className="section-shell product-section"><div className="section-top"><SectionHeading eyebrow="JUST ARRIVED" title="New Arrivals" description="A small release for the season unfolding now." /><Link href="/products" className="text-link">View All <ArrowIcon /></Link></div><ProductRow products={newProducts} /></section>

    <section className="scene-section"><SectionHeading eyebrow="STYLED FOR YOUR MOMENTS" title="Jewelry for the way you live" description="Not only for the grand occasions—for morning coffee, sunlit desks, and the dinner you decided on at the last minute." align="center" /><div className="scene-grid">{scenes.map((scene, index) => <Link href={scene.href} className={`scene-card scene-card--${index + 1}`} key={scene.title}><div className="scene-card__image"><Image src={scene.image} alt={scene.title} fill sizes="(max-width: 800px) 86vw, 33vw" /></div><div className="scene-card__copy"><p>{scene.en}</p><h3>{scene.title}</h3><span>{scene.copy}</span></div></Link>)}</div></section>

    <section className="section-shell bestsellers"><div className="bestsellers__intro"><SectionHeading eyebrow="THE SIGNATURES" title="The pieces you return to" description="Considered proportions, gentle shine, and just enough presence to become part of your everyday rhythm." /><Link href="/products" className="button button--outline">Shop Bestsellers</Link></div><div className="bestsellers__products"><ProductRow products={bestsellers} /></div></section>

    <section className="gift-editorial" id="gift"><div className="gift-editorial__image"><Image src="/products/gift-editorial.svg" alt="Pearl jewelry presented with an ivory gift box and ribbon" fill sizes="(max-width: 800px) 100vw, 55vw" /></div><div className="gift-editorial__copy"><p className="eyebrow">THE ART OF GIVING</p><h2>A gift to wear,<br /><em>and keep close</em></h2><p>Every piece arrives in an ivory jewelry box with a soft pouch and a gift note without pricing. All that is left is what you want to say.</p><ul><li>Thoughtful edits for birthdays and anniversaries</li><li>A complimentary personal gift note</li><li>Ready to send directly to someone you love</li></ul><Link href="/products" className="button button--dark">Find Their Gift <ArrowIcon /></Link></div></section>

    <section className="story-section" id="story"><div className="story-section__copy"><p className="eyebrow">BORN IN SHANGHAI</p><h2>We love jewelry.<br />We care more about how it is lived in.</h2><p>LUMIÈRE began with a sketch about everyday light. We look for pearls with natural character, gold tones that never feel too bright, and proportions made to stay with you.</p><p>Our releases are intentionally small. We would rather make a piece you wear often than one that waits in its box for a special occasion.</p><Link href="/products" className="text-link">Meet the Collection <ArrowIcon /></Link></div><div className="story-section__image"><Image src="/products/story-studio.svg" alt="Pearls, sketches, and soft daylight inside the LUMIÈRE studio" fill sizes="(max-width: 800px) 100vw, 45vw" /><span>Small objects,<br />lasting feeling.</span></div></section>

    <section className="reviews-section"><SectionHeading eyebrow="NOTES FROM YOU" title="Worn and loved" align="center" /><div className="review-grid">{reviews.map((review) => <blockquote key={review.name}><div className="review-stars">✦ ✦ ✦ ✦ ✦</div><p>“{review.quote}”</p><footer><strong>{review.name}</strong><span>{review.product}</span></footer></blockquote>)}</div></section>

    <section className="faq-section" id="faq"><SectionHeading eyebrow="A LITTLE CLARITY" title="Before you choose your piece" /><div className="faq-list">{[
      ["Will every natural pearl look the same?", "No—and that is part of their beauty. Freshwater pearls naturally vary slightly in shape, surface, and glow, making each piece subtly individual."],
      ["Can I wear gold-plated pieces in water?", "We recommend removing jewelry before showering, swimming, or exercising. If it gets wet, dry it gently to help preserve the finish."],
      ["When will my order ship?", "In-stock pieces usually leave our studio within 2 business days. Delivery timing and any destination duties are shown during checkout."],
      ["What is your return policy?", "Unworn pieces in their original packaging may be returned within 14 days of delivery. Pierced earrings must remain sealed for hygiene reasons."],
    ].map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span>＋</span></summary><p>{answer}</p></details>)}</div></section>

    <section className="newsletter"><div><p className="eyebrow">LETTERS FROM LUMIÈRE</p><h2>Occasional notes on new pieces and everyday light.</h2><p>Join us for first access to new releases and a welcome gift for your first order.</p></div><NewsletterForm /></section>
  </>;
}
