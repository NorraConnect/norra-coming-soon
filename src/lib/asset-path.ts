/**
 * A file in `public/` with the base path in front. Next.js adds the base path
 * to links and its own files, but not to a plain image `src`; while the site
 * lives under `/norra-coming-soon` the photos need it too.
 */
export function assetPath(path: `/${string}`): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
