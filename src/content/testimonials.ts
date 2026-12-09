/**
 * Client reviews, shown beneath the homepage hero.
 *
 * PRIMARY SOURCE: Google reviews (no API, no widget, no paid service — every
 * review is copied in by hand).
 *
 * Status, 9 December 2026: no Google Business Profile for Reckonwell could be
 * found or verified, so GOOGLE_PROFILE_URL is null and `googleReviews` is
 * empty. Until both are filled in, the site keeps showing the two genuine
 * reviews from Reckonwell's public Trustpilot profile ("Reckonwell Finance"),
 * https://uk.trustpilot.com/review/reckonwell.com — checked 1 December 2026.
 * Both were labelled "Invited" (not "Verified") by Trustpilot.
 *
 * HOW TO ADD GOOGLE REVIEWS (manual, owner-approved only):
 * 1. Set GOOGLE_PROFILE_URL to the verified Business Profile review link
 *    (e.g. the "Read reviews" link from Google Maps, or a g.page/.../review URL).
 * 2. For each approved review, open it on Google Maps, use "Share review" to
 *    copy its direct link, and add an entry to `googleReviews` with the quote
 *    copied exactly (short reviews are fine — never edit or combine them), the
 *    reviewer's name as shown on Google, the month and year, and that link.
 * 3. Once at least one Google review is listed, the homepage switches to the
 *    Google reviews and the "See our reviews on Google" link automatically,
 *    and the Trustpilot links are no longer shown.
 *
 * Never add invented, paraphrased or placeholder reviews, client names, star
 * ratings or review counts, and never add Review or AggregateRating
 * structured data.
 */

/** Master switch: set to false to hide all quotes and show only a profile link. */
export const TESTIMONIALS_APPROVED = true;

/** Verified Google Business Profile review link. null until verified by the owner. */
export const GOOGLE_PROFILE_URL: string | null = null;

/** Trustpilot profile, used only until approved Google reviews are available. */
export const TRUSTPILOT_PROFILE_URL = "https://uk.trustpilot.com/review/reckonwell.com";

export type ReviewSource = "Google" | "Trustpilot";

export type Testimonial = {
  quote: string;
  name: string;
  /** e.g. "July 2024" */
  date: string;
  /** Short note on what the client used, taken from the review itself. */
  context?: string;
  source: ReviewSource;
  /** Direct link to the original review. */
  sourceUrl: string;
};

/** Approved Google reviews, copied in by hand. Empty until the profile is verified. */
export const googleReviews: Testimonial[] = [];

const trustpilotReviews: Testimonial[] = [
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

const googleProfile = googleReviews.length > 0 ? GOOGLE_PROFILE_URL : null;

/** The reviews currently shown: Google once available, otherwise Trustpilot. */
export const testimonials: Testimonial[] = googleProfile ? googleReviews : trustpilotReviews;

/** Profile link and label that accompany the reviews shown. */
export const reviewsProfile: { href: string; label: string; source: ReviewSource } = googleProfile
  ? { href: googleProfile, label: "See our reviews on Google", source: "Google" }
  : { href: TRUSTPILOT_PROFILE_URL, label: "Read our reviews", source: "Trustpilot" };
