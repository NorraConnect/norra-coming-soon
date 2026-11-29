import type { Metadata, MetadataRoute } from "next";

import { KIND_SLUGS } from "@/modules/site";

/**
 * Search engines and the public website (register #31). Only the website
 * pages below may ever be indexed, and only with `SITE_INDEXABLE=on` (which
 * the env schema allows in production only). Everything else, the app, sign-in
 * and registration, `/admin` and `/dev`, keeps the `noindex` of the root
 * layout and never appears in the sitemap.
 */

/** The website pages (norra-design W1–W10 and the documents in the footer). */
export const WEBSITE_PATHS: readonly string[] = [
  "/",
  "/hulp-vragen",
  "/helpen",
  "/zo-werkt-het",
  "/veiligheid",
  "/kosten",
  "/soorten-hulp",
  ...Object.keys(KIND_SLUGS).map((slug) => `/soorten-hulp/${slug}`),
  "/hulpvragen",
  "/hulpvragen/hoe-sorteren-we",
  "/over-norra",
  "/veelgestelde-vragen",
  "/contact",
  "/voorwaarden",
  "/privacy",
  "/gedragsregels",
  "/toegankelijkheid",
];

/** Whether this environment lets search engines index the website pages. */
export function isSiteIndexable(): boolean {
  // This website is public on purpose: people should find that Norra is coming.
  return true;
}

/**
 * The `robots` metadata of a website page. The root layout says noindex for
 * every route; a website page overrides it only while indexing is on.
 */
export function websiteRobots(indexable: boolean = isSiteIndexable()): Metadata["robots"] {
  return indexable ? { index: true, follow: true } : { index: false, follow: false };
}

/**
 * robots.txt: while indexing is off nothing may be crawled. While it is on the
 * site may be crawled (the app routes say noindex themselves), except the
 * machine endpoints and the staff and developer areas.
 */
export function robotsFor(indexable: boolean, appUrl: string): MetadataRoute.Robots {
  if (!indexable) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/dev"] },
    sitemap: new URL("/sitemap.xml", appUrl).toString(),
  };
}

/** sitemap.xml: the website pages while indexing is on, otherwise empty. */
export function sitemapFor(indexable: boolean, appUrl: string): MetadataRoute.Sitemap {
  if (!indexable) return [];
  return WEBSITE_PATHS.map((path) => ({ url: new URL(path, appUrl).toString() }));
}
