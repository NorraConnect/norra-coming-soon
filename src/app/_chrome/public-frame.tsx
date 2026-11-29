import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooterLarge } from "@/components/site/site-footer-large";
import type { NavItem } from "@/components/layout/nav-items";
import { companyDetails } from "@/lib/company";

import { callNorra } from "./call-norra";

/**
 * The website header and footer around the public pages. There are no
 * accounts on this website, so nobody is ever signed in.
 */
export async function PublicFrame({ children }: { children: ReactNode }) {
  const t = await getTranslations("Common.site");
  const site = await getTranslations("Site.shared");
  const docs = await getTranslations("Common.footer");
  const call = await callNorra("/contact");
  const items: NavItem[] = [
    // Feedback 28 November: "Hulp vragen" and "Helpen" first, then caregivers; "Over ons" in the menu.
    { href: "/hulp-vragen", label: t("helpAsk"), icon: "chat" },
    { href: "/helpen", label: t("help"), icon: "person" },
    // Caregivers get their own way in (website review 15 November); an anchor, so never "active".
    { href: "/hulp-vragen#mantelzorger", label: t("caregivers"), icon: "overview" },
    { href: "/zo-werkt-het", label: t("howItWorks"), icon: "list" },
    { href: "/veiligheid", label: t("safety"), icon: "home" },
    { href: "/kosten", label: t("costs"), icon: "euro" },
    { href: "/over-norra", label: t("about"), icon: "phone" },
  ];
  return (
    <>
      <SiteHeader
        items={items}
        menuLabel={t("menu")}
        call={call}
        signedIn={null}
        signInLabel={t("signIn")}
        openMenuLabel={t("openMenu")}
        closeMenuLabel={t("closeMenu")}
        homeLabel={t("homeLink")}
      />
      {children}
      <SiteFooterLarge
        tagline={site("tagline")}
        call={call}
        email={companyDetails().email}
        columns={[
          {
            title: site("footer.help"),
            links: [
              { href: "/hulp-vragen", label: site("footer.helpAsk") },
              { href: "/soorten-hulp", label: site("footer.kinds") },
              { href: "/hulpvragen", label: site("footer.nearby") },
              { href: "/kosten", label: site("footer.costs") },
            ],
          },
          {
            title: site("footer.offer"),
            links: [
              { href: "/helpen", label: site("footer.offerHelp") },
              { href: "/helpen#screening", label: site("footer.screening") },
              { href: "/veiligheid", label: site("footer.safety") },
            ],
          },
          {
            title: site("footer.norra"),
            links: [
              { href: "/over-norra", label: site("footer.about") },
              { href: "/veelgestelde-vragen", label: site("footer.faq") },
              { href: "/contact", label: site("footer.contact") },
            ],
          },
        ]}
        documents={[
          { href: "/voorwaarden", label: docs("terms") },
          { href: "/privacy", label: docs("privacy") },
          { href: "/gedragsregels", label: docs("conduct") },
          { href: "/toegankelijkheid", label: docs("accessibility") },
        ]}
        documentsLabel={site("documents")}
        pilot={site("pilot")}
      />
    </>
  );
}
