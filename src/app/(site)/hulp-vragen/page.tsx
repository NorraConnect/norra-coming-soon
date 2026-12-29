import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import {
  ButtonLink,
  CheckList,
  ClosingPanel,
  PanelSection,
  QuestionsSection,
  Section,
  SectionHead,
  SiteHero,
  Steps,
  TextGrid,
  TextLink,
  emphasis,
} from "@/components/site/blocks";
import { Photo } from "@/components/site/photo";
import { formatEuro } from "@/lib/money";
import { feePercentages, hourlyBand, kindsOfHelp, type KindCode } from "@/modules/site";

import { callNorra } from "../../_chrome/call-norra";
import { websiteRobots } from "../../_chrome/website-index";
import { KindDrawingCards } from "../_site/kind-cards";
import { siteQuestions } from "../_site/questions";

/** Page title and description (`Site.askHelp`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.askHelp");
  return { title: t("metaTitle"), description: t("metaDescription"), robots: websiteRobots() };
}

/** The example price of W3: 1,5 uur gezelschap for € 25. */
const EXAMPLE_PRICE_CENTS = 2500;

/** The registration of a requester, with this page as the entry (K13). */
const REGISTER_HREF = "/registreren/hulp-zoeken?via=website_hulp_vragen";

/** The example card number of the design; not a real start code. */
const EXAMPLE_START_CODE = "4827";

/** "Voor wie zoekt u hulp?": yourself or someone else, each with its own link. */
async function ForWhom() {
  const t = await getTranslations("Site.askHelp.forWhom");
  return (
    <Section labelledBy="for-whom-title">
      <SectionHead id="for-whom-title" title={t.rich("title", emphasis)} />
      <div className="grid-list cols-2">
        {(
          [
            ["self", "/zo-werkt-het"],
            ["other", "#mantelzorger"],
          ] as const
        ).map(([key, href]) => (
          <div key={key} className="panel-small on-sand gap-3">
            <h3>{t(key)}</h3>
            <p>{t(`${key}Text`)}</p>
            <TextLink href={href}>{t(`${key}Link`)}</TextLink>
          </div>
        ))}
      </div>
    </Section>
  );
}

/** The six kinds of help, and what Norra does not do. */
async function Kinds() {
  const t = await getTranslations("Site.askHelp.kinds");
  const shared = await getTranslations("Site.shared.kinds");
  const kinds = await kindsOfHelp();
  return (
    <PanelSection labelledBy="kinds-title">
      <SectionHead id="kinds-title" title={t.rich("title", emphasis)} intro={t("intro")} />
      <KindDrawingCards
        tall
        kinds={kinds.map((kind) => {
          const code = kind.code as KindCode;
          return { code, title: shared(`${code}.name`), text: shared(`${code}.story`) };
        })}
      />
      <p className="narrow">
        {t("notLabel")} {t("notText")}
      </p>
    </PanelSection>
  );
}

/**
 * One provider card as a requester sees it when comparing. The provider is
 * fictional, and the card says so.
 */
async function ExampleProvider() {
  const t = await getTranslations("Site.askHelp.example");
  const profile = await getTranslations("Site.askHelp.profile");
  return (
    <div className="panel-small on-sand px-[clamp(16px,2.4vw,32px)] py-8">
      <h3>{t("title")}</h3>
      <p>{t("text")}</p>
      <div className="person">
        <span className="tag">{t("tag")}</span>
        <div className="person-top">
          <Photo name="example_provider" alt={profile("photoAlt")} />
          <div className="flow gap-1">
            <h4 className="text-[24px] leading-tight font-semibold text-primary">
              {profile("name")}
            </h4>
            <p>{profile("rating")}</p>
            <p>{profile("checked")}</p>
          </div>
        </div>
        <p>{profile("quote")}</p>
        <p>{profile("video")}</p>
        <p className="person-fact">
          <span>{t("distance")}</span>
          <strong>{t("distanceValue")}</strong>
        </p>
        <p className="person-fact">
          <span>{t("price")}</span>
          <strong>{formatEuro(EXAMPLE_PRICE_CENTS)}</strong>
        </p>
      </div>
    </div>
  );
}

/** "Wie komt er bij u?": what a requester sees before choosing, with an example. */
async function WhoComes() {
  const t = await getTranslations("Site.askHelp.whoComes");
  return (
    <section aria-labelledby="who-title" className="section">
      <div className="wrap stack pair">
        <div className="flow gap-[22px]">
          <SectionHead id="who-title" title={t.rich("title", emphasis)} intro={t("intro")} />
          <CheckList
            items={(["photo", "reviews", "video", "call"] as const).map((key) => ({
              key,
              text: (
                <>
                  <strong>{t(key)}</strong> {t(`${key}Rest`)}
                </>
              ),
            }))}
          />
          <TextLink href="/veiligheid">{t("more")}</TextLink>
        </div>
        <ExampleProvider />
      </div>
    </section>
  );
}

/** Three steps and the costs in short; the full story is on /zo-werkt-het and /kosten. */
async function StepsAndCosts() {
  const t = await getTranslations("Site.askHelp");
  const [band, fee] = await Promise.all([hourlyBand(), feePercentages()]);
  return (
    <section aria-labelledby="steps-title" className="wrap stack w-full">
      <SectionHead id="steps-title" title={t.rich("steps.title", emphasis)} />
      <Steps
        columns={3}
        steps={(["step1", "step2", "step3"] as const).map((step) => ({
          title: t(`steps.${step}`),
          text: t(`steps.${step}Text`),
        }))}
      />
      <TextLink href="/zo-werkt-het">{t("steps.all")}</TextLink>
      <div className="note flow gap-1.5">
        <h3>{t("costs.title")}</h3>
        <p>{t("costs.intro", { min: band.min, max: band.max, fee: fee.requester })}</p>
        <TextLink href="/kosten">{t("costs.more")}</TextLink>
      </div>
    </section>
  );
}

/** The dark panel for caregivers, with its own anchor (`#mantelzorger`) for the home page and flyers. */
async function Caregivers() {
  const t = await getTranslations("Site.askHelp.caregivers");
  const recognise = await getTranslations("Site.askHelp.recognise");
  return (
    <PanelSection id="mantelzorger" labelledBy="caregivers-title" tone="navy">
      <div className="stack pair">
        <div className="flow gap-[22px]">
          <h2 id="caregivers-title">{t.rich("title", emphasis)}</h2>
          <p>{t("intro")}</p>
          <h3>{recognise("title")}</h3>
          <CheckList
            items={(["far", "work", "alone", "air"] as const).map((key) => ({
              key,
              text: `${recognise(key)}. ${recognise(`${key}Text`)}`,
            }))}
          />
          <div className="button-row">
            <ButtonLink href={REGISTER_HREF}>{t("action")}</ButtonLink>
          </div>
        </div>
        <Photo
          name="caregiver"
          alt={t("photoAlt")}
          className="photo-rounded h-[clamp(300px,42vw,560px)] object-[45%_30%]"
        />
      </div>
    </PanelSection>
  );
}

/** What a caregiver's account can do, beside an example of the card for at the door. */
async function CaregiverAccount() {
  const t = await getTranslations("Site.askHelp.caregivers");
  const digits = EXAMPLE_START_CODE.split("");
  return (
    <div className="section">
      <div className="wrap stack pair">
        <TextGrid
          items={(["account", "overview", "card", "consent"] as const).map((key) => ({
            title: t(key),
            text: t(`${key}Text`),
          }))}
        />
        <figure className="panel-small on-sand">
          <figcaption className="meta">{t("cardLabel")}</figcaption>
          <p className="text-[34px] leading-none font-semibold tracking-[-0.04em] text-primary">
            {t("cardBrand")}
          </p>
          <h3>{t("cardTitle")}</h3>
          <p>{t("cardCodeLabel")}</p>
          <div
            className="code-digits"
            role="img"
            aria-label={`${t("cardCodeLabel")} ${digits.join(" ")}`}
          >
            {digits.map((digit, index) => (
              // Digits repeat; their position is their identity.
              <span key={index}>{digit}</span>
            ))}
          </div>
          <p>{t("cardContents")}</p>
        </figure>
      </div>
    </div>
  );
}

/** `/hulp-vragen` (W3, INT-01): what you can ask for, who comes and how it works for caregivers; public. */
export default async function AskHelpPage() {
  const t = await getTranslations("Site.askHelp");
  const shared = await getTranslations("Site.shared.cta");
  const call = callNorra("/contact");
  const questions = await siteQuestions(["computer", "whoComes", "forParent", "cancel"]);
  return (
    <main id="main-content" className="flex-1">
      <SiteHero
        title={t.rich("hero.title", emphasis)}
        intro={t("hero.intro")}
        actions={
          <>
            <ButtonLink href={REGISTER_HREF}>{shared("findHelp")}</ButtonLink>
            <ButtonLink href={call.href} variant="outline">
              {t("hero.orCall", { number: call.number })}
            </ButtonLink>
          </>
        }
        photo="companionship"
        photoAlt={t("hero.photoAlt")}
        photoClassName="object-[60%_40%]"
      />
      <ForWhom />
      <Kinds />
      <WhoComes />
      <StepsAndCosts />
      <div className="space" />
      <Caregivers />
      <CaregiverAccount />
      <QuestionsSection
        id="faq-title"
        title={shared.rich("questions", emphasis)}
        questions={questions}
        more={{ href: "/veelgestelde-vragen", label: shared("allQuestions") }}
        className="pt-0"
      />
      <ClosingPanel id="closing-title" title={t.rich("call.title", emphasis)} text={t("call.text")}>
        <ButtonLink href={REGISTER_HREF}>{shared("findHelp")}</ButtonLink>
        <ButtonLink href={call.href} variant="outline">
          {shared("orCall", { number: call.number })}
        </ButtonLink>
      </ClosingPanel>
    </main>
  );
}
