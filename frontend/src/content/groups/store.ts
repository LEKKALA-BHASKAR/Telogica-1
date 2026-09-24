import { defineGroup } from "../types";

/**
 * Tax and delivery charges. Read by the API (backend/src/utils/pricing.ts),
 * which recomputes every order total from these — the storefront only previews.
 */
export const storeGroup = defineGroup({
  key: "store",
  label: "Store settings (tax & delivery)",
  section: "Site",
  blurb: "GST rate, delivery charge and the order value above which delivery is free. Applied to new orders immediately.",
  href: "/cart",
  defaults: {
    taxPercent: 18,
    shippingFlatRate: 750,
    freeShippingThreshold: 25000,
    currency: "INR",
  },
  hints: {
    taxPercent: { label: "Tax (GST) %", help: "Added to every order, e.g. 18 for 18% GST." },
    shippingFlatRate: { label: "Delivery charge", help: "Flat charge per order, in the store currency." },
    freeShippingThreshold: {
      label: "Free delivery above",
      help: "Orders at or above this value ship free. Set 0 to always ship free.",
    },
    currency: { label: "Currency code", help: "Three letters, e.g. INR. Changing it does not convert product prices." },
  },
});
