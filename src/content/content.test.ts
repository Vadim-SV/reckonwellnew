import { describe, expect, it } from "vitest";
import { GOOGLE_PROFILE_URL, googleReviews, reviewsProfile, testimonials } from "./testimonials";
import { credentials } from "./credentials";

describe("testimonials", () => {
  it("every review shown has a name, a date and a direct https link to the original", () => {
    for (const t of testimonials) {
      expect(t.quote.trim()).not.toBe("");
      expect(t.name.trim()).not.toBe("");
      expect(t.date).toMatch(/^[A-Z][a-z]+ \d{4}$/);
      expect(t.sourceUrl).toMatch(/^https:\/\//);
    }
  });

  it("Google reviews link to Google and are only shown with a verified profile URL", () => {
    for (const t of googleReviews) {
      expect(t.source).toBe("Google");
      expect(t.sourceUrl).toMatch(/^https:\/\/(www\.google\.|maps\.app\.goo\.gl|g\.page|goo\.gl)/);
    }
    if (reviewsProfile.source === "Google") {
      expect(GOOGLE_PROFILE_URL).toMatch(/^https:\/\//);
      expect(reviewsProfile.label).toBe("See our reviews on Google");
      expect(testimonials.every((t) => t.source === "Google")).toBe(true);
    } else {
      expect(testimonials.every((t) => t.source !== "Google")).toBe(true);
    }
  });

  it("never claims ratings, counts or 'verified' status in quotes or labels", () => {
    for (const t of testimonials) expect(`${t.quote} ${t.context ?? ""}`).not.toMatch(/\bverified\b|★|\d(\.\d)? ?\/ ?5/i);
  });
});

describe("credentials", () => {
  it("do not describe HMRC as authorising or endorsing Reckonwell", () => {
    for (const c of credentials) expect(`${c.label} ${c.detail}`).not.toMatch(/HMRC[- ](authorised|approved|endorsed)/i);
  });

  it("never use an HMRC logo", () => {
    for (const c of credentials) expect(c.logo?.src ?? "").not.toMatch(/hmrc/i);
  });
});
