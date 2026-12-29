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
import { kindsOfHelp } from "@/modules/site";

import { callNorra, phoneInText } from "../../_chrome/call-norra";
import { websiteRobots } from "../../_chrome/website-index";
import { siteQuestions } from "../_site/questions";

/** Page title and description (`Site.safety`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.safety");
  return { title: t("metaTitle"), description: t("metaDescription"), robots: websiteRobots() };
}

/** "Wat Norra controleert": the checks of helpers, of people who ask for help and of the requests. */
async function Checks() {
  const t = await getTranslations("Site.safety.checks");
  const kinds = await kindsOfHelp();
  // BUSINESS RULE: the ages follow services.min_provider_age (16, or 18 for administrative help).
  const ages = kinds.map((kind) => kind.minProviderAge);
  const values = { minAge: Math.min(...ages), adminAge: Math.max(...ages) };
  const groups = [
    {
      title: t("providers.title"),
      items: (["a", "b", "c", "d", "e"] as const).map((key) => ({
        key,
        text: t(`providers.${key}`, values),
      })),
    },
    {
      title: t("requesters.title"),
      items: (["a", "b", "c"] as const).map((key) => ({ key, text: t(`requesters.${key}`) })),
    },
    {
      title: t("requests.title"),
      items: (["a", "b", "c"] as const).map((key) => ({ key, text: t(`requests.${key}`) })),
    },
  ];
  return (
    <PanelSection labelledBy="checks-title">
      <SectionHead id="checks-title" title={t.rich("title", emphasis)} intro={t("intro")} />
      <div className="phases phases-checks">
        {groups.map((group) => (
          <div key={group.title} className="white-panel flow">
            <h3>{group.title}</h3>
            <CheckList items={group.items} />
          </div>
        ))}
      </div>
    </PanelSection>
  );
}

/** "Zo blijft elke afspraak veilig": five moments, with a photo beside them. */
async function Moments() {
  const t = await getTranslations("Site.safety.moments");
  return (
    <section aria-labelledby="moments-title" className="section">
      <div className="wrap stack pair">
        <div className="flow gap-9">
          <SectionHead id="moments-title" title={t.rich("title", emphasis)} intro={t("intro")} />
          <Steps
            steps={(["address", "chat", "call", "code", "finish"] as const).map((key) => ({
              title: t(key),
              text: t(`${key}Text`),
            }))}
          />
        </div>
        <Photo
          name="companionship"
          alt={t("photoAlt")}
          className="photo-rounded h-[clamp(280px,48vw,680px)] object-[58%_40%]"
        />
      </div>
    </section>
  );
}

/** `/veiligheid` (W5, INT-01): checks, safety moments, money, data and what to do when something goes wrong; public. */
export default async function SafetyPage() {
  const t = await getTranslations("Site.safety");
  const shared = await getTranslations("Site.shared.cta");
  const call = callNorra("/contact");
  const questions = await siteQuestions(["breaksAgreements", "goesWrong", "noShow", "insured"]);
  return (
    <main id="main-content" className="flex-1">
      <SiteHero
        title={t.rich("hero.title", emphasis)}
        intro={t("hero.intro")}
        photo="doorstep"
        photoAlt={t("hero.photoAlt")}
        // On a tablet the photo is narrow: keep the older woman in the doorway in view.
        photoClassName="object-[55%_40%] tablet:object-[20%_40%] laptop:object-[55%_40%]"
      />
      <div className="space-small" />
      <Checks />
      <Moments />
      <PanelSection labelledBy="money-title">
        <SectionHead
          id="money-title"
          title={t.rich("money.title", emphasis)}
          intro={t("money.intro")}
        />
        <Steps
          columns={2}
          steps={(["pay", "held", "done", "paidOut"] as const).map((key) => ({
            title: t(`money.${key}`),
            text: t(`money.${key}Text`),
          }))}
        />
        <TextLink href="/kosten">{t("money.more")}</TextLink>
      </PanelSection>
      <Section labelledBy="data-title">
        <SectionHead id="data-title" title={t.rich("data.title", emphasis)} />
        <TextGrid
          columns={3}
          items={(["minimal", "noCopy", "encrypted"] as const).map((key) => ({
            title: t(`data.${key}`),
            text: t(`data.${key}Text`),
          }))}
        />
        <TextLink href="/privacy">{t("data.privacy")}</TextLink>
      </Section>
      {/* 112 is shown in the app (urgent report), not on the website. */}
      <PanelSection labelledBy="trouble-title" tone="navy">
        <SectionHead id="trouble-title" title={t.rich("trouble.title", emphasis)} />
        <TextGrid
          columns={3}
          items={[
            { title: t("trouble.call"), text: t("trouble.callText", { number: phoneInText() }) },
            { title: t("trouble.report"), text: t("trouble.reportText") },
            { title: t("trouble.held"), text: t("trouble.heldText") },
          ]}
        />
        <ButtonLink href="/contact#klachten" className="justify-self-start">
          {t("trouble.complaints")}
        </ButtonLink>
      </PanelSection>
      <QuestionsSection
        id="faq-title"
        title={shared.rich("questions", emphasis)}
        questions={questions}
        more={{ href: "/veelgestelde-vragen", label: shared("allQuestions") }}
      />
      <ClosingPanel
        id="closing-title"
        title={t.rich("closing.title", emphasis)}
        text={t("closing.text")}
      >
        <ButtonLink href="/registreren/hulp-zoeken?via=website_help">
          {shared("findHelp")}
        </ButtonLink>
        <ButtonLink href={call.href} variant="outline">
          {shared("orCall", { number: call.number })}
        </ButtonLink>
      </ClosingPanel>
    </main>
  );
}
