import type { Metadata } from "next";
import { site } from "./site";

const SHARE_IMAGE_ALT = "Reckonwell — Accounting & Outsourced Finance Operations";

/**
 * Consistent per-page metadata: canonical URL, Open Graph and Twitter tags.
 *
 * Next.js merges metadata shallowly, so a page that sets no `openGraph`
 * inherits the layout's — including its URL. Every page uses this helper so
 * og:url, og:title and og:description always describe the page itself.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is instead of appending " | Reckonwell". */
  absoluteTitle?: boolean;
  noindex?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      // Page-level openGraph replaces the layout's, so the shared image is set here too.
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SHARE_IMAGE_ALT }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/twitter-image"] },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
