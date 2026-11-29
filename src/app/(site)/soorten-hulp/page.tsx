import type { Metadata } from "next";
import Link from "next/link";
import { ComingSoonTag } from "@/components/site/coming-soon-tag";
import { getTranslations } from "next-intl/server";

import { ErrorIcon, PhoneIcon } from "@/components/icons";
import { Band, ButtonLink, ClosingCta, Eyebrow, SiteHero } from "@/components/site/blocks";

import { callNorra } from "../../_chrome/call-norra";
import { KindCards } from "../_site/kind-cards";
import { websiteRobots } from "../../_chrome/website-index";

/** Page title and description (`Site.kinds.overview`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.kinds.overview");
  return { title: t("metaTitle"), description: t("metaDescription"), robots: websiteRobots() };
}

/** The five things Norra does not do (W7), in the order of the design. */
const NOT_DONE = ["care", "money", "trade", "transport", "emergency"] as const;

/** `/soorten-hulp` (W7, INT-01): the six kinds of help and what Norra does not do; public. */
export default async function KindsOfHelpPage() {
  const t = await getTranslations("Site.kinds.overview");
  const shared = await getTranslations("Site.shared");
  const call = await callNorra("/contact");
  const findHelp = "/registreren/hulp-zoeken?via=website_category";

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <SiteHero
        eyebrow={<Eyebrow>{t("eyebrow")}</Eyebrow>}
        title={t("title")}
        intro={t("intro")}
        actions={
          <>
            <ButtonLink href={findHelp}>{shared("cta.findHelp")}</ButtonLink>
            <Link
              href="/hulpvragen"
              prefetch={false}
              className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4"
            >
              {t("browse")}
              <ComingSoonTag className="ml-2" />
            </Link>
          </>
        }
        photo="home_help"
        photoAlt={t("photoAlt")}
      />

      <Band tone="ice">
        <KindCards variant="full" headingLevel={2} />
      </Band>

      <Band tone="page" labelledBy="not-title">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="flex flex-col gap-5">
            <div className="flex max-w-text flex-col gap-3">
              <h2 id="not-title" className="text-h2">
                {t("notTitle")}
              </h2>
              <p className="text-intro">{t("notIntro")}</p>
            </div>
            <ul className="flex flex-col border-t border-border">
              {NOT_DONE.map((key) => (
                <li key={key} className="flex gap-3 border-b border-border py-4">
                  <ErrorIcon size={20} className="mt-1 shrink-0" />
                  <span>
                    <strong>{t(`not.${key}.label`)}</strong> {t(`not.${key}.text`)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <aside aria-labelledby="why-title" className="flex flex-col gap-3 self-start">
            <h3 id="why-title" className="text-h3">
              {t("whyTitle")}
            </h3>
            <p>{t("whyText")}</p>
            <p>
              <Link
                href="/veiligheid"
                prefetch={false}
                className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4"
              >
                {t("whyLink")}
              </Link>
            </p>
          </aside>
        </div>

        <div className="flex flex-col gap-5 border-2 border-foreground bg-card p-6 tablet:flex-row tablet:items-center tablet:justify-between">
          <div className="flex gap-4">
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center bg-muted"
            >
              <PhoneIcon />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-h3">{t("doubtTitle")}</h2>
              <p>{t("doubtText")}</p>
            </div>
          </div>
          <ButtonLink href={call.href} variant="secondary" className="shrink-0 gap-2">
            <PhoneIcon size={20} />
            {call.number}
          </ButtonLink>
        </div>
      </Band>

      <Band tone="page" className="pt-0">
        <ClosingCta
          title={t("closingTitle")}
          text={t("closingText")}
          action={{ href: findHelp, label: shared("cta.findHelp") }}
          call={{ href: call.href, label: shared("cta.orCall", { number: call.number }) }}
        />
      </Band>
    </main>
  );
}
