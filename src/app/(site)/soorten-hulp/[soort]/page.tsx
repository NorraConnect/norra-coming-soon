import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import {
  CalendarIcon,
  ChatIcon,
  CheckIcon,
  ClockIcon,
  EuroIcon,
  GridIcon,
  HomeIcon,
  InfoIcon,
  LockIcon,
  MailIcon,
  PersonIcon,
  PhoneIcon,
  PinIcon,
  SearchIcon,
  ShieldIcon,
  StarIcon,
} from "@/components/icons";
import {
  Band,
  BandHeading,
  BoundaryList,
  Breadcrumb,
  ButtonLink,
  CardGrid,
  ClosingCta,
  CtaStrip,
  Eyebrow,
  IconCard,
  NumberedCard,
  QuestionsBlock,
  SiteHero,
  type Question,
} from "@/components/site/blocks";
import type { PhotoName } from "@/components/site/photo";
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
import { siteQuestions, type FaqKey } from "../../_site/questions";
import { websiteRobots } from "../../../_chrome/website-index";

interface PageProps {
  params: Promise<{ soort: string }>;
}

/** The kinds that have a photo, examples and ideas (all but "Andere hulpvraag?"). */
type ListedKind = Exclude<KindCode, "other">;

const PHOTO_OF: Readonly<Record<ListedKind, PhotoName>> = {
  home_help: "home_help",
  companionship: "companionship",
  outside_support: "outside_support",
  digital_help: "digital_help",
  admin_help: "admin_help",
};

/** One icon per idea card ("Waar kunt u aan denken?"), in the order of the texts a–f. */
const IDEA_ICONS: Readonly<Record<ListedKind, readonly ReactNode[]>> = {
  home_help: [
    <HomeIcon key="a" />,
    <StarIcon key="b" />,
    <GridIcon key="c" />,
    <CheckIcon key="d" />,
    <HomeIcon key="e" />,
    <ClockIcon key="f" />,
  ],
  companionship: [
    <ChatIcon key="a" />,
    <PinIcon key="b" />,
    <GridIcon key="c" />,
    <PersonIcon key="d" />,
    <StarIcon key="e" />,
    <CalendarIcon key="f" />,
  ],
  outside_support: [
    <PersonIcon key="a" />,
    <PinIcon key="b" />,
    <HomeIcon key="c" />,
    <InfoIcon key="d" />,
    <CheckIcon key="e" />,
    <StarIcon key="f" />,
  ],
  digital_help: [
    <PhoneIcon key="a" />,
    <SearchIcon key="b" />,
    <MailIcon key="c" />,
    <CheckIcon key="d" />,
    <GridIcon key="e" />,
    <ChatIcon key="f" />,
  ],
  admin_help: [
    <MailIcon key="a" />,
    <InfoIcon key="b" />,
    <CheckIcon key="c" />,
    <GridIcon key="d" />,
    <ShieldIcon key="e" />,
    <LockIcon key="f" />,
  ],
};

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
function askHref(): string {
  return "/registreren/hulp-zoeken?via=website_category";
}

/** "Waar kunt u aan denken?": six idea cards in the service colour. */
async function Ideas({ code }: { code: ListedKind }) {
  const t = await getTranslations("Site.kinds.detail");
  const icons = IDEA_ICONS[code];
  return (
    <Band tone="ice" labelledBy="ideas-title">
      <BandHeading id="ideas-title" title={t("ideasTitle")} intro={t("ideasIntro")} />
      <CardGrid>
        {LETTERS.map((letter, index) => (
          <IconCard
            key={letter}
            dienst={code}
            icon={icons[index]}
            title={t(`${code}.ideas.${letter}.title`)}
            text={t(`${code}.ideas.${letter}.text`)}
          />
        ))}
      </CardGrid>
    </Band>
  );
}

/** "Zo zien hulpvragen eruit": three fictional example requests and the usual price. */
async function Examples({ code }: { code: ListedKind }) {
  const t = await getTranslations("Site.kinds.detail");
  const band = await hourlyBand();
  return (
    <Band tone="page" labelledBy="examples-title">
      <BandHeading id="examples-title" title={t("examplesTitle")} intro={t("examplesIntro")} />
      <ul className="grid grid-cols-1 gap-4 tablet:grid-cols-2 lg:grid-cols-3">
        {EXAMPLES.map((example) => (
          <li
            key={example}
            data-dienst={code}
            className="flex flex-col gap-3 border-t-8 border-dienst-accent bg-card p-5 rounded-card"
          >
            <p>{t(`${code}.examples.${example}.quote`)}</p>
            <dl className="flex flex-col gap-1 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <dt>
                  <PinIcon size={18} />
                  <span className="sr-only">{t("examplePlace")}</span>
                </dt>
                <dd>{t(`${code}.examples.${example}.place`)}</dd>
              </div>
              <div className="flex items-center gap-2">
                <dt>
                  <CalendarIcon size={18} />
                  <span className="sr-only">{t("exampleWhen")}</span>
                </dt>
                <dd>{t(`${code}.examples.${example}.when`)}</dd>
              </div>
            </dl>
            <p className="mt-auto flex items-center justify-between gap-3">
              <span className="text-figure text-[1.333rem]">
                <span className="sr-only">{t("examplePrice")} </span>
                {t(`${code}.examples.${example}.price`)}
              </span>
            </p>
          </li>
        ))}
      </ul>
      <PriceLine code={code} min={band.min} max={band.max} />
    </Band>
  );
}

/** "Voor … is € 16 tot € 22 per uur gebruikelijk", from `pricing_bands`. */
async function PriceLine({ code, min, max }: { code: KindCode; min: number; max: number }) {
  const t = await getTranslations("Site.kinds.detail");
  const fee = await feePercentages();
  return (
    <p className="flex gap-3 bg-band px-5 py-4 rounded-card">
      <EuroIcon className="mt-1 shrink-0" />
      <span>
        {t(`${code}.priceLine`, { min, max, fee: fee.requester })}{" "}
        <Link href="/kosten" prefetch={false} className="font-semibold underline">
          {t("costsLink")}
        </Link>
      </span>
    </p>
  );
}

/** "Andere hulpvraag?": instead of examples, how Norra checks the request first. */
async function ReviewFirst() {
  const t = await getTranslations("Site.kinds.detail.review");
  const band = await hourlyBand();
  return (
    <Band tone="ice" labelledBy="review-title">
      <BandHeading id="review-title" title={t("title")} intro={t("intro")} />
      <ol className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {(["step1", "step2", "step3"] as const).map((step, index) => (
          <NumberedCard key={step} number={index + 1} title={t(step)} text={t(`${step}Text`)} />
        ))}
      </ol>
      <div className="flex flex-col gap-2 border-l-4 border-foreground bg-card p-6 rounded-card">
        <h3 className="font-semibold">{t("allowedTitle")}</h3>
        <p className="flex gap-3">
          <CheckIcon size={18} className="mt-1 shrink-0" />
          {t("allowed")}
        </p>
      </div>
      <PriceLine code="other" min={band.min} max={band.max} />
    </Band>
  );
}

/** `/soorten-hulp/[soort]` (W8, INT-01): one kind of help with examples and its limits; public. */
export default async function KindOfHelpPage({ params }: PageProps) {
  const code = await kindFor(params);
  const t = await getTranslations("Site.kinds.detail");
  const shared = await getTranslations("Site.shared");
  const kinds = await kindsOfHelp();
  const kind = kinds.find((candidate) => candidate.code === code);
  if (!kind) notFound();

  const pageQuestions: Question[] =
    code === "companionship"
      ? Object.values(allMessages.Site.kinds.detail.companionship.questions).map((item) => ({
          question: item.q,
          answer: item.a,
        }))
      : [];
  const [call, href, central] = await Promise.all([
    callNorra("/contact"),
    askHref(),
    siteQuestions(CENTRAL_QUESTIONS[code]),
  ]);
  const questions = [...pageQuestions, ...central];

  const name = shared(`kinds.${code}.name`);
  const listed = code === "other" ? null : code;
  const ctaLabel = t(`${code}.cta`);

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <SiteHero
        breadcrumb={
          <Breadcrumb
            label={shared("breadcrumb")}
            items={[{ href: "/soorten-hulp", label: t("root") }, { label: name }]}
          />
        }
        eyebrow={<Eyebrow dienst={code}>{t("eyebrow")}</Eyebrow>}
        title={name}
        intro={t(`${code}.intro`)}
        actions={<ButtonLink href={href}>{ctaLabel}</ButtonLink>}
        photo={listed ? PHOTO_OF[listed] : "other_help"}
        photoAlt={t(`${code}.photoAlt`)}
        dienst={code}
      />

      {listed ? <Ideas code={listed} /> : null}

      <Band tone="page" labelledBy="who-title">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 id="who-title" className="text-h2">
              {t("whoTitle")}
            </h2>
            <p>
              {kind.requiresSupportReview
                ? t("whoTextReview", { age: kind.minProviderAge })
                : t("whoText", { age: kind.minProviderAge })}
            </p>
            <p>
              <Link
                href="/helpen#screening"
                prefetch={false}
                className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4"
              >
                {t("whoLink")}
              </Link>
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <BoundaryList
              dienst={code}
              title={t(`${code}.boundaryTitle`)}
              items={BOUNDARY.map((item) => t(`${code}.boundary.${item}`))}
              note={kind.boundaryTextNl}
            />
          </div>
        </div>
      </Band>

      {listed ? <Examples code={listed} /> : <ReviewFirst />}

      <Band tone="ice" labelledBy="tips-title">
        <BandHeading id="tips-title" title={t("tipsTitle")} />
        <ol className="grid grid-cols-1 gap-4 tablet:grid-cols-2 lg:grid-cols-3">
          {TIPS.map((tip, index) => (
            <NumberedCard
              key={tip}
              number={index + 1}
              title={t(`${code}.tips.${tip}.title`)}
              text={t(`${code}.tips.${tip}.text`)}
            />
          ))}
        </ol>
      </Band>

      <Band tone="page" className="pb-0 xl:pb-0">
        <CtaStrip
          dienst={code}
          title={t(`${code}.offerTitle`)}
          text={t("offerText", { age: kind.minProviderAge })}
          action={
            <ButtonLink href="/helpen" variant="secondary">
              {t("offerAction")}
            </ButtonLink>
          }
        />
      </Band>

      <Band tone="page">
        <QuestionsBlock
          id="questions-title"
          title={t("questionsTitle")}
          questions={questions}
          more={{ href: "/veelgestelde-vragen", label: shared("cta.allQuestions") }}
        />
      </Band>

      <Band tone="page" className="pt-0 xl:pt-0">
        <ClosingCta
          title={t(`${code}.closingTitle`)}
          text={t("closingText")}
          action={{ href, label: ctaLabel }}
          call={{ href: call.href, label: shared("cta.orCall", { number: call.number }) }}
        />
      </Band>
    </main>
  );
}
