import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { LegalPage } from "../_site/legal-page";
import { websiteRobots } from "../../_chrome/website-index";

/** Page title (`Auth.documents.terms`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Auth.documents");
  return { title: t("terms"), robots: websiteRobots() };
}

/** COMPLIANCE: draft placeholder until the legal text is approved (docs/spec/04-privacy.md). */
export default async function TermsPage() {
  const t = await getTranslations("Auth.documents");
  return <LegalPage document="terms" title={t("terms")} />;
}
