export const site = {
  name: "Telogica Limited",
  shortName: "Telogica",
  legalNote: "Formerly Aishwarya Technologies and Telecom Ltd",
  tagline: "Telecom Test & Measurement, Railway Electronics and Defence RF Solutions",
  description:
    "Telogica Limited (BSE: 532975) designs and manufactures telecom test & measurement equipment, railway communication solutions, and defence-grade RF systems in India. ISO 9001:2015 certified.",
  url: "https://telogica.com",
  bse: "BSE: 532975",
  iso: "ISO 9001:2015 Certified",
  email: {
    sales: "sales@telogica.com",
    support: "support@telogica.com",
    investors: "investors@telogica.com",
  },
  phones: ["+91 93966 10682", "+91-40-2753 1324 to 26", "+91-40-2753 5423"],
  address: {
    // Display lines, as printed on statutory filings.
    line1: "9th Floor, Wing-B, Plot No. 11, Survey No. 9",
    line2: "Mahaveer The Watermark, Hitech City",
    city: "Kondapur, Serilingampally, Hyderabad, Telangana 500084, India",
    // Structured components, for the schema.org PostalAddress in Seo.tsx.
    street:
      "9th Floor, Wing-B, Plot No. 11, Survey No. 9, Mahaveer The Watermark, Hitech City, Kondapur, Serilingampally",
    locality: "Hyderabad",
    region: "Telangana",
    postalCode: "500084",
    country: "IN",
  },
  hours: "Mon – Sat: 10:00 AM – 6:00 PM IST",
  social: {
    linkedin: "https://www.linkedin.com/company/telogica-limited/",
    facebook: "https://www.facebook.com/aishwaryatechtele",
    youtube: "https://www.youtube.com/user/aishwaryatechtele",
  },
  // Queried by name rather than pinned by coordinate, so the pin follows the
  // building rather than a lat/long that has to be re-verified on every move.
  maps:
    "https://maps.google.com/maps?q=Mahaveer%20The%20Watermark%2C%20Plot%20No%2011%2C%20Survey%20No%209%2C%20Kondapur%2C%20Hitech%20City%2C%20Hyderabad%2C%20Telangana%20500084",
};

export const nav = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/solutions" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Investors", href: "/investors" },
  { label: "Contact", href: "/contact" },
];

/** Signed-in customer menu, rendered from the header account dropdown. */
export const accountNav = [
  { label: "My orders", href: "/account/orders" },
  { label: "Quote requests", href: "/account/quotes" },
  { label: "Wishlist", href: "/account/wishlist" },
  { label: "Addresses", href: "/account/addresses" },
  { label: "Profile", href: "/account" },
];

export const adminNav = [
  { label: "Dashboard", href: "/admin" },
  { label: "Products", href: "/admin/products" },
  { label: "Orders", href: "/admin/orders" },
  { label: "Quotes", href: "/admin/quotes" },
  { label: "Messages", href: "/admin/messages" },
  { label: "Customers", href: "/admin/users" },
];

export const stats = [
  { value: "3", label: "Sectors served" },
  { value: "100 MHz–40 GHz", label: "RF spectrum coverage" },
  { value: "20+", label: "Years of engineering" },
  { value: "ISO 9001", label: "2015 certified quality" },
];
