import type { Metadata, Viewport } from "next";
import { Figtree, Newsreader } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { allMessages } from "@/i18n/messages";

import "./globals.css";

// SECURITY: next/font downloads the font files at build time and serves them
// from this domain, so the CSP keeps font-src 'self' and no visitor IP goes to
// Google.
const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-figtree",
  display: "swap",
});
/** Only for a few emphasised words in headings (`<em>`). */
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["italic"],
  // The optical size gives large headings their finer, narrower letters.
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

/**
 * The texts the browser needs: only those of the client components (the FAQ
 * search). Everything else is rendered to HTML at build time and stays out of
 * the page payload.
 */
const CLIENT_MESSAGES = { Site: { faq: allMessages.Site.faq } };

/** Site title template and description (`Home.title`, `Home.subtitle`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Home");
  return {
    title: {
      default: t("title"),
      template: `%s – ${t("title")}`,
    },
    description: t("subtitle"),
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

/**
 * Root layout: `lang`, a skip link to `#main-content` and the translations.
 * Every page is prerendered to static HTML (`output: "export"`).
 */
export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  const t = await getTranslations("Common");

  return (
    <html lang={locale} className={`h-full antialiased ${figtree.variable} ${newsreader.variable}`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-card focus:px-5 focus:py-3.5 focus:font-semibold"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider locale={locale} messages={CLIENT_MESSAGES}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
