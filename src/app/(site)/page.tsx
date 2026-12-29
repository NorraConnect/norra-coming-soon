import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { TrustIcon } from "@/components/icons";
import {
  ButtonLink,
  CallPanel,
  CheckList,
  PanelSection,
  QuestionsSection,
  Receipt,
  SectionHead,
  SiteHero,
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

import { callNorra } from "../_chrome/call-norra";
import { websiteRobots } from "../_chrome/website-index";
import { KindDrawingCards } from "./_site/kind-cards";

/** Page title and description (`Site.home`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.home");
  return {
    title: { absolute: `Norra – ${t("metaTitle")}` },
    description: t("metaDescription"),
    robots: websiteRobots(),
  };
}

/** The example price in "Wat kost het?": 1,5 uur gezelschap for € 25. */
const EXAMPLE_PRICE_CENTS = 2500;

/** The order of the six kinds of help on this page: what most people ask for first. */
const KIND_ORDER: readonly KindCode[] = [
  "companionship",
  "home_help",
  "outside_support",
  "digital_help",
  "admin_help",
  "other",
];

/** The three promises right below the top. */
async function Trust() {
  const t = await getTranslations("Site.home.trust");
  return (
    <section aria-label={t("label")} className="wrap w-full">
      <ul className="trust">
        {(
          [
            ["shield", "checked"],
            ["lock", "money"],
            ["phone", "person"],
          ] as const
        ).map(([shape, key]) => (
          <li key={key}>
            <TrustIcon shape={shape} />
            <span>
              <strong>{t(key)}</strong>
              <span>{t(`${key}Text`)}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** "Waar kunt u hulp bij krijgen?": six cards with a drawing, in everyday words. */
async function Kinds() {
  const t = await getTranslations("Site.home.kinds");
  return (
    <PanelSection labelledBy="kinds-title" className="pt-14">
      <div className="grid gap-9">
        <SectionHead id="kinds-title" title={t.rich("title", emphasis)} intro={t("intro")} />
        <KindDrawingCards
          kinds={KIND_ORDER.map((code) => ({
            code,
            title: t(`items.${code}.title`),
            text: t(`items.${code}.text`),
          }))}
        />
        <TextLink href="/soorten-hulp">{t("all")}</TextLink>
      </div>
    </PanelSection>
  );
}

/** "Soms is er net iets te weinig hulp": two photos and why people come to Norra. */
async function Why() {
  const t = await getTranslations("Site.home.why");
  return (
    <section aria-labelledby="why-title" className="section">
      <div className="wrap stack pair">
        <div className="photo-pair">
          <Photo name="companionship_game" alt={t("photoAlt")} />
          <Photo name="market" alt={t("photoAlt2")} />
        </div>
        <div className="flow gap-[22px]">
          <h2 id="why-title">{t.rich("title", emphasis)}</h2>
          <p>{t("intro")}</p>
          <CheckList
            items={(["family", "neighbours", "care"] as const).map((key) => ({
              key,
              text: t(key),
            }))}
          />
          <p>{t("close")}</p>
        </div>
      </div>
    </section>
  );
}

/** "Zo werkt het": the eight steps in three phases, numbered through. */
async function HowItWorks() {
  const t = await getTranslations("Site.home.how");
  const phases = [
    { key: "ask", start: 1, steps: [t("ask.step1"), t("ask.step2")] },
    { key: "choose", start: 3, steps: [t("choose.step3"), t("choose.step4"), t("choose.step5")] },
    { key: "visit", start: 6, steps: [t("visit.step6"), t("visit.step7"), t("visit.step8")] },
  ] as const;
  return (
    <section aria-labelledby="how-title" className="wrap stack w-full">
      <h2 id="how-title">{t.rich("title", emphasis)}</h2>
      <div className="phases">
        {phases.map((phase) => (
          <div key={phase.key} className="phase">
            <h3>{t(`${phase.key}.title`)}</h3>
            <ol start={phase.start}>
              {phase.steps.map((step, index) => (
                <li key={step}>
                  <span className="step-number" aria-hidden="true">
                    {phase.start + index}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <p>{t(`${phase.key}.note`)}</p>
          </div>
        ))}
      </div>
      <TextLink href="/zo-werkt-het">{t("more")}</TextLink>
    </section>
  );
}

/** Safety and costs side by side: both answer "can I trust this?". */
async function SafetyAndCosts() {
  const t = await getTranslations("Site.home");
  const [band, example, fee] = await Promise.all([
    hourlyBand(),
    costExample(EXAMPLE_PRICE_CENTS),
    feePercentages(),
  ]);
  return (
    <div className="section">
      <div className="wrap stack safety-costs">
        <section aria-labelledby="safety-title" className="flow gap-8">
          <SectionHead
            id="safety-title"
            title={t.rich("safety.title", emphasis)}
            intro={t("safety.intro")}
          />
          <ul className="safety-list">
            {(["checked", "meet", "code", "money"] as const).map((key) => (
              <li key={key}>
                <h3>{t(`safety.${key}`)}</h3>
                <p>{t(`safety.${key}Text`)}</p>
              </li>
            ))}
          </ul>
          <TextLink href="/veiligheid">{t("safety.more")}</TextLink>
        </section>
        <section aria-labelledby="costs-title" className="panel-small on-sand">
          <h2 id="costs-title">{t.rich("costs.title", emphasis)}</h2>
          <p>{t("costs.intro", { min: band.min, max: band.max })}</p>
          <h3 className="pt-2.5 text-[1em] tracking-normal text-foreground">
            {t("costs.exampleTitle")}
          </h3>
          <Receipt
            lines={[
              { label: t("costs.price"), amount: example.price },
              { label: t("costs.fee", { fee: fee.requester }), amount: example.requesterFee },
            ]}
            total={{ label: t("costs.total"), amount: example.requesterTotal }}
          />
          <TextLink href="/kosten">{t("costs.more")}</TextLink>
        </section>
      </div>
    </div>
  );
}

/** The dark panel for sons and daughters who arrange help for a parent. */
async function Family() {
  const t = await getTranslations("Site.home.family");
  return (
    <PanelSection labelledBy="family-title" tone="navy" narrow>
      <div className="stack pair">
        <div className="flow gap-[22px]">
          <h2 id="family-title">{t.rich("title", emphasis)}</h2>
          <p>{t("text")}</p>
          <ButtonLink href="/hulp-vragen#mantelzorger" className="self-start">
            {t("action")}
          </ButtonLink>
        </div>
        <Photo
          name="outside_support"
          alt={t("photoAlt")}
          className="photo-rounded photo-panel object-[48%_12%]"
        />
      </div>
    </PanelSection>
  );
}

/** "Zo kan het gaan": three fictitious examples beside one photo. */
async function Stories() {
  const t = await getTranslations("Site.home.stories");
  return (
    <section aria-labelledby="stories-title" className="section">
      <div className="wrap stack stories-layout">
        <Photo name="companionship" alt={t("photoAlt")} className="photo-rounded stories-photo" />
        <div className="flow gap-3.5">
          <h2 id="stories-title">{t.rich("title", emphasis)}</h2>
          <p className="pb-3">{t("intro")}</p>
          <ul className="stories">
            {(["s1", "s2", "s3"] as const).map((story) => (
              <li key={story}>
                <h3>{t(`items.${story}.title`)}</h3>
                <p className="meta">{t(`items.${story}.who`)}</p>
                <p>{t(`items.${story}.text`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** "Zelf iemand helpen?": the six steps for a helper. */
async function Offer() {
  const t = await getTranslations("Site.home.offer");
  const shared = await getTranslations("Site.shared.cta");
  const [band, fee, kinds] = await Promise.all([hourlyBand(), feePercentages(), kindsOfHelp()]);
  // BUSINESS RULE: the youngest provider age follows the categories (16 for most kinds).
  const age = Math.min(...kinds.map((kind) => kind.minProviderAge));
  return (
    <PanelSection labelledBy="offer-title" narrow>
      <div className="stack pair">
        <div className="flow gap-[22px]">
          <h2 id="offer-title">{t.rich("title", emphasis)}</h2>
          <p>{t("text", { age, min: band.min, max: band.max, fee: fee.provider })}</p>
          <ol className="six">
            {(["step1", "step2", "step3", "step4", "step5", "step6"] as const).map(
              (step, index) => (
                <li key={step}>
                  <span className="step-number" aria-hidden="true">
                    {index + 1}
                  </span>
                  {t(step)}
                </li>
              ),
            )}
          </ol>
          <ButtonLink href="/helpen" className="self-start">
            {shared("offerHelp")}
          </ButtonLink>
        </div>
        <div className="flow">
          <Photo
            name="garden"
            alt={t("photoAlt")}
            className="photo-rounded photo-panel object-[55%_50%]"
          />
          <p className="text-[18px]">{t("note")}</p>
        </div>
      </div>
    </PanelSection>
  );
}

/** "Over Norra" in two short texts. */
async function About() {
  const t = await getTranslations("Site.home.about");
  return (
    <section aria-labelledby="about-title" className="section">
      <div className="wrap stack about-columns">
        <div className="flow">
          <h2 id="about-title">{t.rich("title", emphasis)}</h2>
          <TextLink href="/over-norra">{t("more")}</TextLink>
        </div>
        {(["what", "belief"] as const).map((key) => (
          <div key={key} className="flow gap-2.5">
            <h3>{t(key)}</h3>
            <p>{t(`${key}Text`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** `/` (W1): the website home page. */
export default async function HomePage() {
  const t = await getTranslations("Site.home");
  const shared = await getTranslations("Site.shared");
  return (
    <main id="main-content" className="flex-1">
      <SiteHero
        large
        title={t.rich("hero.title", emphasis)}
        intro={t("hero.intro")}
        actions={
          <>
            <ButtonLink href="/hulp-vragen">{t("hero.forMe")}</ButtonLink>
            <ButtonLink href="/hulp-vragen#mantelzorger" variant="outline">
              {t("hero.forOther")}
            </ButtonLink>
          </>
        }
        photo="digital_help"
        photoAlt={t("hero.photoAlt")}
      />
      <Trust />
      <Kinds />
      <Why />
      <HowItWorks />
      <SafetyAndCosts />
      <Family />
      <Stories />
      <CallPanel
        labelledBy="call-title"
        photoAlt={t("call.photoAlt")}
        call={callNorra("/contact")}
        heading={<h2 id="call-title">{t.rich("call.title", emphasis)}</h2>}
        after={t("call.hours")}
      >
        <p>{t("call.text")}</p>
      </CallPanel>
      <QuestionsSection
        id="faq-title"
        title={shared.rich("cta.questions", emphasis)}
        questions={(["isCare", "whoComes", "noShow", "forParent", "payUpfront"] as const).map(
          (key) => ({ question: t(`faq.items.${key}.q`), answer: t(`faq.items.${key}.a`) }),
        )}
        more={{ href: "/veelgestelde-vragen", label: t("faq.more") }}
      />
      <Offer />
      <About />
    </main>
  );
}
