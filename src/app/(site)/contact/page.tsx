import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import {
  CallPanel,
  PanelSection,
  Section,
  SectionHead,
  Steps,
  TextLink,
  emphasis,
} from "@/components/site/blocks";
import { companyDetails } from "@/lib/company";

import { callNorra } from "../../_chrome/call-norra";
import { websiteRobots } from "../../_chrome/website-index";

/** Page title (`Site.contact.metaTitle`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.contact");
  return { title: t("metaTitle"), robots: websiteRobots() };
}

/**
 * `/contact` (W11, INT-01): call first, then e-mail, reporting in the app,
 * the contact form and how to report a complaint (`#klachten`); public.
 */
export default async function ContactPage() {
  const t = await getTranslations("Site.contact");
  const soon = await getTranslations("Site.comingSoon");
  const company = companyDetails();
  return (
    <main id="main-content" className="flex-1">
      <div className="pt-4">
        <CallPanel
          id="bellen"
          labelledBy="contact-title"
          photoAlt={t("photoAlt")}
          call={callNorra("#bellen")}
          heading={
            <h1 id="contact-title" className="h1-small">
              {t.rich("title", emphasis)}
            </h1>
          }
          after={t("ways.hours")}
        >
          <p>{t("intro")}</p>
        </CallPanel>
      </div>

      <Section labelledBy="ways-title">
        <SectionHead id="ways-title" title={t.rich("ways.title", emphasis)} />
        <div className="grid-list cols-3 keep-3">
          <div className="gap-2">
            <h3>{t("ways.email")}</h3>
            <TextLink href={`mailto:${company.email}`}>{company.email}</TextLink>
            <p>{t("ways.emailText")}</p>
          </div>
          <div className="gap-2">
            <h3>{t("ways.appointment")}</h3>
            <p>{t("ways.appointmentText")}</p>
            <TextLink href="/inloggen">{t("ways.signIn")}</TextLink>
          </div>
          <div className="gap-2">
            <h3>{t("form.title")}</h3>
            <p>{t("form.text")}</p>
            <p>{soon("contactForm")}</p>
          </div>
        </div>
      </Section>

      <PanelSection id="klachten" labelledBy="complaints-title">
        <SectionHead
          id="complaints-title"
          title={t.rich("complaints.title", emphasis)}
          intro={t("complaints.intro")}
        />
        <Steps
          columns={2}
          steps={[
            { title: t("complaints.step1"), text: t("complaints.step1Text") },
            { title: t("complaints.step2"), text: t("complaints.step2Text") },
          ]}
        />
        <p>{t("complaints.money")}</p>
      </PanelSection>

      <div className="section">
        <div className="wrap grid-list cols-2">
          <section aria-labelledby="address-title" className="flow gap-2">
            <h2 id="address-title" className="h2-small">
              {t("address.postTitle")}
            </h2>
            <p>
              {company.postalAddress.name}
              <br />
              {company.postalAddress.street}
              <br />
              {company.postalAddress.postcodeCity}
            </p>
            <p>{t("address.postNote")}</p>
          </section>
          <section aria-labelledby="details-title" className="flow gap-2">
            <h2 id="details-title" className="h2-small">
              {t("address.detailsTitle")}
            </h2>
            <p>
              {t("address.kvk", { number: company.kvk })}
              <br />
              {t("address.vat", { number: company.vat })}
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
