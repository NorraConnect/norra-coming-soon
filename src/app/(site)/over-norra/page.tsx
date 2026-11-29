import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import {
  ArrowRightIcon,
  EuroIcon,
  HomeIcon,
  PersonIcon,
  PhoneIcon,
  PinIcon,
  ShieldIcon,
} from "@/components/icons";
import {
  Band,
  BandHeading,
  ButtonLink,
  CardGrid,
  Chips,
  Eyebrow,
  IconCard,
  SiteHero,
} from "@/components/site/blocks";
import type { allMessages } from "@/i18n/messages";
import { companyDetails } from "@/lib/company";
import { RegionMap } from "@/modules/region-map/region-map";
import { isPlaceholder, kindsOfHelp } from "@/modules/site";

import { ComingSoonNotice } from "../_site/coming-soon-page";
import { websiteRobots } from "../../_chrome/website-index";
import { MissionVision } from "../_site/mission-vision";
import { TeamCards } from "../_site/team-cards";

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

/** `/over-norra` (W9, INT-01): why Norra exists, its values, region, team and company details; public. */
export default async function AboutPage() {
  const t = await getTranslations("Site.about");
  const common = await getTranslations("Common");
  const kinds = await kindsOfHelp();
  const youngestAge = Math.min(...kinds.map((kind) => kind.minProviderAge));
  const places = PLACE_KEYS.map((key) => ({
    key,
    name: t(`region.places.${key}`),
  }));
  const company = companyDetails();
  const companyFacts = [
    ["name", company.name],
    ["kvk", company.kvk],
    ["address", `${company.postalAddress.street}, ${company.postalAddress.postcodeCity}`],
    ["vat", company.vat],
  ] as const;

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <SiteHero
        eyebrow={<Eyebrow>{t("hero.eyebrow")}</Eyebrow>}
        title={t("hero.title")}
        intro={t("hero.intro")}
        photo="outside_support"
        photoAlt={t("hero.photoAlt")}
      />

      {/* Feedback 28 November: "Over ons" is its own page in the menu, mission and vision first. */}
      <Band tone="page" labelledBy="mission-title">
        <BandHeading id="mission-title" title={t("missionTitle")} />
        <MissionVision surface="card" />
      </Band>

      <Band tone="ice" labelledBy="why-title">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="flex max-w-text flex-col gap-4">
            <h2 id="why-title" className="text-h2">
              {t("why.title")}
            </h2>
            <p>{t("why.p1")}</p>
            <p>{t("why.p2")}</p>
            <p>
              <strong>{t("why.p3Strong")}</strong> {t("why.p3")}
            </p>
          </div>
          <figure className="on-dark flex flex-col gap-3 bg-secondary  p-8 text-secondary-foreground rounded-card">
            <blockquote className="text-h3">{t("why.quote")}</blockquote>
            <figcaption className="text-sm">{t("why.quoteCaption")}</figcaption>
          </figure>
        </div>
        <ul aria-label={t("why.factsLabel")} className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {(["a", "b", "c"] as const).map((fact) => (
            <li key={fact} className="flex flex-col gap-2 border-t-4 border-secondary bg-card p-6 rounded-card">
              <p className="text-h3">{t(`why.facts.${fact}.figure`)}</p>
              <p>{t(`why.facts.${fact}.text`)}</p>
              <p className="mt-auto text-sm text-muted-foreground">
                {t(`why.facts.${fact}.source`)}
              </p>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="page" labelledBy="values-title">
        <BandHeading id="values-title" title={t("values.title")} />
        <CardGrid>
          <IconCard icon={<ShieldIcon />} title={t("values.safe")} text={t("values.safeText")} />
          <IconCard icon={<EuroIcon />} title={t("values.fair")} text={t("values.fairText")} />
          <IconCard
            icon={<PersonIcon />}
            title={t("values.control")}
            text={t("values.controlText")}
          />
          <IconCard icon={<PhoneIcon />} title={t("values.person")} text={t("values.personText")} />
          <IconCard icon={<HomeIcon />} title={t("values.light")} text={t("values.lightText")} />
          <IconCard icon={<PinIcon />} title={t("values.near")} text={t("values.nearText")} />
        </CardGrid>
      </Band>

      <Band tone="white" labelledBy="region-title">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <BandHeading id="region-title" title={t("region.title")} intro={t("region.intro")} />
            <div className="flex flex-col gap-2">
              <h3 className="sr-only">{t("region.placesLabel")}</h3>
              <Chips items={places.map((place) => place.name)} />
            </div>
          </div>
          <RegionMap
            attribution={{
              text: t("region.mapAttribution"),
              link: t("region.mapAttributionLink"),
              newTab: common("opensInNewTab"),
            }}
          />
        </div>
        <div className="flex flex-col gap-3 border-l-4 border-secondary bg-band p-6 rounded-card">
          <h3 className="text-h3">{t("region.outsideTitle")}</h3>
          <p>{t("region.outsideText")}</p>
          {/* Register #23: one e-mail when Norra starts there, then the data go. */}
          <ComingSoonNotice part="regionForm" />
        </div>
      </Band>

      <Band tone="page" labelledBy="team-title">
        <BandHeading id="team-title" title={t("team.title")} intro={t("team.intro")} />
        <TeamCards />
      </Band>

      <Band tone="ice" labelledBy="partners-title">
        <BandHeading id="partners-title" title={t("partners.title")} intro={t("partners.intro")} />
        {/* The logo row appears once the client supplies the partners' logos (register #22). */}
        {isPlaceholder(t("partners.logo")) ? null : (
          <ul
            aria-label={t("partners.logosLabel")}
            className="grid grid-cols-2 gap-4 lg:grid-cols-4"
          >
            {(["a", "b", "c", "d"] as const).map((logo) => (
              <li
                key={logo}
                className="flex min-h-20 items-center justify-center border border-input bg-card text-sm"
              >
                {t("partners.logo")}
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-col gap-4 bg-card p-6 lg:flex-row lg:items-center lg:justify-between rounded-card">
          <p>
            <strong>{t("partners.askStrong")}</strong> {t("partners.ask")}
          </p>
          <ButtonLink href="/contact" variant="secondary" className="shrink-0">
            {t("partners.action")}
          </ButtonLink>
        </div>
      </Band>

      <Band tone="page">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {[
            {
              id: "next-help",
              title: t("next.help"),
              text: t("next.helpText"),
              href: "/hulp-vragen",
              action: t("next.helpAction"),
            },
            {
              id: "next-offer",
              title: t("next.offer"),
              text: t("next.offerText", { age: youngestAge }),
              href: "/helpen",
              action: t("next.offerAction"),
            },
          ].map((card) => (
            <section
              key={card.id}
              aria-labelledby={card.id}
              className="on-dark flex flex-col gap-3 bg-secondary p-8 text-secondary-foreground [&_a:not(.btn)]:text-secondary-foreground rounded-card"
            >
              <h2 id={card.id} className="text-h2">
                {card.title}
              </h2>
              <p>{card.text}</p>
              <p>
                <Link
                  href={card.href}
                  prefetch={false}
                  className="inline-flex min-h-12 items-center gap-2 font-semibold underline underline-offset-4"
                >
                  {card.action}
                  <ArrowRightIcon size={18} />
                </Link>
              </p>
            </section>
          ))}
        </div>

        <section aria-labelledby="company-title" className="border-t border-border pt-6">
          <h2 id="company-title" className="sr-only">
            {t("company.title")}
          </h2>
          <dl className="grid grid-cols-1 gap-4 tablet:grid-cols-2 lg:grid-cols-4">
            {companyFacts.map(([item, value]) => (
              <div key={item} className="flex flex-col gap-1">
                <dt className="text-caption">{t(`company.${item}`)}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Band>
    </main>
  );
}
