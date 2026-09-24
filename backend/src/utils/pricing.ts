import { env } from "../config/env";
import { SiteContent } from "../models/SiteContent";

export interface PricedLine {
  price: number;
  qty: number;
}

export interface OrderTotals {
  itemsPrice: number;
  taxPrice: number;
  shippingPrice: number;
  totalPrice: number;
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/* ------------------------------------------------------------------ */
/* Store settings                                                      */
/* ------------------------------------------------------------------ */

export interface StoreSettings {
  currency: string;
  taxRate: number;
  freeShippingThreshold: number;
  shippingFlatRate: number;
}

/** What the environment says — the fallback for anything the admin has not set. */
const envSettings = (): StoreSettings => ({
  currency: env.CURRENCY,
  taxRate: env.TAX_RATE,
  freeShippingThreshold: env.FREE_SHIPPING_THRESHOLD,
  shippingFlatRate: env.SHIPPING_FLAT_RATE,
});

let current: StoreSettings = envSettings();

const num = (v: unknown, min: number, max: number): number | undefined =>
  typeof v === "number" && Number.isFinite(v) && v >= min && v <= max ? v : undefined;

/**
 * Reloads the admin's store settings (Admin → Content → Store settings, saved
 * under the `store` key). Order maths stays synchronous by reading a cached
 * copy, refreshed at boot, after every save of that group, and once a minute
 * so every instance converges. A malformed value falls back to the env value
 * rather than ever pricing an order with it.
 */
export async function refreshStoreSettings(): Promise<void> {
  try {
    const row = await SiteContent.findOne({ key: "store" }).lean();
    const v = (row?.value ?? {}) as Record<string, unknown>;
    const base = envSettings();
    const taxPercent = num(v.taxPercent, 0, 100);
    current = {
      currency:
        typeof v.currency === "string" && /^[A-Z]{3}$/.test(v.currency) ? v.currency : base.currency,
      taxRate: taxPercent === undefined ? base.taxRate : taxPercent / 100,
      freeShippingThreshold: num(v.freeShippingThreshold, 0, 1e9) ?? base.freeShippingThreshold,
      shippingFlatRate: num(v.shippingFlatRate, 0, 1e7) ?? base.shippingFlatRate,
    };
  } catch {
    // Database unavailable — keep serving the last known settings.
  }
}

export const storeSettings = (): StoreSettings => current;

setInterval(() => void refreshStoreSettings(), 60_000).unref();

/**
 * Single source of truth for order maths. The client renders the same numbers
 * for preview, but the server always recomputes them before an order is saved —
 * prices in a request body are never trusted.
 */
export function calculateTotals(lines: PricedLine[]): OrderTotals {
  const itemsPrice = round2(lines.reduce((sum, l) => sum + l.price * l.qty, 0));
  const { taxRate, freeShippingThreshold, shippingFlatRate } = current;
  const taxPrice = round2(itemsPrice * taxRate);
  const shippingPrice =
    itemsPrice === 0 || itemsPrice >= freeShippingThreshold ? 0 : shippingFlatRate;
  const totalPrice = round2(itemsPrice + taxPrice + shippingPrice);
  return { itemsPrice, taxPrice, shippingPrice, totalPrice };
}

/** What the storefront needs to preview totals before checkout. */
export const storefrontConfig = (): StoreSettings => ({ ...current });
