import { products as localProducts } from "@/data/products";
import type { Product } from "@/types/product";

// Pages only call this provider-neutral module. Replace these local branches
// with Storefront API queries later; the UI and Product contract stay intact.
export async function getAllProducts(): Promise<Product[]> { return localProducts; }
export async function getProductBySlug(slug: string): Promise<Product | undefined> { return localProducts.find((product) => product.slug === slug); }
export async function getNewProducts(limit = 4): Promise<Product[]> { return localProducts.filter((product) => product.isNew).slice(0, limit); }
export async function getBestsellers(limit = 4): Promise<Product[]> { return localProducts.filter((product) => product.isBestseller).slice(0, limit); }

export function formatMoney(money: Product["price"]): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: money.currencyCode,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(money.amount);
}
