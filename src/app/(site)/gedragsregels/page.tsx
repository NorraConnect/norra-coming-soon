import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { LegalPage } from "../_site/legal-page";
import { websiteRobots } from "../../_chrome/website-index";

/** Page title (`Auth.documents.conduct`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Auth.documents");
  return { title: t("conduct"), robots: websiteRobots() };
}

/** COMPLIANCE: draft placeholder until the legal text is approved (docs/spec/04-privacy.md). */
export default async function ConductPage() {
  const t = await getTranslations("Auth.documents");
  return <LegalPage document="conduct" title={t("conduct")} />;
}
