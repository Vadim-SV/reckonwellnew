/**
 * Client testimonials.
 *
 * Source: Reckonwell's public Trustpilot profile ("Reckonwell Finance"),
 * https://uk.trustpilot.com/review/reckonwell.com — checked 1 December 2026.
 * Both reviews were labelled "Invited" (not "Verified") by Trustpilot.
 * Quotes are copied exactly; do not edit or shorten them.
 *
 * PUBLISHING: quotes appear on the website only when TESTIMONIALS_APPROVED is
 * true. Switched on 6 Dec 2026 after the owner asked for genuine client
 * testimonials with names and sources on the homepage. Set it to false to show
 * only a link to the review profile. Never describe these as "verified":
 * Trustpilot labels them "Invited".
 *
 * Never add invented testimonials, client names, logos or ratings, and do not
 * add review or AggregateRating structured data.
 */
export const TESTIMONIALS_APPROVED = true; // owner asked to display genuine, verified reviews (brief of 6 Dec 2026)

export const REVIEWS_URL = "https://uk.trustpilot.com/review/reckonwell.com";

export type Testimonial = {
  quote: string;
  name: string;
  /** e.g. "July 2024" */
  date: string;
  /** Short note on what the client used, taken from the review itself. */
  context?: string;
  source: "Trustpilot";
  sourceUrl: string;
};

export const testimonials: Testimonial[] = [
  {
    quote: "Very responsive, reliable and knowledgeable accountants.",
    name: "Krasimira Zagarova",
    date: "July 2024",
    source: "Trustpilot",
    sourceUrl: "https://uk.trustpilot.com/reviews/66a764523163dcc613377f7c",
  },
  {
    quote: "Fast and high-quality",
    name: "Aleksandr Belous",
    date: "July 2024",
    source: "Trustpilot",
    sourceUrl: "https://uk.trustpilot.com/reviews/669bae9aa3fdb9fded0a72af",
  },
];
