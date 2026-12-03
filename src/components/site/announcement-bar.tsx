import { getTranslations } from "next-intl/server";

import { companyDetails } from "@/lib/company";

/**
 * The strip above the header on every page: Norra is coming, when it goes
 * live, and who to e-mail with questions. Light lavender with dark text and a
 * softly pulsing green dot (still with reduced motion); a plain region, not a
 * pop-up, so it never covers content.
 */
export async function AnnouncementBar() {
  const t = await getTranslations("Site.comingSoon.banner");
  const { email } = companyDetails();
  return (
    <aside
      aria-label={t("label")}
      className="bg-lilac text-foreground"
      data-print="hide"
    >
      <p className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-center gap-x-2 px-4 py-2.5 text-center text-sm">
        <span className="inline-flex items-center gap-2 font-bold">
          <span aria-hidden="true" className="announce-dot" />
          {t("text")}
        </span>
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
