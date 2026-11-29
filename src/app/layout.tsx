import type { Metadata, Viewport } from "next";
import { Lexend, Lexend_Exa } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { allMessages } from "@/i18n/messages";

import "./globals.css";

// SECURITY: next/font downloads the font files at build time and serves them
// from this domain, so the CSP keeps font-src 'self' and no visitor IP goes to
// Google (ADR-025).
const lexend = Lexend({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lexend",
  display: "swap",
});
const lexendExa = Lexend_Exa({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-lexend-exa",
  display: "swap",
});

/**
 * The texts the browser needs: only those of the client components (the
 * "Binnenkort" label in the header and the FAQ search). Everything else is
 * rendered to HTML at build time and stays out of the page payload.
 */
const CLIENT_MESSAGES = {
  Site: { comingSoon: allMessages.Site.comingSoon, faq: allMessages.Site.faq },
};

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
    <html lang={locale} className={`h-full antialiased ${lexend.variable} ${lexendExa.variable}`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-control focus:bg-primary focus:px-5 focus:py-3 focus:font-semibold focus:text-primary-foreground focus:outline-3 focus:outline-offset-3 focus:outline-ring"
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
