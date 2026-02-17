import { BridgePageResponse } from "../types/bridge";

const WP_BASE_URL = process.env.WP_BASE_URL;

export async function fetchBridgePage(slug: string): Promise<BridgePageResponse | null> {
  if (!WP_BASE_URL) {
    throw new Error("Falta WP_BASE_URL");
  }

  const endpoint = `${WP_BASE_URL}/wp-json/bridge-wpx/v1/page/${slug}`;
  const res = await fetch(endpoint, { next: { revalidate: 60 } });

  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Bridge API error ${res.status}`);
  return res.json();
}
