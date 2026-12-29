import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { ChevronRightIcon } from "@/components/icons";
import {
  ButtonLink,
  PageHead,
  PanelSection,
  SectionHead,
  emphasis,
} from "@/components/site/blocks";

import { websiteRobots } from "../../_chrome/website-index";

/** The parts of Norra that need an account, each with its own text in `Site.comingSoon.pages`. */
export type ComingSoonPart = "signIn" | "findHelp" | "offerHelp" | "nearby";

/** Page title of a "binnenkort" page. */
export async function comingSoonMetadata(part: ComingSoonPart): Promise<Metadata> {
  const t = await getTranslations("Site.comingSoon.pages");
  return { title: t(`${part}.metaTitle`), robots: websiteRobots() };
}

const INFO_LINKS = [
  { href: "/zo-werkt-het", key: "howItWorks" },
  { href: "/veiligheid", key: "safety" },
  { href: "/kosten", key: "costs" },
  { href: "/veelgestelde-vragen", key: "faq" },
] as const;

/**
 * The page behind every sign-in and registration link while Norra is not live:
 * what will be possible here, and where to read more now. No form, nothing to
 * fill in (this website has no accounts and stores nothing).
 */
export async function ComingSoonPage({ part }: { part: ComingSoonPart }) {
  const t = await getTranslations("Site.comingSoon");
  return (
    <main id="main-content" className="flex-1">
      <PageHead title={t.rich(`pages.${part}.title`, emphasis)} intro={t("intro")}>
        <p>{t(`pages.${part}.text`)}</p>
        <div className="button-row pt-2">
          <ButtonLink href="/">{t("backHome")}</ButtonLink>
        </div>
      </PageHead>
      <PanelSection labelledBy="meanwhile-title" className="pt-[clamp(48px,5vw,72px)] pb-[clamp(72px,7vw,98px)]">
        <SectionHead
          id="meanwhile-title"
          title={t.rich("meanwhile", emphasis)}
          intro={t("meanwhileText")}
        />
        <div className="cards cards-4">
          {INFO_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="card card-arrow">
              <h3>{t(`links.${link.key}`)}</h3>
              <ChevronRightIcon />
            </Link>
          ))}
        </div>
      </PanelSection>
    </main>
  );
}
