import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { NewsletterForm } from "@/components/newsletter-form";
import { ProductRow } from "@/components/product-row";
import { SectionHeading } from "@/components/section-heading";
import { getBestsellers, getNewProducts } from "@/lib/commerce/products";

const scenes = [
  { title: "适合送礼", en: "A GIFT, KEPT CLOSE", copy: "礼盒、手写卡与不需要猜测的心意。", image: "/products/scene-gift.svg", href: "/products?category=项链" },
  { title: "日常佩戴", en: "EVERYDAY LIGHT", copy: "轻盈到可以忘记，却总有人会看见。", image: "/products/scene-daily.svg", href: "/products?category=戒指" },
  { title: "通勤约会", en: "FROM NINE TO LATE", copy: "从白衬衫到晚餐，让光泽自然转换。", image: "/products/scene-date.svg", href: "/products?category=耳环" },
];

const reviews = [
  { quote: "珍珠不是那种过分完美的圆，反而很有生命感。包装拆开的过程，也像收到一份认真准备的礼物。", name: "Lin · 上海", product: "星雾珍珠耳坠" },
  { quote: "夜曲项链已经连续戴了两周。黑玛瑙很小，但会让最简单的针织衫变得完整。", name: "Céline · 杭州", product: "夜曲锁骨链" },
  { quote: "戒指的留白很漂亮，日常叠戴不会显得太满。朋友问了好几次是在哪里买的。", name: "Mia · 深圳", product: "星轨叠戴戒" },
];

export default async function HomePage() {
  const [newProducts, bestsellers] = await Promise.all([getNewProducts(3), getBestsellers(4)]);
  return <>
    <section className="hero">
      <div className="hero__copy"><p className="eyebrow hero-fade hero-fade--1">THE NEW ROMANTICS · 2026</p><h1 className="hero-fade hero-fade--2">把光，<em>佩戴</em>在身上</h1><p className="hero__lead hero-fade hero-fade--3">为平常日子保留一点仪式感。天然珍珠、温柔金色与不完全对称的手工痕迹。</p><div className="hero__actions hero-fade hero-fade--4"><Link className="button button--dark" href="/products">探索系列 <ArrowIcon /></Link><Link className="text-link" href="#story">阅读品牌故事</Link></div><p className="hero__note">925 SILVER · NATURAL PEARLS · SMALL BATCH</p></div>
      <div className="hero__visual hero-fade hero-fade--2"><div className="hero__frame"><Image src="/products/hero-stage.svg" alt="珍珠耳饰置于丝绸与陶瓷托盘上的品牌静物" fill priority sizes="(max-width: 800px) 100vw, 58vw" /></div><div className="hero__caption"><span>01</span><p>CELESTE<br />PEARL DROPS</p></div><div className="hero__seal">L<small>EST.</small><span>2026</span></div></div>
    </section>

    <section className="manifesto"><p className="eyebrow">OUR PHILOSOPHY</p><p>饰品不是最后加上的装饰。<br />它是你如何记住某一天，<em>也如何认出自己。</em></p></section>

    <section className="section-shell product-section"><div className="section-top"><SectionHeading eyebrow="JUST ARRIVED" title="新近抵达" description="一小批，为正在发生的春日。" /><Link href="/products" className="text-link">查看全部 <ArrowIcon /></Link></div><ProductRow products={newProducts} /></section>

    <section className="scene-section"><SectionHeading eyebrow="WORN YOUR WAY" title="让珠宝进入生活" description="不是只为盛大时刻。它们也属于清晨的咖啡、办公室的日光与临时决定的晚餐。" align="center" /><div className="scene-grid">{scenes.map((scene, index) => <Link href={scene.href} className={`scene-card scene-card--${index + 1}`} key={scene.title}><div className="scene-card__image"><Image src={scene.image} alt={scene.title} fill sizes="(max-width: 800px) 86vw, 33vw" /></div><div className="scene-card__copy"><p>{scene.en}</p><h3>{scene.title}</h3><span>{scene.copy}</span></div></Link>)}</div></section>

    <section className="section-shell bestsellers"><div className="bestsellers__intro"><SectionHeading eyebrow="THE SIGNATURES" title="被反复选择的光" description="比例经过推敲，光泽不过分喧哗。它们适合成为每天顺手拿起的那一件。" /><Link href="/products" className="button button--outline">浏览人气系列</Link></div><div className="bestsellers__products"><ProductRow products={bestsellers} /></div></section>

    <section className="gift-editorial" id="gift"><div className="gift-editorial__image"><Image src="/products/gift-editorial.svg" alt="饰品礼盒、丝带与珍珠静物" fill sizes="(max-width: 800px) 100vw, 55vw" /></div><div className="gift-editorial__copy"><p className="eyebrow">THE ART OF GIVING</p><h2>送出一件，<br /><em>会被留很久的礼物</em></h2><p>每件作品都以珍珠白硬盒、绒布袋与无价签礼物卡包装。你只需要写下想说的话。</p><ul><li>生日与纪念日礼物指南</li><li>免费手写卡片</li><li>可直接寄送给收礼人</li></ul><Link href="/products" className="button button--dark">挑选一份礼物 <ArrowIcon /></Link></div></section>

    <section className="story-section" id="story"><div className="story-section__copy"><p className="eyebrow">BORN IN SHANGHAI</p><h2>我们喜欢珠宝，<br />但更在意它如何被生活。</h2><p> LUMIÈRE 从一张关于“日常光线”的手稿开始。我们寻找有天然纹理的珍珠、不过分闪耀的金色，以及能陪伴很久的比例。</p><p>每一批数量都不大。我们宁愿让一件饰品被频繁佩戴，也不想它只在盒子里等待特殊场合。</p><Link href="/products" className="text-link">认识我们的作品 <ArrowIcon /></Link></div><div className="story-section__image"><Image src="/products/story-studio.svg" alt="工作室中的珍珠、手稿与日光" fill sizes="(max-width: 800px) 100vw, 45vw" /><span>Small objects,<br />lasting feeling.</span></div></section>

    <section className="reviews-section"><SectionHeading eyebrow="NOTES FROM YOU" title="她们佩戴之后" align="center" /><div className="review-grid">{reviews.map((review) => <blockquote key={review.name}><div className="review-stars">✦ ✦ ✦ ✦ ✦</div><p>“{review.quote}”</p><footer><strong>{review.name}</strong><span>{review.product}</span></footer></blockquote>)}</div></section>

    <section className="faq-section" id="faq"><SectionHeading eyebrow="A LITTLE CLARITY" title="购买前，你也许想知道" /><div className="faq-list">{[
      ["天然珍珠都会完全一样吗？", "不会。天然珍珠会有轻微生长纹、形状与光泽差异，这正是每件作品独一无二的部分。"],
      ["镀金饰品可以碰水吗？", "建议洗澡、游泳和运动前取下。偶尔沾水后请及时擦干，能让镀层陪伴更久。"],
      ["多久可以收到？", "现货通常在 48 小时内由顺丰发出。中国大陆多数地区发出后 1–3 天送达。"],
      ["不合适可以退换吗？", "支持签收后 7 天内申请。商品需保持未佩戴、吊牌与包装完整；耳针类商品需未拆封。"],
    ].map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span>＋</span></summary><p>{answer}</p></details>)}</div></section>

    <section className="newsletter"><div><p className="eyebrow">LETTERS FROM LUMIÈRE</p><h2>偶尔来信，关于新作与生活里的光。</h2><p>首次订阅可获得 9 折礼遇。我们不会频繁打扰。</p></div><NewsletterForm /></section>
  </>;
}
