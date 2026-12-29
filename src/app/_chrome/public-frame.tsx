import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import type { NavItem } from "@/components/layout/nav-items";
import { NoticeBar } from "@/components/layout/notice-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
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
  const call = callNorra("/contact");
  const about: NavItem = { href: "/over-norra", label: t("about") };
  const main: NavItem[] = [
    { href: "/soorten-hulp", label: t("kinds") },
    { href: "/zo-werkt-het", label: t("howItWorks") },
    { href: "/veiligheid", label: t("safety") },
    { href: "/kosten", label: t("costs") },
  ];
  return (
    <>
      <NoticeBar />
      <SiteHeader
        items={[...main, about]}
        menuItems={[...main, { href: "/helpen", label: t("help") }, about]}
        action={{ href: "/hulp-vragen", label: t("helpAsk") }}
        signIn={{ href: "/inloggen", label: t("signIn") }}
        phoneNumber={call.number}
        labels={{
          home: t("homeLink"),
          mainMenu: t("mainMenu"),
          menu: t("menu"),
          openMenu: t("openMenu"),
          closeMenu: t("closeMenu"),
          callShort: t("callShort"),
          call: t("call", { number: call.number }),
        }}
      />
      {children}
      <SiteFooter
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
