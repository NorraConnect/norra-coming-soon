import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import {
  ButtonLink,
  CheckList,
  ClosingPanel,
  PanelSection,
  Section,
  SectionHead,
  SiteHero,
  Steps,
  TextLink,
  emphasis,
} from "@/components/site/blocks";
import { feePercentages, kindsOfHelp } from "@/modules/site";

import { callNorra, phoneInText } from "../../_chrome/call-norra";
import { websiteRobots } from "../../_chrome/website-index";

/** Page title and description (`Site.howItWorks`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.howItWorks");
  return { title: t("metaTitle"), description: t("metaDescription"), robots: websiteRobots() };
}

const FIND_HELP_HREF = "/registreren/hulp-zoeken?via=website_help";
const OFFER_HELP_HREF = "/registreren/helpen?via=website_help";

/** `/zo-werkt-het` (W2, INT-01): every step for both sides, below each other; public. */
export default async function HowItWorksPage() {
  const t = await getTranslations("Site.howItWorks");
  const shared = await getTranslations("Site.shared.cta");
  const call = callNorra("/contact");
  const [kinds, fee] = await Promise.all([kindsOfHelp(), feePercentages()]);
  // BUSINESS RULE: the youngest provider age follows the categories (16 for most kinds).
  const minAge = Math.min(...kinds.map((kind) => kind.minProviderAge));

  return (
    <main id="main-content" className="flex-1">
      <SiteHero
        title={t.rich("hero.title", emphasis)}
        intro={t("hero.intro")}
        actions={
          <>
            <ButtonLink href="#hulp-zoeken">{shared("findHelp")}</ButtonLink>
            <ButtonLink href="#zelf-helpen" variant="outline">
              {shared("offerHelp")}
            </ButtonLink>
          </>
        }
        photo="companionship_game"
        photoAlt={t("hero.photoAlt")}
        photoClassName="object-[62%_40%]"
      />

      <Section id="hulp-zoeken" labelledBy="seek-title">
        <SectionHead
          id="seek-title"
          title={t.rich("steps.seek", emphasis)}
          intro={t("steps.seekIntro")}
        />
        <Steps
          columns={2}
          steps={([1, 2, 3, 4, 5, 6, 7, 8] as const).map((step) => ({
            title: t(`steps.seek${step}`),
            text: t(`steps.seek${step}Text`),
          }))}
        />
        <div className="button-row">
          <ButtonLink href={FIND_HELP_HREF}>{shared("findHelp")}</ButtonLink>
        </div>
      </Section>

      <PanelSection id="zelf-helpen" labelledBy="offer-title">
        <SectionHead
          id="offer-title"
          title={t.rich("steps.offer", emphasis)}
          intro={t("steps.offerIntro")}
        />
        <Steps
          columns={2}
          steps={([1, 2, 3, 4, 5, 6] as const).map((step) => ({
            title: t(`steps.offer${step}`),
            text: t(`steps.offer${step}Text`, { age: minAge, fee: fee.provider }),
          }))}
        />
        <div className="button-row">
          <ButtonLink href={OFFER_HELP_HREF}>{shared("offerHelp")}</ButtonLink>
        </div>
      </PanelSection>

      <Section labelledBy="scope-title">
        <SectionHead id="scope-title" title={t.rich("scope.title", emphasis)} />
        <div className="grid-list cols-2">
          <div className="panel-small on-sand gap-5">
            <h3>{t("scope.does")}</h3>
            <CheckList
              items={(["does1", "does2", "does3", "does4"] as const).map((key) => ({
                key,
                text: t(`scope.${key}`),
              }))}
            />
          </div>
          <div className="panel-small on-sand gap-5">
            <h3>{t("scope.doesNot")}</h3>
            <CheckList
              mark="cross"
              items={(["doesNot1", "doesNot2", "doesNot3", "doesNot4"] as const).map((key) => ({
                key,
                text: t(`scope.${key}`),
              }))}
            />
          </div>
        </div>
        <div className="flow ruled gap-2">
          <h3>{t("safety.title")}</h3>
          <p className="narrow">{t("safety.text")}</p>
          <TextLink href="/veiligheid">{t("safety.action")}</TextLink>
        </div>
      </Section>

      <ClosingPanel
        id="closing-title"
        title={t.rich("closing.title", emphasis)}
        text={t("closing.text", { number: phoneInText() })}
      >
        <ButtonLink href={FIND_HELP_HREF}>{shared("findHelp")}</ButtonLink>
        <ButtonLink href="/veelgestelde-vragen" variant="outline">
          {t("closing.faq")}
        </ButtonLink>
      </ClosingPanel>
    </main>
  );
}
