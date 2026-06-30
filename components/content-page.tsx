import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./content-page.module.css";

export type ContentSectionData = {
  title: string;
  paragraphs?: ReactNode[];
  bullets?: ReactNode[];
};

type ContentPageProps = {
  eyebrow?: string;
  title: string;
  intro: string;
  updated?: string;
  sections: ContentSectionData[];
  actions?: ReactNode;
};

const clientCareLinks = [
  { href: "/shipping", label: "Shipping" },
  { href: "/returns", label: "Returns" },
  { href: "/jewelry-care", label: "Jewelry Care" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function ContentPage({ eyebrow = "CLIENT CARE", title, intro, updated, sections, actions }: ContentPageProps) {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1>{title}</h1>
        <p className={styles.intro}>{intro}</p>
        {updated && <p className={styles.updated}>Last updated: {updated}</p>}
        {actions && <div className={styles.actions}>{actions}</div>}
      </header>
      <div className={styles.layout}>
        <article className={styles.content}>
          {sections.map((section) => (
            <section className={styles.section} key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs?.map((paragraph, index) => <p key={`${section.title}-p-${index}`}>{paragraph}</p>)}
              {section.bullets && <ul>{section.bullets.map((bullet, index) => <li key={`${section.title}-li-${index}`}>{bullet}</li>)}</ul>}
            </section>
          ))}
        </article>
        <aside className={styles.aside}>
          <p>CLIENT CARE</p>
          <nav aria-label="Client care pages">
            {clientCareLinks.map((link) => <Link href={link.href} key={link.href}>{link.label}<span aria-hidden="true">↗</span></Link>)}
          </nav>
          <div className={styles.help}>
            <span>Still need help?</span>
            <a href="mailto:bonjour@lumiere-jewelry.com">bonjour@lumiere-jewelry.com</a>
          </div>
        </aside>
      </div>
    </div>
  );
}
