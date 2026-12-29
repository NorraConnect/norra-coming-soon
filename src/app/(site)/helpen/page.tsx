import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import {
  ButtonLink,
  CheckList,
  ClosingPanel,
  PanelSection,
  QuestionsSection,
  Receipt,
  Section,
  SectionHead,
  SiteHero,
  SiteTable,
  Steps,
  TextGrid,
  TextLink,
  emphasis,
} from "@/components/site/blocks";
import { Photo } from "@/components/site/photo";
import {
  costExample,
  feePercentages,
  hourlyBand,
  kindsOfHelp,
  type KindCode,
} from "@/modules/site";

import { callNorra } from "../../_chrome/call-norra";
import { websiteRobots } from "../../_chrome/website-index";
import { siteQuestions } from "../_site/questions";

/** Page title and description (`Site.offerHelp`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.offerHelp");
  return { title: t("metaTitle"), description: t("metaDescription"), robots: websiteRobots() };
}

/** The example price of W4: 1,5 uur gezelschap for € 25. */
const EXAMPLE_PRICE_CENTS = 2500;

/** The registration of a provider, with this page as the entry (K13). */
const REGISTER_HREF = "/registreren/helpen?via=website_help";

/** "Wat verdient u?": how the payment works, beside an example. */
async function Earnings() {
  const t = await getTranslations("Site.offerHelp.earn");
  const [band, example, fee] = await Promise.all([
    hourlyBand(),
    costExample(EXAMPLE_PRICE_CENTS),
    feePercentages(),
  ]);
  return (
    <PanelSection labelledBy="earn-title">
      <div className="stack pair">
        <div className="flow gap-[22px]">
          <SectionHead
            id="earn-title"
            title={t.rich("title", emphasis)}
            intro={t("intro", { min: band.min, max: band.max })}
          />
          <CheckList
            items={(["point1", "point2", "point3"] as const).map((key) => ({ key, text: t(key) }))}
          />
        </div>
        <div className="panel-small bg-card">
          <h3>{t("exampleTitle")}</h3>
          <Receipt
            lines={[
              { label: t("price"), amount: example.price },
              {
                label: t("fee", { fee: fee.provider }),
                amount: t("feeAmount", { amount: example.providerFee }),
              },
            ]}
            total={{ label: t("payout"), amount: example.providerPayout }}
          />
        </div>
      </div>
    </PanelSection>
  );
}

/** "Waarbij kunt u helpen?": every kind with examples and the minimum age. */
async function KindsTable() {
  const t = await getTranslations("Site.offerHelp.kinds");
  const shared = await getTranslations("Site.shared");
  const kinds = await kindsOfHelp();
  return (
    <Section labelledBy="kinds-title">
      <SectionHead id="kinds-title" title={t.rich("title", emphasis)} intro={t("intro")} />
      <SiteTable
        stacked
        caption={t("caption")}
        head={[t("kind"), t("examples"), t("age")]}
        rows={kinds.map((kind) => {
          const code = kind.code as KindCode;
          return [
            shared(`kinds.${code}.name`),
            t(`example.${code}`),
            // Hard spaces keep the age on one line in the narrow tablet column.
            // BUSINESS RULE: the age comes from services.min_provider_age (18 for admin_help).
            shared("kindsMeta.fromAge", { age: kind.minProviderAge }).replaceAll(" ", "\u00a0"),
          ];
        })}
      />
      <p className="note">
        {t("neverLabel")} {t("neverText")}
      </p>
    </Section>
  );
}

/** "Zo werkt de screening" in five steps, with why; anchor `#screening` for the footer. */
async function Screening() {
  const t = await getTranslations("Site.offerHelp.screening");
  return (
    <PanelSection id="screening" labelledBy="screening-title">
      <div className="stack pair">
        <div className="flow gap-8">
          <SectionHead id="screening-title" title={t.rich("title", emphasis)} />
          <Steps
            steps={(["step1", "step2", "step3", "step4", "step5"] as const).map((key) => ({
              title: t(key),
              text: t(`${key}Text`),
            }))}
          />
        </div>
        <div className="flow gap-3.5">
          {/* Helpers are not only students: also fit people with time after their working life. */}
          <Photo
            name="helper_retired"
            alt={t("photoAlt")}
            className="photo-rounded photo-panel object-[25%_40%]"
          />
          <h3>{t("whyTitle")}</h3>
          <p>{t("whyText")}</p>
          <p>{t("duration")}</p>
        </div>
      </div>
    </PanelSection>
  );
}

/** The agreements and the tax note (DAC7). */
async function Agreements() {
  const t = await getTranslations("Site.offerHelp.agreements");
  return (
    <Section labelledBy="agreements-title">
      <SectionHead id="agreements-title" title={t.rich("title", emphasis)} />
      <TextGrid
        columns={4}
        items={(["viaNorra", "noPins", "startCode", "doubt"] as const).map((key) => ({
          title: t(key),
          text: t(`${key}Text`),
        }))}
      />
      <TextLink href="/gedragsregels">{t("rules")}</TextLink>
      {/* COMPLIANCE: DAC7, the tax details are asked before the first payout. */}
      <div className="panel-small on-sand gap-2.5 py-8">
        <h3>{t("taxTitle")}</h3>
        <p className="narrow">{t("taxText")}</p>
      </div>
    </Section>
  );
}

/** `/helpen` (W4, INT-01): why help, what you earn, the kinds, the screening and the agreements; public. */
export default async function OfferHelpPage() {
  const t = await getTranslations("Site.offerHelp");
  const shared = await getTranslations("Site.shared.cta");
  const call = callNorra("/contact");
  const [kinds, questions] = await Promise.all([
    kindsOfHelp(),
    siteQuestions(["age", "insured", "kvk", "whenPaid"]),
  ]);
  // BUSINESS RULE: the youngest provider age follows the categories (16 for most kinds).
  const minAge = Math.min(...kinds.map((kind) => kind.minProviderAge));
  return (
    <main id="main-content" className="flex-1">
      <SiteHero
        title={t.rich("hero.title", emphasis)}
        intro={t("hero.intro", { age: minAge })}
        actions={
          <>
            <ButtonLink href={REGISTER_HREF}>{shared("offerHelp")}</ButtonLink>
            <ButtonLink href="/hulpvragen" variant="outline">
              {t("hero.nearby")}
            </ButtonLink>
          </>
        }
        photo="helper_student"
        photoAlt={t("hero.photoAlt")}
        photoClassName="object-[72%_40%]"
      />
      <Section labelledBy="why-title">
        <SectionHead id="why-title" title={t.rich("why.title", emphasis)} />
        <TextGrid
          columns={4}
          items={(["when", "fair", "near", "matters"] as const).map((key) => ({
            title: t(`why.${key}`),
            text: t(`why.${key}Text`),
          }))}
        />
      </Section>
      <Earnings />
      <KindsTable />
      <Screening />
      <Agreements />
      <QuestionsSection
        id="faq-title"
        title={shared.rich("questions", emphasis)}
        questions={questions}
        more={{ href: "/veelgestelde-vragen", label: shared("allQuestions") }}
        className="pt-0"
      />
      <ClosingPanel id="closing-title" title={t.rich("call.title", emphasis)} text={t("call.text")}>
        <ButtonLink href={REGISTER_HREF}>{shared("offerHelp")}</ButtonLink>
        <ButtonLink href={call.href} variant="outline">
          {shared("orCall", { number: call.number })}
        </ButtonLink>
      </ClosingPanel>
    </main>
  );
}
