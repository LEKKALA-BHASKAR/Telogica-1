import { defineGroup } from "../types";

/**
 * Headings on the request-for-quote page and the account pages (sign in,
 * register, forgot / reset password). Form fields and validation messages
 * stay in code; the quote page's email, phone and hours come from Company
 * details.
 */
export const formsPagesGroup = defineGroup({
  key: "page:forms",
  label: "Quote & sign-in pages",
  section: "Pages",
  blurb:
    "Headings and introductions on the request-for-quote page and the sign-in, register and password pages.",
  href: "/quote",
  defaults: {
    quote: {
      seo: {
        title: "Request a Quote | Telogica Limited",
        description:
          "Request pricing for Telogica RF power amplifiers, optical fibre instrumentation, cable test equipment, custom configurations and volume orders.",
      },
      eyebrow: "Request for quotation",
      title: "Tell us what you need",
      intro:
        "Defence RF lines, bespoke monitoring systems and volume orders are priced to specification. Send us the requirement and our engineers respond within one business day.",
      contactTitle: "Prefer to talk?",
      successTitle: "Request received",
    },
    login: {
      pageTitle: "Sign in",
      eyebrow: "Account",
      title: "Sign in",
      intro: "Track orders, manage quote requests and check out faster.",
    },
    register: {
      pageTitle: "Create an account",
      eyebrow: "Account",
      title: "Create your account",
      intro: "One account for orders, quote requests and delivery tracking.",
    },
    forgotPassword: {
      pageTitle: "Forgot password",
      eyebrow: "Account",
      title: "Reset your password",
      intro: "We'll email you a link to choose a new one.",
    },
    resetPassword: {
      pageTitle: "Reset password",
      eyebrow: "Account",
      title: "Choose a new password",
      intro: "Pick something you haven't used before.",
    },
  },
  hints: {
    quote: { label: "Request a quote page", help: "The email, phone and hours in the side panel come from Company details." },
    "quote.contactTitle": { label: "Side panel heading" },
    "quote.successTitle": { label: "Heading after a request is sent" },
    login: { label: "Sign-in page" },
    register: { label: "Register page" },
    forgotPassword: { label: "Forgot password page" },
    resetPassword: { label: "Reset password page" },
    "login.pageTitle": { label: "Browser tab title" },
    "register.pageTitle": { label: "Browser tab title" },
    "forgotPassword.pageTitle": { label: "Browser tab title" },
    "resetPassword.pageTitle": { label: "Browser tab title" },
  },
});
