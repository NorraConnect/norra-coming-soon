import { getTranslations } from "next-intl/server";

import { ButtonLink, PageHead } from "@/components/site/blocks";

import { PublicFrame } from "./_chrome/public-frame";

/** 404 page with the normal header and footer and a button back to the home page. */
export default async function NotFound() {
  const t = await getTranslations("Errors");
  return (
    <PublicFrame>
      <main id="main-content" className="flex-1">
        <PageHead title={t("notFoundTitle")} intro={t("notFoundDescription")}>
          <div className="button-row pt-2 pb-24">
            <ButtonLink href="/">{t("backHome")}</ButtonLink>
          </div>
        </PageHead>
      </main>
    </PublicFrame>
  );
}
