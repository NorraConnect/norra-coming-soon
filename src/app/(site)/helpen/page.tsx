import type { Metadata } from "next";
import Link from "next/link";
import { ComingSoonTag } from "@/components/site/coming-soon-tag";
import { getTranslations } from "next-intl/server";

import { CalendarIcon, CheckIcon, EuroIcon, InfoIcon, PinIcon, StarIcon } from "@/components/icons";
import {
  Band,
  BandHeading,
  ButtonLink,
  CardGrid,
  ClosingCta,
  Eyebrow,
  IconCard,
  PhotoFrame,
  QuestionsBlock,
  Receipt,
  SiteHero,
  SiteTable,
} from "@/components/site/blocks";
import {
  costExample,
  feePercentages,
  hourlyBand,
  kindsOfHelp,
  type KindCode,
} from "@/modules/site";

import { callNorra } from "../../_chrome/call-norra";
import { NearbyRequests } from "../_site/nearby-requests";
import { siteQuestions } from "../_site/questions";
import { websiteRobots } from "../../_chrome/website-index";

/** Page title and description (`Site.offerHelp`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.offerHelp");
  return { title: t("metaTitle"), description: t("metaDescription"), robots: websiteRobots() };
}

/** The example price of W4: 1,5 uur gezelschap for € 25, seen from the hulpaanbieder. */
const EXAMPLE_PRICE_CENTS = 2500;

/** The registration of a provider, with this page as the entry (K13). */
const REGISTER_HREF = "/registreren/helpen?via=website_help";

const LINK_CLASS = "inline-flex min-h-12 items-center font-semibold underline underline-offset-4";

/** "Waarbij kunt u helpen?": every kind with examples and the minimum age from `service_categories`. */
async function KindsTable() {
  const t = await getTranslations("Site.offerHelp.kinds");
  const shared = await getTranslations("Site.shared");
  const kinds = await kindsOfHelp();
  const rows = kinds.map((kind) => {
    const code = kind.code as KindCode;
    return [
      shared(`kinds.${code}.name`),
      t(`example.${code}`),
      // BUSINESS RULE: the age comes from services.min_provider_age (18 for admin_help).
      shared("kindsMeta.fromAge", { age: kind.minProviderAge }),
    ] as const;
  });
  return (
    <Band tone="ice" labelledBy="kinds-title">
      <BandHeading id="kinds-title" title={t("title")} intro={t("intro")} />
      <SiteTable caption={t("caption")} head={[t("kind"), t("examples"), t("age")]} rows={rows} />
      <p className="flex gap-3 border-2 border-dashed border-input bg-card px-5 py-4">
        <InfoIcon size={20} className="mt-1" />
        <span>
          <strong className="font-semibold">{t("neverLabel")}</strong> {t("neverText")}
        </span>
      </p>
    </Band>
  );
}

/** "Zo werkt de screening" in five steps, with why; anchor `#screening` for the footer. */
async function Screening() {
  const t = await getTranslations("Site.offerHelp.screening");
  const steps = (["step1", "step2", "step3", "step4", "step5"] as const).map((key) => ({
    key,
    title: t(key),
    text: t(`${key}Text`),
  }));
  return (
    <div id="screening" className="scroll-mt-4">
      <Band tone="white" labelledBy="screening-title">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="flex flex-col gap-6">
            <h2 id="screening-title" className="text-h2">
              {t("title")}
            </h2>
            <ol className="flex flex-col">
              {steps.map((step, index) => (
                <li key={step.key} className="flex gap-4 border-b border-border py-3">
                  <span
                    aria-hidden="true"
                    className="on-dark flex size-9 shrink-0 items-center justify-center bg-secondary text-figure text-secondary-foreground"
                  >
                    {index + 1}
                  </span>
                  <div className="flex flex-col">
                    <h3 className="font-semibold">{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-8">
            {/* Helpers are not only students: also fit people with time after their working life. */}
            <PhotoFrame
              photo="helper_retired"
              alt={t("photoAlt")}
              sizes="(min-width: 1024px) 440px, 100vw"
            />
            <div className="flex flex-col gap-3 border-l-4 border-foreground bg-muted p-6">
              <h3 className="font-semibold">{t("whyTitle")}</h3>
              <p>{t("whyText")}</p>
              <p className="text-sm text-muted-foreground">{t("duration")}</p>
            </div>
          </div>
        </div>
      </Band>
    </div>
  );
}

/** The night-blue band with the agreements and the tax note (DAC7). */
async function Agreements() {
  const t = await getTranslations("Site.offerHelp.agreements");
  const items = (["viaNorra", "noPins", "startCode", "doubt"] as const).map((key) => ({
    key,
    title: t(key),
    text: t(`${key}Text`),
  }));
  return (
    <Band tone="navy" labelledBy="agreements-title">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <h2 id="agreements-title" className="text-h2">
            {t("title")}
          </h2>
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.key} className="flex gap-3 border-b border-navy-light py-3">
                <CheckIcon size={20} className="mt-1" />
                <span className="flex flex-col">
                  <span className="font-semibold">{item.title}</span>
                  <span>{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <p>
            <Link href="/gedragsregels" prefetch={false} className={LINK_CLASS}>
              {t("rules")}
            </Link>
          </p>
        </div>
        {/* COMPLIANCE: DAC7, the tax details are asked before the first payout. */}
        <div className="flex flex-col gap-2 bg-navy-light p-6">
          <h3 className="font-semibold">{t("taxTitle")}</h3>
          <p>{t("taxText")}</p>
        </div>
      </div>
    </Band>
  );
}

/** `/helpen` (W4, INT-01): why help, what you earn, the kinds, the screening and the agreements; public. */
export default async function OfferHelpPage() {
  const t = await getTranslations("Site.offerHelp");
  const shared = await getTranslations("Site.shared");
  const [call, band, example, fee, kinds, questions] = await Promise.all([
    callNorra("/contact"),
    hourlyBand(),
    costExample(EXAMPLE_PRICE_CENTS),
    feePercentages(),
    kindsOfHelp(),
    siteQuestions(["age", "insured", "kvk", "whenPaid"]),
  ]);
  // BUSINESS RULE: the youngest provider age follows the categories (16 for most kinds).
  const minAge = Math.min(...kinds.map((kind) => kind.minProviderAge));

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <SiteHero
        eyebrow={<Eyebrow>{t("hero.eyebrow")}</Eyebrow>}
        title={t("hero.title")}
        intro={t("hero.intro", { age: minAge })}
        actions={
          <>
            <ButtonLink href={REGISTER_HREF}>{shared("cta.offerHelp")}</ButtonLink>
            <Link
              href="/hulpvragen"
              prefetch={false}
              className={`${LINK_CLASS} justify-center tablet:justify-start`}
            >
              {t("hero.nearby")}
              <ComingSoonTag className="ml-2" />
            </Link>
          </>
        }
        note={
          // What a provider earns is their first question (website review 15 November).
          <span className="flex gap-3 border-l-4 border-primary bg-band px-4 py-3">
            <EuroIcon className="mt-1 shrink-0" />
            <span>{t("hero.earn", { min: band.min, max: band.max, fee: fee.provider })}</span>
          </span>
        }
        photo="helper_student"
        photoAlt={t("hero.photoAlt")}
      />

      {/* Feedback 14 November (register #163): the open help requests first. */}
      <NearbyRequests tone="page" />

      <Band tone="ice" labelledBy="why-title">
        <h2 id="why-title" className="text-h2">
          {t("why.title")}
        </h2>
        <CardGrid columns={4}>
          <IconCard icon={<CalendarIcon />} title={t("why.when")} text={t("why.whenText")} />
          <IconCard icon={<EuroIcon />} title={t("why.fair")} text={t("why.fairText")} />
          <IconCard icon={<PinIcon />} title={t("why.near")} text={t("why.nearText")} />
          <IconCard icon={<StarIcon />} title={t("why.matters")} text={t("why.mattersText")} />
        </CardGrid>
      </Band>

      <Band tone="page" labelledBy="earn-title">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <BandHeading
              id="earn-title"
              title={t("earn.title")}
              intro={t("earn.intro", { min: band.min, max: band.max })}
            />
            <ul className="flex list-disc flex-col gap-2 pl-6">
              <li>{t("earn.point1")}</li>
              <li>{t("earn.point2")}</li>
              <li>{t("earn.point3")}</li>
            </ul>
          </div>
          <Receipt
            title={t("earn.exampleTitle")}
            lines={[
              { label: t("earn.price"), amount: example.price },
              {
                label: t("earn.fee", { fee: fee.provider }),
                amount: t("earn.feeAmount", { amount: example.providerFee }),
              },
              { label: t("earn.payout"), amount: example.providerPayout, strong: true },
            ]}
          />
        </div>
      </Band>

      <KindsTable />

      <Screening />

      <Agreements />

      <Band tone="page">
        <QuestionsBlock
          id="faq-title"
          title={t("faq.title")}
          questions={questions}
          more={{ href: "/veelgestelde-vragen", label: shared("cta.allQuestions") }}
        />
      </Band>

      <Band tone="page">
        <ClosingCta
          title={t("call.title")}
          text={t("call.text")}
          action={{ href: REGISTER_HREF, label: shared("cta.offerHelp") }}
          call={{ href: call.href, label: shared("cta.orCall", { number: call.number }) }}
        />
      </Band>
    </main>
  );
}
