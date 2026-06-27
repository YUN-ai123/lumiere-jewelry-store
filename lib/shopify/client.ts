type ShopifyFetchOptions = { query: string; variables?: Record<string, unknown> };
type ShopifyResponse<T> = { data: T; errors?: Array<{ message: string }> };

/** Thin Storefront API client reserved for the Shopify phase. */
export async function shopifyFetch<T>({ query, variables }: ShopifyFetchOptions): Promise<T> {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
  const apiVersion = process.env.SHOPIFY_API_VERSION;
  if (!domain || !token || !apiVersion) throw new Error("Shopify environment variables are not configured.");
  const response = await fetch(`https://${domain}/api/${apiVersion}/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": token },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 },
  });
  const json = (await response.json()) as ShopifyResponse<T>;
  if (!response.ok || json.errors?.length) throw new Error(json.errors?.[0]?.message ?? "Shopify request failed.");
  return json.data;
}
