import type { Metadata } from "next";
import "./globals.css";
import "./visual-upgrade.css";
import { CartProvider } from "@/components/cart-provider";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: { default: "LUMIÈRE｜把光佩戴在身上", template: "%s｜LUMIÈRE" },
  description: "为日常与值得纪念的时刻设计的女性饰品。天然珍珠、925 银与温柔金色。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body><CartProvider><Header /><main>{children}</main><Footer /></CartProvider></body></html>;
}
