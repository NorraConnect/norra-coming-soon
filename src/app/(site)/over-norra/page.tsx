import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import {
  ButtonLink,
  CallPanel,
  PanelSection,
  Section,
  SectionHead,
  SiteHero,
  TextGrid,
  TextLink,
  emphasis,
} from "@/components/site/blocks";
import type { allMessages } from "@/i18n/messages";
import { companyDetails } from "@/lib/company";
import { RegionMap } from "@/modules/region-map/region-map";
import { kindsOfHelp } from "@/modules/site";

import { callNorra } from "../../_chrome/call-norra";
import { websiteRobots } from "../../_chrome/website-index";

/** Page title and description (`Site.about`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.about");
  return { title: t("metaTitle"), description: t("metaDescription"), robots: websiteRobots() };
}

type PlaceKey = keyof (typeof allMessages)["Site"]["about"]["region"]["places"];

/** The twelve places of the pilot region (`pilot_region_places`, spec 00), as named in about.json. */
const PLACE_KEYS: readonly PlaceKey[] = [
  "oss",
  "heesch",
  "berghem",
  "schaijk",
  "ravenstein",
  "herpen",
  "geffen",
  "nuland",
  "lith",
  "lithoijen",
  "macharen",
  "megen",
];

/** "Waarom Norra er is", with a quote and three figures. */
async function WhyNorra() {
  const t = await getTranslations("Site.about.why");
  return (
    <Section labelledBy="why-title">
      <div className="stack pair">
        <div className="flow gap-[22px]">
          <h2 id="why-title">{t.rich("title", emphasis)}</h2>
          <p>{t("p1")}</p>
          <p>{t("p2")}</p>
          <p>
            {t("p3Strong")} {t("p3")}
          </p>
        </div>
        <figure className="flow">
          <blockquote className="quote">{t("quote")}</blockquote>
          <figcaption className="meta">{t("quoteCaption")}</figcaption>
        </figure>
      </div>
      <ul aria-label={t("factsLabel")} className="grid-list cols-3 keep-3 ruled">
        {(["a", "b", "c"] as const).map((fact) => (
          <li key={fact}>
            <p className="big-figure">{t(`facts.${fact}.figure`)}</p>
            <p>{t(`facts.${fact}.text`)}</p>
            <p className="meta">{t(`facts.${fact}.source`)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** "Waar Norra werkt": the places as a list and on the map. */
async function Region() {
  const t = await getTranslations("Site.about.region");
  const common = await getTranslations("Common");
  const soon = await getTranslations("Site.comingSoon");
  return (
    <Section labelledBy="region-title">
      <SectionHead id="region-title" title={t.rich("title", emphasis)} intro={t("intro")} />
      <div className="stack pair items-start">
        <div className="flow">
          <h3>{t("placesLabel")}</h3>
          <ul className="places">
            {PLACE_KEYS.map((key) => (
              <li key={key}>{t(`places.${key}`)}</li>
            ))}
          </ul>
        </div>
        <RegionMap
          attribution={{
            text: t("mapAttribution"),
            link: t("mapAttributionLink"),
            newTab: common("opensInNewTab"),
          }}
        />
      </div>
      <div className="flow narrow gap-2">
        <h3>{t("outsideTitle")}</h3>
        <p>{t("outsideText")}</p>
        {/* Register #23: one e-mail when Norra starts there, then the data go. */}
        <p>{soon("regionForm")}</p>
      </div>
    </Section>
  );
}

/** The two ways in and the company details. */
async function NextSteps() {
  const t = await getTranslations("Site.about");
  const company = companyDetails();
  const kinds = await kindsOfHelp();
  const youngestAge = Math.min(...kinds.map((kind) => kind.minProviderAge));
  return (
    <div className="section">
      <div className="wrap grid-list cols-3 keep-3">
        <section aria-labelledby="next-help" className="flow gap-3.5">
          <h2 id="next-help" className="h2-small">
            {t("next.help")}
          </h2>
          <p>{t("next.helpText")}</p>
          <ButtonLink href="/hulp-vragen">{t("next.helpAction")}</ButtonLink>
        </section>
        <section aria-labelledby="next-offer" className="flow gap-3.5">
          <h2 id="next-offer" className="h2-small">
            {t("next.offer")}
          </h2>
          <p>{t("next.offerText", { age: youngestAge })}</p>
          <ButtonLink href="/helpen" variant="outline">
            {t("next.offerAction")}
          </ButtonLink>
        </section>
        <section aria-labelledby="company-title" className="flow gap-2">
          <h2 id="company-title" className="h2-small">
            {t("company.title")}
          </h2>
          <p>
            {company.name}
            <br />
            {company.postalAddress.street}, {company.postalAddress.postcodeCity}
            <br />
            {t("company.kvk", { number: company.kvk })}
            <br />
            {t("company.vat", { number: company.vat })}
          </p>
        </section>
      </div>
    </div>
  );
}

/** `/over-norra` (W9, INT-01): why Norra exists, its values, who is behind it, the region and company details; public. */
export default async function AboutPage() {
  const t = await getTranslations("Site.about");
  return (
    <main id="main-content" className="flex-1">
      <SiteHero
        title={t.rich("hero.title", emphasis)}
        intro={t("hero.intro")}
        photo="outside_support"
        photoAlt={t("hero.photoAlt")}
        photoClassName="object-[48%_15%]"
      />
      <WhyNorra />
      {/* The texts are placeholders until the client supplies them (register #163). */}
      <PanelSection labelledBy="mission-title">
        <SectionHead id="mission-title" title={t.rich("mission.title", emphasis)} />
        <TextGrid
          columns={2}
          items={[
            { title: t("mission.mission"), text: t("mission.missionText") },
            { title: t("mission.vision"), text: t("mission.visionText") },
          ]}
        />
      </PanelSection>
      <Section labelledBy="values-title">
        <SectionHead id="values-title" title={t.rich("values.title", emphasis)} />
        <TextGrid
          columns={3}
          items={(["safe", "fair", "control", "person", "light", "near"] as const).map((key) => ({
            title: t(`values.${key}`),
            text: t(`values.${key}Text`),
          }))}
        />
      </Section>
      <CallPanel
        labelledBy="team-title"
        photoAlt={t("team.photoAlt")}
        call={callNorra("/contact")}
        heading={<h2 id="team-title">{t.rich("team.title", emphasis)}</h2>}
      >
        <p>{t("team.intro")}</p>
        <p>
          <strong>{t("team.name")}</strong>, {t("team.role")}
        </p>
      </CallPanel>
      <Region />
      <PanelSection labelledBy="partners-title">
        <SectionHead
          id="partners-title"
          title={t.rich("partners.title", emphasis)}
          intro={t("partners.intro")}
        />
        <p className="narrow">
          {t("partners.askStrong")} {t("partners.ask")}
        </p>
        <TextLink href="/contact">{t("partners.action")}</TextLink>
      </PanelSection>
      <NextSteps />
    </main>
  );
}
