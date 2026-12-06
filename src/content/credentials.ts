/**
 * Professional credentials shown directly beneath the homepage hero.
 *
 * Source: the owner's brief of 6 December 2026 ("IAB Practice Licence,
 * HMRC-authorised tax agent, AML supervision, Xero and QuickBooks
 * certifications, where verified") and the badges on the current live site.
 *
 * Terminology:
 * - "HMRC-registered tax agent" — HMRC registers agents (Agent Services
 *   Account); it does not "authorise" them in a regulatory sense.
 * - AML supervision is shown without naming the supervisor: the live site's
 *   badge says HMRC, but IAB Practice Licence holders are usually supervised
 *   by the IAB. Owner to confirm the supervisory body and reference.
 * - HMRC's logo is never used: HMRC does not permit agents to use its branding.
 *
 * Set `show: false` to hide any item until it is confirmed.
 */
export type Credential = {
  label: string;
  detail: string;
  /** Logo image, or an icon name when no logo may be used. */
  logo?: { src: string; width: number; height: number; alt: string };
  icon?: "landmark" | "shield";
  show: boolean;
};

export const credentials: Credential[] = [
  {
    label: "IAB Practice Licence",
    detail: "Licensed by the International Association of Bookkeepers",
    logo: { src: "/trust/iab.png", width: 792, height: 248, alt: "International Association of Bookkeepers" },
    show: true,
  },
  {
    label: "HMRC-registered tax agent",
    detail: "We can deal with HMRC on your behalf, with your authorisation",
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
    label: "Xero certified advisor",
    detail: "Xero advisor certification",
    logo: { src: "/trust/xero.png", width: 1210, height: 589, alt: "Xero" },
    show: true,
  },
  {
    label: "QuickBooks ProAdvisor",
    detail: "QuickBooks Certified ProAdvisor",
    logo: { src: "/trust/quickbooks.png", width: 602, height: 800, alt: "QuickBooks" },
    show: true,
  },
];
