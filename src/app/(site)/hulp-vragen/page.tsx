import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import {
  ArrowRightIcon,
  CheckIcon,
  EuroIcon,
  GridIcon,
  InfoIcon,
  PersonIcon,
  PlayIcon,
  ShieldIcon,
  StarIcon,
} from "@/components/icons";
import {
  Band,
  BandHeading,
  ButtonLink,
  ClosingCta,
  Eyebrow,
  NumberedCard,
  PhotoFrame,
  QuestionsBlock,
  SiteHero,
} from "@/components/site/blocks";
import { Photo } from "@/components/site/photo";
import { FactsList } from "@/components/ui/facts-list";
import { ProfileCard } from "@/components/ui/profile-card";
import { formatEuro } from "@/lib/money";
import { feePercentages, hourlyBand } from "@/modules/site";

import { callNorra } from "../../_chrome/call-norra";
import { KindCards } from "../_site/kind-cards";
import { siteQuestions } from "../_site/questions";
import { websiteRobots } from "../../_chrome/website-index";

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

const LINK_CLASS = "inline-flex min-h-12 items-center font-semibold underline underline-offset-4";

/** "Voor wie zoekt u hulp?": yourself or someone else, each with its own link. */
async function ForWhom() {
  const t = await getTranslations("Site.askHelp.forWhom");
  const options = [
    {
      icon: <PersonIcon />,
      title: t("self"),
      text: t("selfText"),
      href: "/zo-werkt-het",
      link: t("selfLink"),
    },
    {
      icon: <GridIcon />,
      title: t("other"),
      text: t("otherText"),
      href: "#mantelzorger",
      link: t("otherLink"),
    },
  ];
  return (
    <Band tone="white" labelledBy="for-whom-title">
      <h2 id="for-whom-title" className="text-h2">
        {t("title")}
      </h2>
      <ul className="grid grid-cols-1 gap-4 tablet:grid-cols-2">
        {options.map((option) => (
          <li key={option.title} className="flex gap-4 border-2 border-foreground bg-card p-6 rounded-card">
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted"
            >
              {option.icon}
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="text-h3">{option.title}</h3>
              <p>{option.text}</p>
              <Link href={option.href} prefetch={false} className={`${LINK_CLASS} gap-2`}>
                {option.link}
                <ArrowRightIcon size={18} />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </Band>
  );
}

/**
 * "Zo ziet het eruit op Norra": one provider card as a requester sees it when
 * comparing. The provider is fictional. Live help requests appear once Norra
 * starts.
 */
async function LookInside() {
  const t = await getTranslations("Site.askHelp.example");
  const profile = await getTranslations("Site.askHelp.profile");
  return (
    <Band tone="ice" labelledBy="example-title">
      <BandHeading id="example-title" title={t("title")} intro={t("intro")} />
      <div className="flex flex-col gap-4">
        <h3 className="text-h3">{t("provider")}</h3>
        <p className="max-w-text">{t("providerText")}</p>
        <ProfileCard
          headingId="example-provider"
          name={profile("name")}
          ageLabel={t("age")}
          photo={<Photo name="example_provider" alt={profile("photoAlt")} sizes="128px" />}
          reviews={
            <p className="flex items-center gap-1.5">
              <StarIcon size={18} />
              {profile("rating")}
            </p>
          }
          aside={
            <FactsList
              facts={[
                { term: t("distance"), value: t("distanceValue"), icon: "distance" },
                {
                  term: t("price"),
                  value: formatEuro(EXAMPLE_PRICE_CENTS),
                  icon: "price",
                  emphasis: true,
                },
              ]}
            />
          }
        >
          <p className="inline-flex items-center gap-1.5 self-start rounded-tag border border-foreground px-2 text-sm">
            <ShieldIcon size={16} />
            {profile("checked")}
          </p>
          <p>{profile("quote")}</p>
          <p className="on-dark flex min-h-12 items-center gap-2 self-start bg-secondary px-4 font-semibold text-secondary-foreground rounded-card">
            <PlayIcon size={18} />
            {profile("video")}
          </p>
        </ProfileCard>
      </div>
    </Band>
  );
}

/** "Wie komt er bij u?": what a requester sees before choosing. */
async function WhoComes() {
  const t = await getTranslations("Site.askHelp");
  const points = (["photo", "reviews", "video", "call"] as const).map((key) => ({
    key,
    strong: t(`whoComes.${key}`),
    rest: t(`whoComes.${key}Rest`),
  }));
  return (
    <Band tone="white" labelledBy="who-title">
      <div className="flex max-w-text flex-col gap-5">
        <BandHeading id="who-title" title={t("whoComes.title")} intro={t("whoComes.intro")} />
        <ul className="flex flex-col border-t border-border">
          {points.map((point) => (
            <li key={point.key} className="flex gap-3 border-b border-border py-3">
              <CheckIcon size={20} className="mt-1" />
              <span>
                <strong className="font-semibold">{point.strong}</strong> {point.rest}
              </span>
            </li>
          ))}
        </ul>
        <p>
          <Link href="/veiligheid" prefetch={false} className={LINK_CLASS}>
            {t("whoComes.more")}
          </Link>
        </p>
      </div>
    </Band>
  );
}

/** The night-blue caregiver block with its own anchor (`#mantelzorger`) for the home page and flyers. */
async function Caregivers() {
  const t = await getTranslations("Site.askHelp.caregivers");
  const recognise = await getTranslations("Site.askHelp.recognise");
  const points = (["account", "overview", "card", "consent"] as const).map((key) => ({
    key,
    title: t(key),
    text: t(`${key}Text`),
  }));
  return (
    <div id="mantelzorger" className="scroll-mt-4">
      <Band tone="navy" labelledBy="caregivers-title">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="flex max-w-text flex-col gap-3">
            <span className="text-caption text-yellow">{t("eyebrow")}</span>
            <h2 id="caregivers-title" className="text-h2">
              {t("title")}
            </h2>
            <p className="text-intro">{t("intro")}</p>
          </div>
          <PhotoFrame
            photo="caregiver"
            alt={t("photoAlt")}
            sizes="(min-width: 1024px) 440px, 100vw"
          />
        </div>
        {/* "Herkent u dit?" belongs to the caregivers, so it is part of their band (website review 15 November). */}
        <div className="flex flex-col gap-3">
          <h3 className="text-h3">{recognise("title")}</h3>
          <ul className="grid grid-cols-1 gap-3 tablet:grid-cols-2">
            {(["far", "work", "alone", "air"] as const).map((key) => (
              <li key={key} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-full bg-primary" />
                <span>
                  <span className="font-semibold">{recognise(key)}.</span> {recognise(`${key}Text`)}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <ul className="grid grid-cols-1 gap-4 tablet:grid-cols-2">
            {points.map((point) => (
              <li key={point.key} className="flex flex-col gap-2 rounded-card bg-white/10 p-6">
                <h3 className="text-h3">{point.title}</h3>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>
          <figure className="flex flex-col gap-3 border-4 border-sky bg-card p-5 text-foreground rounded-card">
            <span
              aria-hidden="true"
              className="font-display text-[1.333rem] leading-none font-bold tracking-[-0.04em]"
            >
              {t("cardBrand")}
            </span>
            <p className="font-semibold">{t("cardTitle")}</p>
            <p className="flex gap-1.5">
              <span className="sr-only">
                {`${t("cardCodeLabel")}: ${EXAMPLE_START_CODE.split("").join(" ")}`}
              </span>
              {EXAMPLE_START_CODE.split("").map((digit, index) => (
                <span
                  // Digits repeat; their position is their identity.
                  key={index}
                  aria-hidden="true"
                  className="flex size-11 items-center justify-center border-2 border-foreground text-figure text-[1.333rem]"
                >
                  {digit}
                </span>
              ))}
            </p>
            <p className="text-sm text-muted-foreground">{t("cardContents")}</p>
            <figcaption className="text-sm">
              <span className="sr-only">{t("cardLabel")}: </span>
              {t("cardExample")}
            </figcaption>
          </figure>
        </div>
        <p>
          <ButtonLink href={REGISTER_HREF} className="text-primary-foreground!">
            {t("action")}
          </ButtonLink>
        </p>
      </Band>
    </div>
  );
}

/** `/hulp-vragen` (W3, INT-01): what you can ask for, who comes and how it works for caregivers; public. */
export default async function AskHelpPage() {
  const t = await getTranslations("Site.askHelp");
  const shared = await getTranslations("Site.shared");
  const [call, band, fee, questions] = await Promise.all([
    callNorra("/contact"),
    hourlyBand(),
    feePercentages(),
    siteQuestions(["computer", "whoComes", "forParent", "cancel"]),
  ]);

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <SiteHero
        eyebrow={<Eyebrow>{t("hero.eyebrow")}</Eyebrow>}
        title={t("hero.title")}
        intro={t("hero.intro")}
        actions={
          <>
            <ButtonLink href={REGISTER_HREF} size="large">
              {shared("cta.findHelp")}
            </ButtonLink>
          </>
        }
        note={
          // Asking digitally comes first; calling is the way out for whoever gets stuck.
          <a href={call.href} className="text-sm underline underline-offset-4">
            {t("hero.orCall", { number: call.number })}
          </a>
        }
        photo="companionship"
        photoAlt={t("hero.photoAlt")}
      />

      <LookInside />

      <ForWhom />

      <Band tone="ice" labelledBy="kinds-title">
        <BandHeading id="kinds-title" title={t("kinds.title")} intro={t("kinds.intro")} />
        <KindCards />
        <p className="flex gap-3 border-2 border-dashed border-input bg-card px-5 py-4 rounded-card">
          <InfoIcon size={20} className="mt-1" />
          <span>
            <strong className="font-semibold">{t("kinds.notLabel")}</strong> {t("kinds.notText")}
          </span>
        </p>
      </Band>

      <WhoComes />

      {/* Steps and costs in one band: the full story is on /zo-werkt-het and /kosten. */}
      <Band tone="ice" labelledBy="steps-title">
        <h2 id="steps-title" className="text-h2">
          {t("steps.title")}
        </h2>
        <ol className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {(["step1", "step2", "step3"] as const).map((step, index) => (
            <NumberedCard
              key={step}
              number={index + 1}
              title={t(`steps.${step}`)}
              text={t(`steps.${step}Text`)}
            />
          ))}
        </ol>
        <p>
          <Link href="/zo-werkt-het" prefetch={false} className={LINK_CLASS}>
            {t("steps.all")}
          </Link>
        </p>
        <div className="flex gap-4 border-l-4 border-primary bg-card p-6 rounded-card">
          <EuroIcon className="mt-1 shrink-0" />
          <div className="flex flex-col gap-2">
            <h3 className="text-h3">{t("costs.title")}</h3>
            <p>{t("costs.intro", { min: band.min, max: band.max, fee: fee.requester })}</p>
            <p>
              <Link href="/kosten" prefetch={false} className={LINK_CLASS}>
                {t("costs.more")}
              </Link>
            </p>
          </div>
        </div>
      </Band>

      <Caregivers />

      <Band tone="white">
        <QuestionsBlock
          id="faq-title"
          title={t("faq.title")}
          questions={questions}
          more={{ href: "/veelgestelde-vragen", label: shared("cta.allQuestions") }}
        />
      </Band>

      <Band tone="ice">
        <ClosingCta
          title={t("call.title")}
          text={t("call.text")}
          action={{ href: REGISTER_HREF, label: shared("cta.findHelp") }}
          call={{ href: call.href, label: shared("cta.orCall", { number: call.number }) }}
        />
      </Band>
    </main>
  );
}
