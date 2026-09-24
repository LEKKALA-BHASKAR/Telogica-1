import { defineGroup } from "../types";

/** The page shown for any address that does not exist on the site. */
export const notFoundGroup = defineGroup({
  key: "page:not-found",
  label: "Page not found (404)",
  section: "Pages",
  blurb: "The message and buttons visitors see when they follow a broken or outdated link.",
  href: "/this-page-does-not-exist",
  defaults: {
    code: "404",
    title: "Page not found",
    intro: "The page you’re looking for doesn’t exist or has moved.",
    primary: { label: "Back home", href: "/" },
    secondary: { label: "Browse products", href: "/products" },
  },
  hints: {
    code: { label: "Large number", help: "Shown in the brand gradient above the heading." },
    title: { label: "Heading" },
  },
});
