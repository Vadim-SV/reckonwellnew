/**
 * Professional credentials shown directly beneath the homepage hero.
 *
 * Source: the owner's briefs of 6 and 9 December 2026 (IAB Fellow and
 * Practice Licence, HMRC tax agent, AML supervision, Xero and QuickBooks
 * certification, Professional Indemnity Insurance) and the badges on the
 * current live site. Owner to confirm each item is current before launch.
 *
 * Wording rules (no implied endorsement):
 * - "HMRC-registered tax agent", not "HMRC-authorised": HMRC registers agents
 *   (Agent Services Account) and clients authorise them; HMRC does not
 *   authorise, approve or endorse agents. HMRC's logo is never used.
 * - Xero and QuickBooks logos identify the certification held, not an
 *   endorsement of Reckonwell by those companies.
 * - AML supervision is shown without naming the supervisor until the owner
 *   confirms the supervisory body and reference.
 *
 * Set `show: false` to hide any item until it is confirmed.
 */
export type Credential = {
  label: string;
  detail: string;
  /** Logo image, or an icon name when no logo may be used. */
  logo?: { src: string; width: number; height: number; alt: string };
  icon?: "landmark" | "shield" | "badge";
  show: boolean;
};

export const credentials: Credential[] = [
  {
    label: "IAB Fellow & Practice Licence",
    detail: "Fellow of the International Association of Bookkeepers, with an IAB Practice Licence",
    logo: { src: "/trust/iab.png", width: 792, height: 248, alt: "International Association of Bookkeepers" },
    show: true,
  },
  {
    label: "HMRC-registered tax agent",
    detail: "Registered with HMRC to act for clients who authorise us",
    icon: "landmark",
    show: true,
  },
  {
    label: "AML supervised",
    detail: "Supervised for anti-money laundering compliance",
    icon: "shield",
    show: true,
  },
  {
    label: "Xero certified",
    detail: "Xero advisor certification",
    logo: { src: "/trust/xero.png", width: 1210, height: 589, alt: "Xero" },
    show: true,
  },
  {
    label: "QuickBooks certified",
    detail: "QuickBooks Certified ProAdvisor",
    logo: { src: "/trust/quickbooks.png", width: 602, height: 800, alt: "QuickBooks" },
    show: true,
  },
  {
    label: "Professional indemnity insured",
    detail: "Covered by Professional Indemnity Insurance",
    icon: "badge",
    show: true,
  },
];
