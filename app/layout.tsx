import type { Metadata } from "next";
import "./globals.css";
import "./visual-upgrade.css";
import "./v09-responsive.css";
import { CartProvider } from "@/components/cart-provider";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: { default: "LUMIÈRE | Jewelry for Everyday Rituals", template: "%s | LUMIÈRE" },
  description: "Delicate jewelry in freshwater pearls, sterling silver, and warm gold tones—made for everyday rituals, meaningful gifts, and moments worth keeping.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><CartProvider><Header /><main>{children}</main><Footer /></CartProvider></body></html>;
}
