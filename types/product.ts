export type ProductCategory = "项链" | "耳环" | "戒指" | "手链";

export interface Money {
  amount: number;
  currencyCode: "USD";
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  englishName: string;
  category: ProductCategory;
  description: string;
  story: string;
  price: Money;
  compareAtPrice?: Money;
  badge?: string;
  images: string[];
  material: string;
  materialTag: string;
  dimensions: string;
  wearingScenes: string[];
  giftFor: string[];
  care: string[];
  shippingAndReturns: string;
  isNew: boolean;
  isBestseller: boolean;
  color: string;
  variants?: string[];
  seoTitle?: string;
  seoDescription?: string;
}
