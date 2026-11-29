import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { ChatIcon, MailIcon, PhoneIcon } from "@/components/icons";
import { Band, BandHeading, Eyebrow, NumberedCard } from "@/components/site/blocks";
import { companyDetails } from "@/lib/company";
import { ComingSoonTag } from "@/components/site/coming-soon-tag";

import { callNorra } from "../../_chrome/call-norra";
import { websiteRobots } from "../../_chrome/website-index";
import { ComingSoonNotice } from "../_site/coming-soon-page";

/** Page title (`Site.contact.metaTitle`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.contact");
  return { title: t("metaTitle"), robots: websiteRobots() };
}

/**
 * `/contact` (W11, INT-01): call first, then e-mail, reporting in the app,
 * the contact form and the complaints procedure (`#klachten`); public.
 */
export default async function ContactPage() {
  const t = await getTranslations("Site.contact");
  const company = companyDetails();
  const call = await callNorra("#bellen");

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <div className="bg-card">
        <div className="mx-auto flex w-full max-w-page flex-col gap-6 page-gutter py-10 lg:px-10 lg:py-16">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h1 className="text-h1">{t("title")}</h1>
          <p className="max-w-text text-intro">{t("intro")}</p>
        </div>
      </div>

      <Band tone="page" labelledBy="ways-title">
        <h2 id="ways-title" className="sr-only">
          {t("ways.label")}
        </h2>
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <li
            id="bellen"
            className="on-dark flex flex-col gap-3 bg-secondary p-6 text-secondary-foreground [&_a:not(.btn)]:text-secondary-foreground"
          >
            <PhoneIcon size={26} />
            <h3 className="text-h3">{t("ways.call")}</h3>
            <p className="text-figure text-[1.556rem]">{call.number}</p>
            <p>{t("ways.hours")}</p>
          </li>
          <li className="flex flex-col gap-3 bg-card p-6">
            <MailIcon size={26} />
            <h3 className="text-h3">{t("ways.email")}</h3>
            <a
              href={`mailto:${company.email}`}
              className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4"
            >
              {company.email}
            </a>
            <p>{t("ways.emailText")}</p>
          </li>
          <li className="flex flex-col gap-3 bg-card p-6">
            <ChatIcon size={26} />
            <h3 className="text-h3">{t("ways.appointment")}</h3>
            <p>{t("ways.appointmentText")}</p>
            <Link
              href="/inloggen"
              className="inline-flex min-h-12 items-center gap-2 font-semibold underline underline-offset-4"
            >
              {t("ways.signIn")}
              <ComingSoonTag />
            </Link>
          </li>
        </ul>
      </Band>

      <Band tone="white" labelledBy="form-title">
        <BandHeading id="form-title" title={t("form.title")} intro={t("form.intro")} />
        <p>{t("form.intro2")}</p>
        <ComingSoonNotice part="contactForm" />
      </Band>

      <Band tone="page" labelledBy="klachten-title">
        <div id="klachten" className="flex flex-col gap-8">
          <BandHeading
            id="klachten-title"
            title={t("complaints.title")}
            intro={t("complaints.intro")}
          />
          <ol className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <NumberedCard
              number={1}
              title={t("complaints.step1")}
              text={t("complaints.step1Text")}
            />
            <NumberedCard
              number={2}
              title={t("complaints.step2")}
              text={t("complaints.step2Text")}
            />
            <NumberedCard
              number={3}
              title={t("complaints.step3")}
              text={t("complaints.step3Text")}
            />
          </ol>
          <p className="max-w-text">{t("complaints.money")}</p>
          <p>
            {t("complaints.rules")}: {t("complaints.rulesPending")}
          </p>
        </div>
      </Band>

      <Band tone="white" labelledBy="address-title">
        <div className="grid grid-cols-1 gap-8 tablet:grid-cols-2">
          <div className="flex flex-col gap-1">
            <h2 id="address-title" className="text-h3">
              {t("address.postTitle")}
            </h2>
            <p>{company.postalAddress.name}</p>
            <p>{company.postalAddress.street}</p>
            <p>{company.postalAddress.postcodeCity}</p>
            <p className="text-sm text-muted-foreground">{t("address.postNote")}</p>
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="text-h3">{t("address.detailsTitle")}</h2>
            <p>{t("address.kvk", { number: company.kvk })}</p>
            <p>{t("address.vat", { number: company.vat })}</p>
          </div>
        </div>
      </Band>
    </main>
  );
}
