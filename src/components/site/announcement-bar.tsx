import { getTranslations } from "next-intl/server";

import { companyDetails } from "@/lib/company";

/**
 * The strip above the header on every page: Norra is coming, when it goes
 * live, and who to e-mail with questions. Deep violet with white text
 * (12.5:1); a plain region, not a pop-up, so it never covers content.
 */
export async function AnnouncementBar() {
  const t = await getTranslations("Site.comingSoon.banner");
  const { email } = companyDetails();
  return (
    <aside
      aria-label={t("label")}
      className="on-dark bg-violet-deep text-white [&_a:not(.btn)]:text-white"
      data-print="hide"
    >
      <p className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-center gap-x-2 px-4 py-2.5 text-center text-sm">
        <span className="font-bold">{t("text")}</span>
        <span>
          {t("question")}{" "}
          <a href={`mailto:${email}`} className="font-semibold underline underline-offset-4">
            {email}
          </a>
        </span>
      </p>
    </aside>
  );
}
