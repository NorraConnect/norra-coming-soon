import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { ButtonLink, Eyebrow } from "@/components/site/blocks";
import { SoftGround } from "@/components/site/soft-ground";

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
    <main id="main-content" className="flex flex-1 flex-col">
      <div className="soft-ground">
        <SoftGround />
        <div className="mx-auto flex w-full max-w-page flex-col gap-6 page-gutter pt-10 pb-28 lg:px-10 lg:pt-16 lg:pb-36">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h1 className="max-w-text text-h1">{t(`pages.${part}.title`)}</h1>
          <p className="max-w-text text-intro text-ink-soft">{t("intro")}</p>
          <p className="max-w-text">{t(`pages.${part}.text`)}</p>
        </div>
      </div>
      <div data-tone="ice" className="bg-band">
        <div className="mx-auto flex w-full max-w-page flex-col gap-6 page-gutter py-16 lg:px-10 lg:py-[104px]">
          <h2 className="text-h2">{t("meanwhile")}</h2>
          <p className="max-w-text">{t("meanwhileText")}</p>
          <ul className="grid grid-cols-1 gap-3 tablet:grid-cols-2 lg:grid-cols-4">
            {INFO_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-14 items-center bg-card px-5 font-semibold underline underline-offset-4 rounded-card"
                >
                  {t(`links.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            <ButtonLink href="/" variant="secondary">
              {t("backHome")}
            </ButtonLink>
          </p>
        </div>
      </div>
    </main>
  );
}

/** A "binnenkort" block in place of a form that needs the platform (contact, region interest). */
export async function ComingSoonNotice({ part }: { part: "contactForm" | "regionForm" }) {
  const t = await getTranslations("Site.comingSoon");
  return (
    <div className="flex max-w-text flex-col gap-2 bg-surface-subtle p-6 rounded-card">
      <p className="text-h3">{t(`${part}.title`)}</p>
      <p>{t(`${part}.text`)}</p>
    </div>
  );
}
