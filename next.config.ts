import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

/**
 * The website is exported as plain static files (`out/`) and served by GitHub
 * Pages. There is no server, so there are no accounts, forms or database here.
 *
 * `BASE_PATH` is set by the deploy workflow while the site lives at
 * `norraconnect.github.io/norra-coming-soon`; with an own domain it stays empty.
 */
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  reactStrictMode: true,
  poweredByHeader: false,
  typedRoutes: true,
  images: {
    // A static export has no image optimiser; the photos are already 1400 px JPEGs.
    unoptimized: true,
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(nextConfig);
