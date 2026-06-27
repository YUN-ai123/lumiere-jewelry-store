export type CheckoutProvider = "shopify" | "stripe";
export type CheckoutLine = { productId: string; quantity: number };

/** POST these lines to a future app/api/checkout route. */
export async function createCheckout(_provider: CheckoutProvider, _lines: CheckoutLine[]): Promise<never> {
  throw new Error("Checkout provider is not configured yet.");
}
