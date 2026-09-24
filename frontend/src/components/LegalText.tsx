import type { Company } from "@/content/server";

/**
 * Renders a paragraph of legal copy edited in the admin panel, filling the
 * `{placeholders}` from Company details so the registered name, address and
 * emails always match. Email placeholders become mailto links; unknown
 * placeholders are left as typed so a typo is visible rather than silent.
 */
export function LegalText({ text, company }: { text: string; company: Company }) {
  const { address } = company;
  const values: Record<string, string> = {
    name: company.name,
    legalNote: company.legalNote,
    address: [address.line1, address.line2, address.city].filter(Boolean).join(", "),
  };
  const emails: Record<string, string> = {
    salesEmail: company.email.sales,
    supportEmail: company.email.support,
    investorsEmail: company.email.investors,
  };

  return (
    <>
      {text.split(/(\{[A-Za-z]+\})/).map((part, i) => {
        const key = part.match(/^\{([A-Za-z]+)\}$/)?.[1];
        if (key && key in emails) {
          return (
            <a key={i} href={`mailto:${emails[key]}`}>
              {emails[key]}
            </a>
          );
        }
        if (key && key in values) return values[key];
        return part;
      })}
    </>
  );
}
