import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { CheckList, PageHead } from "@/components/site/blocks";
import { companyDetails } from "@/lib/company";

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

/** One chapter of the statement. */
function Chapter({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="chapter">
      <h2>{title}</h2>
      {children}
    </section>
  );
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
    <main id="main-content" className="flex-1">
      <PageHead title={<em>{t("title")}</em>} intro={t("intro")}>
        <p className="meta">{tCommon("draftNotice")}</p>
      </PageHead>
      <div className="section pt-12">
        <div className="wrap">
          <div className="max-w-[860px]">
            <Chapter title={t("status.title")}>
              <p>{t("status.text")}</p>
            </Chapter>
            <Chapter title={t("standard.title")}>
              <p>{t("standard.text")}</p>
              <CheckList
                items={STANDARD_ITEMS.map((key) => ({ key, text: t(`standard.items.${key}`) }))}
              />
            </Chapter>
            <Chapter title={t("testing.title")}>
              <p>{t("testing.automatic")}</p>
              <p>{t("testing.manual", { date })}</p>
            </Chapter>
            <Chapter title={t("time.title")}>
              <p>{t("time.session")}</p>
              <p>{t("time.code")}</p>
              <p>{t("time.deadlines")}</p>
            </Chapter>
            <Chapter title={t("limitations.title")}>
              <p>{t("limitations.intro")}</p>
              <ul className="grid list-disc gap-2.5 pl-6">
                {LIMITATION_ITEMS.map((item) => (
                  <li key={item}>{t(`limitations.items.${item}`)}</li>
                ))}
              </ul>
            </Chapter>
            <Chapter title={t("contact.title")}>
              <p>{t("contact.text")}</p>
              <p>
                {t("contact.signedIn")}
                {phone.href ? ` ${t("contact.phone", { phone: phone.number })}` : null}
              </p>
              <p className="meta">{t("date", { date })}</p>
            </Chapter>
          </div>
        </div>
      </div>
    </main>
  );
}
