import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import {
  ButtonLink,
  CheckList,
  ClosingPanel,
  SectionHead,
  SiteHero,
  TextLink,
  emphasis,
} from "@/components/site/blocks";

import { callNorra } from "../../_chrome/call-norra";
import { websiteRobots } from "../../_chrome/website-index";
import { KindPhotoCards } from "../_site/kind-cards";

/** Page title and description (`Site.kinds.overview`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.kinds.overview");
  return { title: t("metaTitle"), description: t("metaDescription"), robots: websiteRobots() };
}

/** The five things Norra does not do (W7), in the order of the design. */
const NOT_DONE = ["care", "money", "trade", "transport", "emergency"] as const;

const FIND_HELP_HREF = "/registreren/hulp-zoeken?via=website_category";

/** `/soorten-hulp` (W7, INT-01): the six kinds of help and what Norra does not do; public. */
export default async function KindsOfHelpPage() {
  const t = await getTranslations("Site.kinds.overview");
  const shared = await getTranslations("Site.shared");
  const call = callNorra("/contact");
  return (
    <main id="main-content" className="flex-1">
      <SiteHero
        title={t.rich("title", emphasis)}
        intro={t("intro")}
        actions={
          <>
            <ButtonLink href={FIND_HELP_HREF}>{shared("cta.findHelp")}</ButtonLink>
            <ButtonLink href="/hulpvragen" variant="outline">
              {t("browse")}
            </ButtonLink>
          </>
        }
        photo="home_help"
        photoAlt={t("photoAlt")}
        photoClassName="object-[50%_40%]"
      />
      <div className="space-small" />
      <section aria-label={t("metaTitle")} className="wide w-full">
        <div className="panel on-sand p-[clamp(16px,3vw,40px)]">
          <KindPhotoCards />
        </div>
      </section>

      <section aria-labelledby="not-title" className="section">
        <div className="wrap stack pair">
          <div className="flow gap-[22px]">
            <SectionHead
              id="not-title"
              title={t.rich("notTitle", emphasis)}
              intro={t("notIntro")}
            />
            <CheckList
              mark="cross"
              items={NOT_DONE.map((key) => ({
                key,
                text: (
                  <>
                    <strong>{t(`not.${key}.label`)}</strong> {t(`not.${key}.text`)}
                  </>
                ),
              }))}
            />
          </div>
          <div className="panel on-sand flow">
            <h3>{t("whyTitle")}</h3>
            <p>{t("whyText")}</p>
            <TextLink href="/veiligheid">{t("whyLink")}</TextLink>
            <div className="flow ruled gap-2.5">
              <h3>{t("doubtTitle")}</h3>
              <p>{t("doubtText")}</p>
              <TextLink href={call.href}>{call.number}</TextLink>
            </div>
          </div>
        </div>
      </section>

      <ClosingPanel
        id="closing-title"
        title={t.rich("closingTitle", emphasis)}
        text={t("closingText")}
      >
        <ButtonLink href={FIND_HELP_HREF}>{shared("cta.findHelp")}</ButtonLink>
        <ButtonLink href={call.href} variant="outline">
          {shared("cta.orCall", { number: call.number })}
        </ButtonLink>
      </ClosingPanel>
    </main>
  );
}
