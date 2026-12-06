/**
 * Client testimonials.
 *
 * Source: Reckonwell's public Trustpilot profile ("Reckonwell Finance"),
 * https://uk.trustpilot.com/review/reckonwell.com — checked 1 December 2026.
 * Both reviews were labelled "Invited" (not "Verified") by Trustpilot.
 * Quotes are copied exactly; do not edit or shorten them.
 *
 * PUBLISHING: quotes appear on the website only when TESTIMONIALS_APPROVED is
 * true. Set it once Reckonwell has confirmed it is happy to quote these public
 * reviews in marketing (and that doing so follows Trustpilot's guidelines).
 * Until then the section shows only a link to the genuine review profile.
 *
 * Never add invented testimonials, client names, logos or ratings, and do not
 * add review or AggregateRating structured data.
 */
export const TESTIMONIALS_APPROVED = false;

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
    context: "Bookkeeping and monthly reporting client",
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
