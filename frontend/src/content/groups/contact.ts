import { defineGroup } from "../types";

/**
 * The contact page: hero, the four quick-contact cards, the enquiry form and
 * the head-office panel. Emails, phone numbers, hours, the address and social
 * links shown here come from Company details.
 */
export const contactGroup = defineGroup({
  key: "page:contact",
  label: "Contact page",
  section: "Pages",
  blurb:
    "The contact page heading, quick-contact card labels, every label and message on the enquiry form, and the head-office and map panels.",
  href: "/contact",
  defaults: {
    seo: {
      title: "Contact Telogica Limited | Hyderabad, India",
      description:
        "Contact Telogica Limited for product enquiries, quotes, support or investor questions. Registered office: Kondapur, Hitech City, Hyderabad. Email sales@telogica.com.",
    },
    hero: {
      eyebrow: "Contact us",
      title: "We respond within",
      titleAccent: "one working day",
      intro:
        "Whether you need a quotation, a product demonstration, calibration support, or want to discuss a custom requirement — our team responds within one working day.",
    },
    cards: {
      sales: { icon: "Mail", label: "Sales Inquiry" },
      support: { icon: "Mail", label: "Technical Support" },
      phone: { icon: "Phone", label: "Call Us" },
      hours: { icon: "Clock", label: "Business Hours" },
    },
    form: {
      title: "Send us an enquiry",
      subtitle: "We respond within one working day.",
      loadingText: "Loading form…",
      nameLabel: "Full Name *",
      namePlaceholder: "Your name",
      organisationLabel: "Organisation",
      organisationPlaceholder: "Company or department",
      emailLabel: "Email Address *",
      emailPlaceholder: "you@company.com",
      phoneLabel: "Phone Number",
      phonePlaceholder: "+91…",
      interestLabel: "I’m interested in *",
      interests: [
        "Telecom Products",
        "Railway Solutions",
        "Defence & RF",
        "EMS",
        "Investor Relations",
        "Request a Quote",
        "Technical Support",
        "Other",
      ],
      quoteInterest: "Request a Quote",
      quoteMessagePrefix: "I'd like a quote for:",
      messageLabel: "Message *",
      messagePlaceholder: "How can we help?",
      submitLabel: "Send Enquiry",
      sendingLabel: "Sending…",
      consentText: "By submitting this form, you agree to our",
      privacyLinkLabel: "Privacy Policy",
      privacyHref: "/privacy-policy",
      successTitle: "Thank you!",
      successText:
        "Your enquiry has reached our sales desk and a confirmation is on its way to your inbox. We respond within one working day.",
      sendAnotherLabel: "Send another enquiry",
    },
    office: {
      title: "Head Office",
    },
    map: {
      label: "Kondapur, Hitech City, Hyderabad",
      linkLabel: "Open in Google Maps",
    },
  },
  hints: {
    "hero.titleAccent": { label: "Title (highlighted end)", help: "Shown after the title in the brand gradient." },
    cards: { label: "Quick-contact cards", help: "The emails, phone number and hours shown on the cards come from Company details." },
    "cards.sales": { label: "Sales email card" },
    "cards.support": { label: "Support email card" },
    "cards.phone": { label: "Phone card" },
    "cards.hours": { label: "Business hours card" },
    form: { label: "Enquiry form" },
    "form.subtitle": { label: "Line under the form title" },
    "form.loadingText": { label: "Shown while the form loads" },
    "form.interests": {
      label: "“I’m interested in” options",
      help: "One per line. The first is selected by default.",
    },
    "form.quoteInterest": {
      label: "Option chosen for product quote links",
      help: "Pre-selected when a visitor arrives from a product’s “Request a quote” button. Should match one of the options above.",
    },
    "form.quoteMessagePrefix": { label: "Message started for product quote links", help: "Followed by the product name." },
    "form.consentText": { label: "Consent note", help: "Followed by the privacy policy link." },
    "form.privacyHref": { label: "Privacy policy link" },
    "form.successText": { label: "Success message" },
    "form.sendAnotherLabel": { label: "“Send another” link" },
    office: { label: "Head office panel", help: "The address, phones, email and social links come from Company details." },
    map: { label: "Map card", help: "Opens the Google Maps link from Company details." },
    "map.label": { label: "Location shown on the card" },
  },
});
