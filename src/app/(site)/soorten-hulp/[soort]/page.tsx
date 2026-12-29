import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import {
  Breadcrumb,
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
  type Question,
} from "@/components/site/blocks";
import { allMessages } from "@/i18n/messages";
import {
  KIND_SLUGS,
  feePercentages,
  hourlyBand,
  kindCodeFor,
  kindsOfHelp,
  type KindCode,
} from "@/modules/site";

import { callNorra } from "../../../_chrome/call-norra";
import { websiteRobots } from "../../../_chrome/website-index";
import { KIND_PHOTO } from "../../_site/kind-photos";
import { siteQuestions, type FaqKey } from "../../_site/questions";

interface PageProps {
  params: Promise<{ soort: string }>;
}

/** The kinds that have examples and ideas (all but "Andere hulpvraag?"). */
type ListedKind = Exclude<KindCode, "other">;

/**
 * Questions per kind from the central list (W10). The design gives answers
 * only for the first Gezelschap question; questions without an answer are
 * left out rather than invented.
 */
const CENTRAL_QUESTIONS: Readonly<Record<KindCode, readonly FaqKey[]>> = {
  home_help: ["whoComes", "cash", "cost", "noShow"],
  companionship: ["whoComes", "noShow", "cost"],
  outside_support: ["whoComes", "goesWrong", "cost", "cancel"],
  digital_help: ["whoComes", "noShow", "cost", "cancel"],
  // Not "whoComes": its answer says 16 years, administrative help is 18+.
  admin_help: ["age", "cost", "noShow", "goesWrong"],
  other: ["isCare", "noResponse", "cost", "goesWrong"],
};

const LETTERS = ["a", "b", "c", "d", "e", "f"] as const;
const EXAMPLES = ["a", "b", "c"] as const;
const TIPS = ["a", "b", "c"] as const;
const BOUNDARY = ["a", "b", "c", "d"] as const;

/** One static page per kind of help; any other slug does not exist. */
export function generateStaticParams(): { soort: string }[] {
  return Object.keys(KIND_SLUGS).map((soort) => ({ soort }));
}

export const dynamicParams = false;

/** The kind for a slug, or a 404 for an unknown slug. */
async function kindFor(params: PageProps["params"]): Promise<KindCode> {
  const { soort } = await params;
  const code = kindCodeFor(soort);
  if (!code) notFound();
  return code;
}

/** Page title and description: the name and short text of the kind (`Site.shared.kinds`). */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const code = await kindFor(params);
  const shared = await getTranslations("Site.shared.kinds");
  return {
    title: shared(`${code}.name`),
    description: shared(`${code}.short`),
    robots: websiteRobots(),
  };
}

/** Where "Hulp vragen bij …" goes: registration (not live yet on this website). */
const ASK_HREF = "/registreren/hulp-zoeken?via=website_category";

/** "Waar kunt u aan denken?": six ideas. */
async function Ideas({ code }: { code: ListedKind }) {
  const t = await getTranslations("Site.kinds.detail");
  return (
    <Section labelledBy="ideas-title">
      <SectionHead
        id="ideas-title"
        title={t.rich("ideasTitle", emphasis)}
        intro={t("ideasIntro")}
      />
      <TextGrid
        columns={3}
        items={LETTERS.map((letter) => ({
          title: t(`${code}.ideas.${letter}.title`),
          text: t(`${code}.ideas.${letter}.text`),
        }))}
      />
    </Section>
  );
}

/** "Voor … is € 16 tot € 22 per uur gebruikelijk", from `pricing_bands`. */
async function PriceLine({ code }: { code: KindCode }) {
  const t = await getTranslations("Site.kinds.detail");
  const [band, fee] = await Promise.all([hourlyBand(), feePercentages()]);
  return (
    <p className="narrow">
      {t(`${code}.priceLine`, { min: band.min, max: band.max, fee: fee.requester })}{" "}
      <Link href="/kosten" prefetch={false}>
        {t("costsLink")}
      </Link>
    </p>
  );
}

/** "Zo zien hulpvragen eruit": three fictional example requests and the usual price. */
async function Examples({ code }: { code: ListedKind }) {
  const t = await getTranslations("Site.kinds.detail");
  return (
    <Section labelledBy="examples-title">
      <SectionHead
        id="examples-title"
        title={t.rich("examplesTitle", emphasis)}
        intro={t("examplesIntro")}
      />
      <div className="request-cards">
        {EXAMPLES.map((example) => (
          <figure key={example} className="request-card on-sand">
            <blockquote>{t(`${code}.examples.${example}.quote`)}</blockquote>
            <figcaption className="request-facts">
              <span>{t(`${code}.examples.${example}.place`)}</span>
              <span>{t(`${code}.examples.${example}.when`)}</span>
              <span className="request-price">
                {t("examplePrice")} {t(`${code}.examples.${example}.price`)}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <PriceLine code={code} />
    </Section>
  );
}

/** "Andere hulpvraag?": instead of examples, how Norra checks the request first. */
async function ReviewFirst() {
  const t = await getTranslations("Site.kinds.detail.review");
  return (
    <Section labelledBy="review-title">
      <SectionHead id="review-title" title={t.rich("title", emphasis)} intro={t("intro")} />
      <Steps
        columns={3}
        steps={(["step1", "step2", "step3"] as const).map((step) => ({
          title: t(step),
          text: t(`${step}Text`),
        }))}
      />
      <div className="note flow gap-1.5">
        <h3>{t("allowedTitle")}</h3>
        <p>{t("allowed")}</p>
      </div>
      <PriceLine code="other" />
    </Section>
  );
}

/** "Wie komt er?", and next to it what does not belong to this kind of help. */
async function WhoComes({ code }: { code: KindCode }) {
  const t = await getTranslations("Site.kinds.detail");
  const kind = (await kindsOfHelp()).find((candidate) => candidate.code === code);
  if (!kind) notFound();
  return (
    <PanelSection labelledBy="who-title">
      <div className="stack pair items-start">
        <div className="flow gap-[22px]">
          <h2 id="who-title">{t.rich("whoTitle", emphasis)}</h2>
          <p>
            {kind.requiresSupportReview
              ? t("whoTextReview", { age: kind.minProviderAge })
              : t("whoText", { age: kind.minProviderAge })}
          </p>
          <TextLink href="/helpen#screening">{t("whoLink")}</TextLink>
        </div>
        <div className="white-panel flow">
          <h3>{t(`${code}.boundaryTitle`)}</h3>
          <CheckList
            mark="cross"
            items={BOUNDARY.map((item) => ({ key: item, text: t(`${code}.boundary.${item}`) }))}
          />
        </div>
      </div>
      <p className="narrow whitespace-pre-line">{kind.boundaryTextNl}</p>
    </PanelSection>
  );
}

/** Three tips for describing the request. */
async function Tips({ code }: { code: KindCode }) {
  const t = await getTranslations("Site.kinds.detail");
  return (
    <PanelSection labelledBy="tips-title">
      <SectionHead id="tips-title" title={t.rich("tipsTitle", emphasis)} />
      <Steps
        columns={3}
        steps={TIPS.map((tip) => ({
          title: t(`${code}.tips.${tip}.title`),
          text: t(`${code}.tips.${tip}.text`),
        }))}
      />
    </PanelSection>
  );
}

/** Extra questions that only the Gezelschap page has, before the central ones. */
function ownQuestions(code: KindCode): Question[] {
  if (code !== "companionship") return [];
  return Object.values(allMessages.Site.kinds.detail.companionship.questions).map((item) => ({
    question: item.q,
    answer: item.a,
  }));
}

/** `/soorten-hulp/[soort]` (W8, INT-01): one kind of help with examples and its limits; public. */
export default async function KindOfHelpPage({ params }: PageProps) {
  const code = await kindFor(params);
  const t = await getTranslations("Site.kinds.detail");
  const shared = await getTranslations("Site.shared");
  const kind = (await kindsOfHelp()).find((candidate) => candidate.code === code);
  if (!kind) notFound();
  const call = callNorra("/contact");
  const questions = [...ownQuestions(code), ...(await siteQuestions(CENTRAL_QUESTIONS[code]))];
  const photo = KIND_PHOTO[code];
  const ctaLabel = t(`${code}.cta`);

  return (
    <main id="main-content" className="flex-1">
      <Breadcrumb
        label={shared("breadcrumb")}
        parent={{ href: "/soorten-hulp", label: t("root") }}
        current={shared(`kinds.${code}.name`)}
      />
      <SiteHero
        title={t.rich(`${code}.title`, emphasis)}
        intro={t(`${code}.intro`)}
        actions={<ButtonLink href={ASK_HREF}>{ctaLabel}</ButtonLink>}
        photo={photo.name}
        photoAlt={t(`${code}.photoAlt`)}
        photoClassName={photo.inHero}
      />
      {code === "other" ? <ReviewFirst /> : <Ideas code={code} />}
      <WhoComes code={code} />
      {code === "other" ? <div className="space" /> : <Examples code={code} />}
      <Tips code={code} />
      <QuestionsSection
        id="questions-title"
        title={shared.rich("cta.questions", emphasis)}
        questions={questions}
        more={{ href: "/veelgestelde-vragen", label: shared("cta.allQuestions") }}
      />
      <ClosingPanel
        id="closing-title"
        title={t.rich(`${code}.closingTitle`, emphasis)}
        text={t("closingText")}
      >
        <ButtonLink href={ASK_HREF}>{ctaLabel}</ButtonLink>
        <ButtonLink href={call.href} variant="outline">
          {shared("cta.orCall", { number: call.number })}
        </ButtonLink>
      </ClosingPanel>
      <section aria-labelledby="offer-title" className="wrap w-full pt-10 pb-16">
        <div className="flow gap-1.5">
          <h2 id="offer-title" className="h2-small">
            {t(`${code}.offerTitle`)}
          </h2>
          <p>{t("offerText", { age: kind.minProviderAge })}</p>
          <TextLink href="/helpen">{t("offerAction")}</TextLink>
        </div>
      </section>
    </main>
  );
}
