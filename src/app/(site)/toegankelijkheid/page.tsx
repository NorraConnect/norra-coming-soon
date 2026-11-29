import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { PageShell } from "@/components/layout/page-shell";
import { companyDetails } from "@/lib/company";
import { Section } from "@/components/layout/section";

import { websiteRobots } from "../../_chrome/website-index";

/** Date of the manual keyboard round (docs/toegankelijkheid/audit-2026-11.md). */
const AUDIT_DATE = new Date("2026-11-02T12:00:00Z");

const STANDARD_ITEMS = [
  "text",
  "buttons",
  "oneTask",
  "keyboard",
  "contrast",
  "language",
  "errors",
] as const;

const LIMITATION_ITEMS = ["externalPages", "screenReader"] as const;

/** Page title (`Accessibility.title`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Accessibility");
  return { title: t("title"), robots: websiteRobots() };
}

/**
 * Accessibility statement (INT-01), modelled on the Dutch government template.
 * COMPLIANCE: draft until the independent audit before launch.
 */
export default async function AccessibilityPage() {
  const t = await getTranslations("Accessibility");
  const tCommon = await getTranslations("Common");
  const date = new Intl.DateTimeFormat("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Amsterdam",
  }).format(AUDIT_DATE);
  // Only a configured number, never the placeholder (#22).
  const { phone } = companyDetails();

  return (
    <PageShell title={t("title")} intro={t("intro")}>
      <p className="rounded-lg border border-input p-4 text-lg">{tCommon("draftNotice")}</p>
      <Section variant="plain" title={t("status.title")}>
        <p className="text-lg">{t("status.text")}</p>
      </Section>
      <Section variant="plain" title={t("standard.title")}>
        <p className="text-lg">{t("standard.text")}</p>
        <ul className="flex list-disc flex-col gap-2 pl-6 text-lg">
          {STANDARD_ITEMS.map((item) => (
            <li key={item}>{t(`standard.items.${item}`)}</li>
          ))}
        </ul>
      </Section>
      <Section variant="plain" title={t("testing.title")}>
        <p className="text-lg">{t("testing.automatic")}</p>
        <p className="text-lg">{t("testing.manual", { date })}</p>
      </Section>
      <Section variant="plain" title={t("time.title")}>
        <p className="text-lg">{t("time.session")}</p>
        <p className="text-lg">{t("time.code")}</p>
        <p className="text-lg">{t("time.deadlines")}</p>
      </Section>
      <Section variant="plain" title={t("limitations.title")}>
        <p className="text-lg">{t("limitations.intro")}</p>
        <ul className="flex list-disc flex-col gap-2 pl-6 text-lg">
          {LIMITATION_ITEMS.map((item) => (
            <li key={item}>{t(`limitations.items.${item}`)}</li>
          ))}
        </ul>
      </Section>
      <Section variant="plain" title={t("contact.title")}>
        <p className="text-lg">{t("contact.text")}</p>
        <p className="text-lg">{t("contact.signedIn")}</p>
        {phone.href ? (
          <p className="text-lg">{t("contact.phone", { phone: phone.number })}</p>
        ) : null}
      </Section>
      <p className="text-lg text-muted-foreground">{t("date", { date })}</p>
    </PageShell>
  );
}
