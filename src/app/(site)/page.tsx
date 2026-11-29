import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { CheckIcon, LockIcon, PhoneIcon, ShieldIcon } from "@/components/icons";
import {
  Band,
  BandEdge,
  BandHeading,
  ButtonLink,
  ClosingCta,
  NumberedCard,
  PhotoBadges,
  PhotoFrame,
  QuestionsBlock,
  Receipt,
  SiteHero,
} from "@/components/site/blocks";
import { Photo } from "@/components/site/photo";
import { StarRating } from "@/components/site/star-rating";
import { costExample, feePercentages, hourlyBand } from "@/modules/site";

import { callNorra } from "../_chrome/call-norra";
import { KindCards } from "./_site/kind-cards";
import { MissionVision } from "./_site/mission-vision";
import { NearbyRequests } from "./_site/nearby-requests";
import { siteQuestions } from "./_site/questions";
import { websiteRobots } from "../_chrome/website-index";

/** Page title and description (`Site.home`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.home");
  return {
    title: { absolute: `Norra – ${t("metaTitle")}` },
    description: t("metaDescription"),
    robots: websiteRobots(),
  };
}

/** The example price of W1: 1,5 uur gezelschap for € 25. */
const EXAMPLE_PRICE_CENTS = 2500;

/** "Zo werkt het" with a switch between the two sides; works without JavaScript (radio + :has). */
async function HowItWorks() {
  const t = await getTranslations("Site.home.how");
  const seek = [1, 2, 3].map((n) => ({
    title: t(`seek${String(n)}` as "seek1"),
    text: t(`seek${String(n)}Text` as "seek1Text"),
  }));
  const offer = [1, 2, 3].map((n) => ({
    title: t(`offer${String(n)}` as "offer1"),
    text: t(`offer${String(n)}Text` as "offer1Text"),
  }));
  return (
    <Band tone="green" labelledBy="how-title" edge="wave">
      <div className="group/how flex flex-col gap-6 rounded-card bg-card p-6 text-foreground tablet:p-10 [&_a:not(.btn)]:text-foreground">
      <h2 id="how-title" className="text-h2">
        {t("title")}
      </h2>
        <fieldset className="flex w-fit overflow-hidden rounded-full border-2 border-foreground">
          <legend className="sr-only">{t("switchLabel")}</legend>
          {(["seek", "offer"] as const).map((side) => (
            <label
              key={side}
              className="flex min-h-12 cursor-pointer items-center rounded-full px-5 font-semibold has-checked:bg-secondary has-checked:text-secondary-foreground has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ring"
            >
              <input
                type="radio"
                name="how-side"
                value={side}
                defaultChecked={side === "seek"}
                className="sr-only"
              />
              {t(side)}
            </label>
          ))}
        </fieldset>
        <ol className="grid grid-cols-1 gap-4 group-has-[input[value=offer]:checked]/how:hidden lg:grid-cols-3">
          {seek.map((step, index) => (
            <NumberedCard
              key={step.title}
              number={index + 1}
              title={step.title}
              text={step.text}
              surface="band"
            />
          ))}
        </ol>
        <ol className="hidden grid-cols-1 gap-4 group-has-[input[value=offer]:checked]/how:grid lg:grid-cols-3">
          {offer.map((step, index) => (
            <NumberedCard
              key={step.title}
              number={index + 1}
              title={step.title}
              text={step.text}
              surface="band"
            />
          ))}
        </ol>
      <p>
        <Link
          href="/zo-werkt-het"
          prefetch={false}
          className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4"
        >
          {t("more")}
        </Link>
      </p>
      </div>
    </Band>
  );
}

/**
 * One of the three example stories (W1 "Zo kan het gaan"): the situation and
 * how it turned out. The steps themselves are in "Zo werkt het" above.
 */
async function Story({
  story,
  dienst,
}: {
  story: "s1" | "s2" | "s3";
  dienst: "companionship" | "digital_help" | "outside_support";
}) {
  const t = await getTranslations("Site.home.stories.items");
  const kinds = await getTranslations("Site.shared.kinds");
  return (
    <li
      data-dienst={dienst}
      className="flex flex-col overflow-hidden rounded-card bg-dienst-solid text-dienst-on"
    >
      <div className="relative m-3 mb-0 aspect-[16/10] overflow-hidden rounded-card">
        <Photo name={dienst} alt="" sizes="(min-width: 1024px) 380px, 100vw" />
        <span className="absolute top-3 left-3 rounded-tag bg-white px-2.5 py-0.5 text-sm font-semibold text-foreground">
          {kinds(`${dienst}.name`)}
        </span>
      </div>
      <div className="flex flex-col gap-3 p-5">
        <h3 className="text-h3">{t(`${story}.title`)}</h3>
        <p className="text-sm opacity-90">{t(`${story}.who`)}</p>
        <p>{t(`${story}.intro`)}</p>
        <p className="flex gap-3 font-semibold">
          <CheckIcon size={20} className="mt-1 shrink-0" />
          {t(`${story}.outcome`)}
        </p>
      </div>
    </li>
  );
}

/**
 * `/` (W1): the website home page.
 */
export default async function HomePage() {
  const t = await getTranslations("Site.home");
  const shared = await getTranslations("Site.shared");
  const [call, band, example, fee, questions] = await Promise.all([
    callNorra("/contact"),
    hourlyBand(),
    costExample(EXAMPLE_PRICE_CENTS),
    feePercentages(),
    siteQuestions(["isCare", "whoComes", "noShow", "forParent", "payUpfront"]),
  ]);

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <SiteHero
        tone="navy"
        eyebrow={
          <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-sm font-bold text-white">
            {t("hero.prototype")}
          </span>
        }
        title={t("hero.title")}
        intro={t("hero.intro")}
        actions={
          <>
            <ButtonLink href="/registreren/hulp-zoeken?via=website_home" size="large">
              {shared("cta.findHelp")}
            </ButtonLink>
            <ButtonLink
              href="/registreren/helpen?via=website_home"
              variant="outline"
              size="large"
              className="border-white bg-transparent text-white hover:bg-white/10"
            >
              {shared("cta.offerHelp")}
            </ButtonLink>
          </>
        }
        note={
          <>
            <span className="block">
              {t("hero.forOther")}{" "}
              <Link
                href="/hulp-vragen#mantelzorger"
                prefetch={false}
                className="font-semibold underline"
              >
                {t("hero.forOtherLink")}
              </Link>
            </span>
            {/* Feedback 28 November: the home page also speaks to would-be providers. */}
            <span className="mt-2 block">{t("hero.earn", { min: band.min, max: band.max })}</span>
          </>
        }
        photo="outside_support"
        photoAlt={t("hero.photoAlt")}
        badges={
          // Fictitious people, like Emma's example card on /hulp-vragen. € 20 an hour lies
          // inside the usual band; deliberately no "Truus pays Sjors", as service fees apply.
          <PhotoBadges
            label={t("hero.badgesLabel")}
            badges={[
              {
                title: t("hero.badges.providerName"),
                lines: [
                  t("hero.badges.providerRole"),
                  <StarRating
                    key="rating"
                    value={4.6}
                    short={t("hero.badges.providerRatingShort")}
                    label={t("hero.badges.providerRating")}
                  />,
                ],
              },
              {
                title: t("hero.badges.requesterName"),
                lines: [t("hero.badges.requesterDone")],
              },
              { title: t("hero.badges.price") },
            ]}
          />
        }
      />

      <section aria-label={t("trust.label")} className="relative bg-[var(--band-bg)] [--band-bg:var(--card)]">
        <BandEdge shape="kink" />
        <ul className="relative mx-auto grid w-full max-w-page grid-cols-1 gap-4 page-gutter pt-6 pb-0 tablet:grid-cols-3 lg:px-10">
          {[
            { icon: <ShieldIcon />, title: t("trust.checked"), text: t("trust.checkedText") },
            { icon: <LockIcon />, title: t("trust.money"), text: t("trust.moneyText") },
            {
              icon: <PhoneIcon />,
              title: t("trust.person"),
              text: t("trust.personText", { number: call.number }),
            },
          ].map((item) => (
            <li key={item.title} className="flex items-start gap-4 rounded-card bg-band p-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-violet text-white">
                {item.icon}
              </span>
              <span className="flex flex-col">
                <span className="font-semibold">{item.title}</span>
                <span className="text-sm text-muted-foreground">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <Band tone="white" labelledBy="kinds-title" edge={false}>
        <BandHeading id="kinds-title" title={t("kinds.title")} intro={t("kinds.intro")} />
        <KindCards />
        <p>
          <Link
            href="/soorten-hulp"
            prefetch={false}
            className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4"
          >
            {t("kinds.all")}
          </Link>
        </p>
      </Band>

      <HowItWorks />

      <NearbyRequests tone="page" invite />


      <Band tone="white" labelledBy="stories-title" mirror>
        <BandHeading id="stories-title" title={t("stories.title")} intro={t("stories.intro")} />
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Story story="s1" dienst="companionship" />
          <Story story="s2" dienst="digital_help" />
          <Story story="s3" dienst="outside_support" />
        </ul>
      </Band>

      <Band tone="ice" labelledBy="why-title">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="flex flex-col gap-5">
            <BandHeading id="why-title" title={t("why.title")} intro={t("why.intro")} />
            <ul className="flex flex-col gap-3">
              {[t("why.family"), t("why.neighbours"), t("why.care")].map((reason) => (
                <li key={reason} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-full bg-primary" />
                  <span className="font-semibold">{reason}</span>
                </li>
              ))}
            </ul>
            <p>{t("why.close")}</p>
          </div>
          <PhotoFrame
            photo="companionship"
            alt={t("why.photoAlt")}
            sizes="(min-width: 1024px) 440px, 100vw"
          />
        </div>
      </Band>

      <Band tone="white" labelledBy="about-title">
        <BandHeading id="about-title" title={t("about.title")} intro={t("about.intro")} />
        <MissionVision />
        <p>
          <Link
            href="/over-norra"
            prefetch={false}
            className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4"
          >
            {t("about.more")}
          </Link>
        </p>
      </Band>

      {/* Safety and costs in one band (website review 15 November): both answer "can I trust this?". */}
      <Band tone="navy" labelledBy="safety-title" mirror>
        <BandHeading id="safety-title" title={t("safety.title")} intro={t("safety.intro")} />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="flex flex-col gap-6">
            <ul className="grid grid-cols-1 gap-6 tablet:grid-cols-2">
              {[
                { icon: <ShieldIcon />, title: t("safety.checked"), text: t("safety.checkedText") },
                { icon: <PhoneIcon />, title: t("safety.intro2"), text: t("safety.intro2Text") },
                { icon: <LockIcon />, title: t("safety.code"), text: t("safety.codeText") },
                { icon: <CheckIcon />, title: t("safety.money"), text: t("safety.moneyText") },
              ].map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-violet">
                    {item.icon}
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="font-semibold">{item.title}</span>
                    <span>{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p>
              <Link
                href="/veiligheid"
                prefetch={false}
                className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4"
              >
                {t("safety.more")}
              </Link>
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-h3">{t("costs.title")}</h3>
            <p>{t("costs.intro", { min: band.min, max: band.max, fee: fee.requester })}</p>
            <Receipt
              title={t("costs.exampleTitle")}
              lines={[
                { label: t("costs.price"), amount: example.price },
                { label: t("costs.fee", { fee: fee.requester }), amount: example.requesterFee },
                { label: t("costs.total"), amount: example.requesterTotal, strong: true },
              ]}
            />
            <p>
              <Link
                href="/kosten"
                prefetch={false}
                className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4"
              >
                {t("costs.more")}
              </Link>
            </p>
          </div>
        </div>
      </Band>

      {/* Feedback 28 November: after scrolling the whole page, both ways in once more. */}
      <Band tone="page">
        <div className="flex flex-col gap-3 tablet:flex-row tablet:flex-wrap tablet:justify-center">
          <ButtonLink href="/registreren/helpen?via=website_home" variant="secondary" size="large">
            {shared("cta.offerHelp")}
          </ButtonLink>
          <ButtonLink href="/registreren/hulp-zoeken?via=website_home" size="large">
            {shared("cta.findHelp")}
          </ButtonLink>
        </div>
      </Band>

      <Band tone="white">
        <QuestionsBlock
          id="faq-title"
          title={t("faq.title")}
          questions={questions}
          more={{ href: "/veelgestelde-vragen", label: shared("cta.allQuestions") }}
        />
      </Band>

      <Band tone="white" edge={false}>
        <ClosingCta
          title={t("call.title")}
          text={t("call.text")}
          action={{
            href: "/registreren/hulp-zoeken?via=website_home",
            label: shared("cta.findHelp"),
          }}
          call={{ href: call.href, label: call.number }}
        />
      </Band>
    </main>
  );
}
