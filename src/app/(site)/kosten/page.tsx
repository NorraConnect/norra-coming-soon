import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import {
  ChevronDownIcon,
  CloseIcon,
  EuroIcon,
  GridIcon,
  LockIcon,
  PersonIcon,
} from "@/components/icons";
import {
  Band,
  BandHeading,
  ButtonLink,
  CardGrid,
  ClosingCta,
  CtaStrip,
  Eyebrow,
  IconCard,
  InfoStrip,
  QuestionsBlock,
  Receipt,
  SiteHero,
  SiteTable,
  StepTimeline,
} from "@/components/site/blocks";
import { companyDetails } from "@/lib/company";
import { cents, formatEuro } from "@/lib/money";
import { calculateFees } from "@/modules/payments/fees";
import {
  getCurrentFeeConfig,
  cancellationHours,
  costExample,
  hourlyBand,
  isPlaceholder,
  paymentTimeoutHours,
} from "@/modules/site";

import { callNorra } from "../../_chrome/call-norra";
import { siteQuestions } from "../_site/questions";
import { websiteRobots } from "../../_chrome/website-index";

/** Page title and description (`Site.costs`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.costs");
  return { title: t("metaTitle"), description: t("metaDescription"), robots: websiteRobots() };
}

/** The example price of W6 (and W1): 1,5 uur gezelschap for € 25. */
const EXAMPLE_PRICE_CENTS = 2500;

/** The durations of the price table, in hours. */
const TABLE_HOURS = [1, 1.5, 2, 3] as const;

/** Link style of the website: underlined, at least 48 px high. */
const TEXT_LINK = "inline-flex min-h-12 items-center font-semibold underline underline-offset-4";

/** Basis points as a whole percentage for the texts (1000 → 10). */
function percent(bps: number): number {
  return bps / 100;
}

/**
 * A block that the design folds away on phones ("Bekijk") and shows open from
 * tablet width. Only one of the two renders at a time (display: none).
 */
async function PhoneDisclosure({
  summary,
  aside,
  children,
}: {
  summary: string;
  aside?: string;
  children: ReactNode;
}) {
  const t = await getTranslations("Site.costs.example");
  return (
    <>
      <details className="group bg-card tablet:hidden">
        <summary className="grid min-h-14 cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 px-5 py-3 [&::-webkit-details-marker]:hidden">
          <span className="font-semibold">{summary}</span>
          {aside ? (
            <span className="col-start-1 text-sm text-muted-foreground">{aside}</span>
          ) : null}
          <span
            aria-hidden="true"
            className="col-start-2 row-span-2 row-start-1 flex items-center gap-2 text-sm font-semibold"
          >
            <span className="group-open:hidden">{t("open")}</span>
            <span className="hidden group-open:inline">{t("close")}</span>
            <ChevronDownIcon size={20} className="transition-transform group-open:rotate-180" />
          </span>
        </summary>
        <div className="border-t border-border p-5">{children}</div>
      </details>
      <div className="hidden tablet:block">{children}</div>
    </>
  );
}

/** One segment of the split bar: its share in thousandths and its colour. */
interface Segment {
  readonly label: string;
  readonly amount: number;
  readonly fill: string;
  readonly swatch: string;
}

/**
 * "Waar gaat de € … naartoe?": a stacked bar (decorative SVG, widths from the
 * real amounts) with a legend that carries the same information as text.
 */
function SplitBar({ segments, total }: { segments: readonly Segment[]; total: number }) {
  const share = (amount: number) => (total > 0 ? (amount / total) * 1000 : 0);
  const bars = segments.map((segment, index) => ({
    ...segment,
    x: segments.slice(0, index).reduce((sum, before) => sum + share(before.amount), 0),
    width: share(segment.amount),
  }));
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1000 40"
      preserveAspectRatio="none"
      className="h-10 w-full"
    >
      {bars.map((bar) => (
        <rect key={bar.label} x={bar.x} y={0} width={bar.width} height={40} className={bar.fill} />
      ))}
    </svg>
  );
}

/** `/kosten` (W6, INT-01): the fee example from both sides, prices, when and how to pay, cancelling; public. */
export default async function CostsPage() {
  const t = await getTranslations("Site.costs");
  const shared = await getTranslations("Site.shared");
  const [call, band, example, config, hours, payHours, questions] = await Promise.all([
    callNorra("/contact"),
    hourlyBand(),
    costExample(EXAMPLE_PRICE_CENTS),
    getCurrentFeeConfig(),
    cancellationHours(),
    paymentTimeoutHours(),
    siteQuestions(["payUpfront", "cash", "cancel"]),
  ]);
  // The same fee rules as costExample, for the provider's side and the bar's proportions.
  const fees = calculateFees(cents(EXAMPLE_PRICE_CENTS), config);
  const requesterPct = percent(config.requesterFeeBps);
  const providerPct = percent(config.providerFeeBps);
  // The logos appear once the payment provider is chosen (register #22).
  const paymentLogos = companyDetails().paymentLogos.filter((logo) => !isPlaceholder(logo));
  const minus = (amount: number) => t("example.minus", { amount: formatEuro(amount) });

  const segments: Segment[] = [
    {
      label: t("example.split.provider"),
      amount: fees.providerPayout,
      fill: "fill-secondary",
      swatch: "bg-secondary",
    },
    {
      label: t("example.split.norra"),
      amount: fees.platformRevenueExcl,
      fill: "fill-sky",
      swatch: "bg-sky",
    },
    {
      label: t("example.split.vat"),
      amount: fees.vatPayable,
      fill: "fill-border",
      swatch: "bg-border",
    },
  ];

  const priceRows = TABLE_HOURS.map((duration) => [
    t("price.hours", { hours: duration }),
    t("price.range", {
      min: formatEuro(Math.round(band.min * 100 * duration)),
      max: formatEuro(Math.round(band.max * 100 * duration)),
    }),
  ]);

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <SiteHero
        eyebrow={<Eyebrow>{t("hero.eyebrow")}</Eyebrow>}
        title={t("hero.title")}
        intro={t("hero.intro", { pct: requesterPct })}
        photo="admin_help"
        photoAlt={t("hero.photoAlt")}
      />

      <Band tone="ice" labelledBy="example-title">
        <BandHeading
          id="example-title"
          title={t("example.title")}
          intro={t("example.intro", { price: example.price })}
        />
        <div className="grid grid-cols-1 gap-4 tablet:grid-cols-2">
          <Receipt
            title={t("example.requester.title")}
            lines={[
              { label: t("example.requester.price"), amount: example.price },
              {
                label: t("example.requester.fee", { pct: requesterPct }),
                amount: example.requesterFeeExcl,
              },
              { label: t("example.requester.vat"), amount: example.requesterFeeVat },
              { label: t("example.requester.total"), amount: example.requesterTotal, strong: true },
            ]}
          />
          <PhoneDisclosure
            summary={t("example.provider.summary")}
            aside={t("example.provider.summaryAmount", {
              payout: example.providerPayout,
              price: example.price,
            })}
          >
            <Receipt
              title={t("example.provider.title")}
              lines={[
                { label: t("example.provider.price"), amount: example.price },
                {
                  label: t("example.provider.fee", { pct: providerPct }),
                  amount: minus(fees.providerFeeExcl),
                },
                { label: t("example.provider.vat"), amount: minus(fees.providerFeeVat) },
                {
                  label: t("example.provider.total"),
                  amount: example.providerPayout,
                  strong: true,
                },
              ]}
            />
          </PhoneDisclosure>
        </div>
        <PhoneDisclosure summary={t("example.split.title", { total: example.requesterTotal })}>
          <div className="flex flex-col gap-4 bg-card tablet:p-6">
            <p className="hidden font-semibold tablet:block">
              {t("example.split.title", { total: example.requesterTotal })}
            </p>
            <SplitBar segments={segments} total={fees.requesterTotal} />
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {segments.map((segment) => (
                <li key={segment.label} className="flex items-center gap-2">
                  <span aria-hidden="true" className={`size-4 shrink-0 ${segment.swatch}`} />
                  {t("example.split.legend", {
                    label: segment.label,
                    amount: formatEuro(segment.amount),
                  })}
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">
              {t("example.split.note", { pct: requesterPct })}
            </p>
          </div>
        </PhoneDisclosure>
      </Band>

      <Band tone="page" labelledBy="price-title">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="flex flex-col gap-5">
            <BandHeading id="price-title" title={t("price.title")} intro={t("price.intro")} />
            <ul className="flex list-disc flex-col gap-2 pl-6">
              <li>{t("price.point1")}</li>
              <li>{t("price.point2")}</li>
              <li>{t("price.point3")}</li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <SiteTable
              caption={t("price.tableCaption")}
              head={[t("price.duration"), t("price.usual")]}
              rows={priceRows}
            />
            <p className="text-sm text-muted-foreground">
              {t("price.note", { min: band.min, max: band.max })}
            </p>
          </div>
        </div>
      </Band>

      <Band tone="white" labelledBy="when-title">
        <BandHeading id="when-title" title={t("when.title")} intro={t("when.intro")} />
        <StepTimeline
          steps={[
            { title: t("when.post"), text: t("when.free") },
            { title: t("when.applications"), text: t("when.free") },
            { title: t("when.meet"), text: t("when.free") },
            {
              title: t("when.pay"),
              text: t("when.payText", { hours: payHours }),
              highlight: true,
            },
            { title: t("when.help"), text: t("when.helpText") },
            { title: t("when.finish"), text: t("when.finishText") },
          ]}
        />
      </Band>

      <Band tone="ice" labelledBy="how-title">
        <h2 id="how-title" className="text-h2">
          {t("how.title")}
        </h2>
        <CardGrid>
          <IconCard icon={<EuroIcon />} title={t("how.methods")} text={t("how.methodsText")} />
          <IconCard icon={<CloseIcon />} title={t("how.noCash")} text={t("how.noCashText")} />
          <IconCard icon={<LockIcon />} title={t("how.noLinks")} text={t("how.noLinksText")} />
        </CardGrid>
        {paymentLogos.length > 0 ? (
          <ul aria-label={t("how.logosLabel")} className="flex flex-wrap gap-2">
            {paymentLogos.map((logo) => (
              <li key={logo} className="border border-input bg-card px-3 py-1 text-sm rounded-card">
                {logo}
              </li>
            ))}
          </ul>
        ) : null}
      </Band>

      <Band tone="page" labelledBy="who-title">
        <h2 id="who-title" className="text-h2">
          {t("who.title")}
        </h2>
        <CardGrid>
          <IconCard icon={<PersonIcon />} title={t("who.self")} text={t("who.selfText")} />
          <IconCard icon={<GridIcon />} title={t("who.family")} text={t("who.familyText")} />
          <IconCard icon={<CloseIcon />} title={t("who.direct")} text={t("who.directText")} />
        </CardGrid>
        <InfoStrip>
          <p>
            <strong>{t("who.refund")}</strong> {t("who.refundText")}
          </p>
        </InfoStrip>
      </Band>

      <Band tone="white" labelledBy="cancel-title">
        <BandHeading id="cancel-title" title={t("cancel.title")} intro={t("cancel.intro")} />
        <SiteTable
          caption={t("cancel.tableCaption")}
          head={[t("cancel.when"), t("cancel.get")]}
          rows={[
            [t("cancel.full", hours), t("cancel.fullGet")],
            [t("cancel.late", hours), t("cancel.lateGet")],
            [t("cancel.veryLate", hours), t("cancel.veryLateGet", { pct: hours.compensationPct })],
          ]}
        />
        <InfoStrip>
          <p>{t("cancel.provider")}</p>
        </InfoStrip>
        <p>
          <Link href="/voorwaarden" className={TEXT_LINK}>
            {t("cancel.terms")}
          </Link>
        </p>
        <CtaStrip
          title={t("providers.title")}
          text={t("providers.text", { pct: providerPct })}
          action={
            <ButtonLink href="/helpen" variant="secondary">
              {t("providers.action")}
            </ButtonLink>
          }
        />
      </Band>

      <Band tone="page" labelledBy="faq-title">
        <QuestionsBlock
          id="faq-title"
          title={shared("cta.questions")}
          questions={questions}
          more={{ href: "/veelgestelde-vragen", label: shared("cta.allQuestions") }}
        />
        <ClosingCta
          title={t("closing.title")}
          text={t("closing.text")}
          action={{
            href: "/registreren/hulp-zoeken?via=website_help",
            label: shared("cta.findHelp"),
          }}
          call={{ href: call.href, label: shared("cta.orCall", { number: call.number }) }}
        />
      </Band>
    </main>
  );
}
