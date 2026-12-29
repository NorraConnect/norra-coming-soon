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
import { cents, formatEuro } from "@/lib/money";
import { calculateFees } from "@/modules/payments/fees";
import {
  cancellationHours,
  costExample,
  getCurrentFeeConfig,
  hourlyBand,
  paymentTimeoutHours,
} from "@/modules/site";

import { callNorra } from "../../_chrome/call-norra";
import { websiteRobots } from "../../_chrome/website-index";
import { siteQuestions } from "../_site/questions";

/** Page title and description (`Site.costs`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.costs");
  return { title: t("metaTitle"), description: t("metaDescription"), robots: websiteRobots() };
}

/** The example price of W6 (and W1): 1,5 uur gezelschap for € 25. */
const EXAMPLE_PRICE_CENTS = 2500;

/** The durations of the price table, in hours. */
const TABLE_HOURS = [1, 1.5, 2, 3] as const;

const TAX_OFFICE_HREF =
  "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2026/inkomsten_uit_overig_werk";

/** Basis points as a whole percentage for the texts (1000 → 10). */
function percent(bps: number): number {
  return bps / 100;
}

/** "Een voorbeeld": the same price from both sides, with the fee and VAT on their own lines. */
async function Example() {
  const t = await getTranslations("Site.costs.example");
  const [example, config] = await Promise.all([
    costExample(EXAMPLE_PRICE_CENTS),
    getCurrentFeeConfig(),
  ]);
  // The same fee rules as costExample, for the provider's side.
  const fees = calculateFees(cents(EXAMPLE_PRICE_CENTS), config);
  const requesterPct = percent(config.requesterFeeBps);
  const minus = (amount: number) => t("minus", { amount: formatEuro(amount) });
  return (
    <Section labelledBy="example-title">
      <SectionHead
        id="example-title"
        title={t.rich("title", emphasis)}
        intro={t("intro", { price: example.price })}
      />
      <div className="grid-list cols-2 items-start">
        <div className="panel-small on-sand">
          <h3>{t("requester.title")}</h3>
          <Receipt
            dense
            lines={[
              { label: t("requester.price"), amount: example.price },
              { label: t("requester.fee", { pct: requesterPct }), amount: example.requesterFeeExcl },
              { label: t("requester.vat"), amount: example.requesterFeeVat },
            ]}
            total={{ label: t("requester.total"), amount: example.requesterTotal }}
          />
        </div>
        <div className="panel-small on-sand">
          <h3>{t("provider.title")}</h3>
          <Receipt
            dense
            lines={[
              { label: t("provider.price"), amount: example.price },
              {
                label: t("provider.fee", { pct: percent(config.providerFeeBps) }),
                amount: minus(fees.providerFeeExcl),
              },
              { label: t("provider.vat"), amount: minus(fees.providerFeeVat) },
            ]}
            total={{ label: t("provider.total"), amount: example.providerPayout }}
          />
        </div>
      </div>
      {/* Text only, no coloured split bar: the amounts are in the receipts above. */}
      <div className="flow narrow gap-2.5">
        <h3>{t("split.title", { total: example.requesterTotal })}</h3>
        <p>{t("split.text", { pct: requesterPct })}</p>
        <p>{t("split.note")}</p>
      </div>
    </Section>
  );
}

/** "U kiest zelf de prijs", with the usual price per duration. */
async function Prices() {
  const t = await getTranslations("Site.costs.price");
  const band = await hourlyBand();
  return (
    <PanelSection labelledBy="price-title">
      <div className="stack pair">
        <div className="flow gap-[22px]">
          <SectionHead id="price-title" title={t.rich("title", emphasis)} intro={t("intro")} />
          <CheckList
            items={(["point1", "point2", "point3"] as const).map((key) => ({ key, text: t(key) }))}
          />
        </div>
        <div className="white-panel flow">
          <SiteTable
            caption={t("tableCaption")}
            head={[t("duration"), t("usual")]}
            rows={TABLE_HOURS.map((hours) => [
              t("hours", { hours }),
              t("range", {
                min: formatEuro(Math.round(band.min * 100 * hours)),
                max: formatEuro(Math.round(band.max * 100 * hours)),
              }),
            ])}
          />
          <p className="meta">{t("note", { min: band.min, max: band.max })}</p>
        </div>
      </div>
    </PanelSection>
  );
}

/** "Hoe betaalt u?" and "Wie betaalt?" side by side. */
async function Paying() {
  const t = await getTranslations("Site.costs");
  return (
    <PanelSection>
      <div className="stack pair items-start">
        <section aria-labelledby="how-title" className="flow gap-[30px]">
          <SectionHead id="how-title" title={t.rich("how.title", emphasis)} />
          <TextGrid
            items={(["methods", "noCash", "noLinks"] as const).map((key) => ({
              title: t(`how.${key}`),
              text: t(`how.${key}Text`),
            }))}
          />
        </section>
        <section aria-labelledby="who-title" className="flow gap-[30px]">
          <SectionHead id="who-title" title={t.rich("who.title", emphasis)} />
          <TextGrid
            items={(["self", "family", "direct"] as const).map((key) => ({
              title: t(`who.${key}`),
              text: t(`who.${key}Text`),
            }))}
          />
        </section>
      </div>
      <p className="narrow">
        {t("who.refund")} {t("who.refundText")}
      </p>
    </PanelSection>
  );
}

/** What someone gets back after cancelling. */
async function Cancelling() {
  const t = await getTranslations("Site.costs.cancel");
  const hours = await cancellationHours();
  return (
    <Section labelledBy="cancel-title">
      <SectionHead id="cancel-title" title={t.rich("title", emphasis)} intro={t("intro")} />
      <SiteTable
        stacked
        caption={t("tableCaption")}
        head={[t("when"), t("get")]}
        rows={[
          [t("full", hours), t("fullGet")],
          [t("late", hours), t("lateGet")],
          [t("veryLate", hours), t("veryLateGet", { pct: hours.compensationPct })],
        ]}
      />
      <p className="note">{t("provider")}</p>
      <TextLink href="/voorwaarden">{t("terms")}</TextLink>
    </Section>
  );
}

/** Income tax, DAC7 and zzp, for helpers. */
async function Tax() {
  const t = await getTranslations("Site.costs");
  const config = await getCurrentFeeConfig();
  return (
    <PanelSection labelledBy="tax-title">
      <SectionHead id="tax-title" title={t.rich("tax.title", emphasis)} intro={t("tax.intro")} />
      <div className="grid-list cols-2">
        <div className="gap-3">
          <p>{t("tax.declare")}</p>
          <a href={TAX_OFFICE_HREF} target="_blank" rel="noopener noreferrer" className="text-link">
            {t("tax.link")} {t("tax.newTab")}
          </a>
          <p>
            {t("tax.own")} {t("tax.ownText")}
          </p>
        </div>
        <div className="gap-[26px]">
          <div className="flow gap-1.5">
            <h3>{t("tax.dac7Title")}</h3>
            <p>{t("tax.dac7Text")}</p>
          </div>
          <div className="flow gap-1.5">
            <h3>{t("tax.zzpTitle")}</h3>
            <p>{t("tax.zzpText")}</p>
          </div>
        </div>
      </div>
      <div className="flow ruled gap-1.5">
        <h3>{t("providers.title")}</h3>
        <p className="narrow">
          {t("providers.text", { pct: percent(config.providerFeeBps) })}
        </p>
        <TextLink href="/helpen">{t("providers.action")}</TextLink>
      </div>
    </PanelSection>
  );
}

/** `/kosten` (W6, INT-01): the fee example from both sides, prices, when and how to pay, cancelling; public. */
export default async function CostsPage() {
  const t = await getTranslations("Site.costs");
  const shared = await getTranslations("Site.shared.cta");
  const call = callNorra("/contact");
  const [config, payHours, questions] = await Promise.all([
    getCurrentFeeConfig(),
    paymentTimeoutHours(),
    siteQuestions(["payUpfront", "cash", "cancel"]),
  ]);
  return (
    <main id="main-content" className="flex-1">
      <SiteHero
        title={t.rich("hero.title", emphasis)}
        intro={t("hero.intro", { pct: percent(config.requesterFeeBps) })}
        photo="admin_help"
        photoAlt={t("hero.photoAlt")}
        photoClassName="object-[60%_40%]"
      />
      <Example />
      <Prices />
      <Section labelledBy="when-title">
        <SectionHead id="when-title" title={t.rich("when.title", emphasis)} intro={t("when.intro")} />
        <Steps
          columns={3}
          steps={[
            { title: t("when.post"), text: t("when.free") },
            { title: t("when.applications"), text: t("when.free") },
            { title: t("when.meet"), text: t("when.free") },
            { title: t("when.pay"), text: t("when.payText", { hours: payHours }) },
            { title: t("when.help"), text: t("when.helpText") },
            { title: t("when.finish"), text: t("when.finishText") },
          ]}
        />
      </Section>
      <Paying />
      <Cancelling />
      <Tax />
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
