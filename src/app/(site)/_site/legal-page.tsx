import { getTranslations } from "next-intl/server";

import { emphasis } from "@/components/site/blocks";
import { LegalDocument } from "@/components/site/legal-document";
import { PrintButton } from "@/components/site/print-button";

/** The versions of the documents as the platform shows them (`CONSENT_VERSIONS`). */
const CONSENT_VERSIONS = {
  terms: "concept-2026-10",
  privacy: "concept-2026-10",
  provider_conduct: "concept-2026-10",
} as const;

/** Chapter keys per document in messages/site/legal.json. */
const CHAPTERS = {
  terms: ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"],
  privacy: ["c1", "c2", "c3", "c4", "c5", "c6", "c7"],
  conduct: ["c1", "c2", "c3", "c4", "c5", "c6"],
} as const;

const VERSION_OF = {
  terms: CONSENT_VERSIONS.terms,
  privacy: CONSENT_VERSIONS.privacy,
  conduct: CONSENT_VERSIONS.provider_conduct,
} as const;

/**
 * A legal document page (S14). COMPLIANCE: the texts are drafts ("[Tekst
 * volgt.]") until the lawyer approves them (04-privacy); the version shown is
 * the version people will consent to in the platform.
 */
export async function LegalPage({ document }: { document: keyof typeof CHAPTERS }) {
  const t = await getTranslations("Site.legal");
  const common = await getTranslations("Common");
  return (
    <LegalDocument
      title={t.rich(`titles.${document}`, emphasis)}
      version={t("version", { version: VERSION_OF[document] })}
      draftNotice={common("draftNotice")}
      tocLabel={t("toc")}
      printAction={<PrintButton label={t("print")} />}
      chapters={CHAPTERS[document].map((key) => ({
        id: `${document}-${key}`,
        // TS cannot pair each document with its own keys; CHAPTERS lists only existing keys.
        title: t(`${document}.${key}` as "terms.c1"),
        body: t("pending"),
      }))}
    />
  );
}
