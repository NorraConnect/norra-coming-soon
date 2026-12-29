import Link from "next/link";
import { getTranslations } from "next-intl/server";

/**
 * The strip above the header: Norra is coming, and from tablet width the links
 * to helping and signing in (on a phone those are in the menu).
 */
export async function NoticeBar() {
  const t = await getTranslations("Site.comingSoon.banner");
  const site = await getTranslations("Common.site");
  return (
    <aside aria-label={t("label")} className="notice" data-print="hide">
      <div className="wrap">
        <p>
          <strong>{t("lead")}</strong> {t("text")}
        </p>
        <div className="notice-links">
          <Link href="/helpen" prefetch={false}>
            {site("help")}
          </Link>
          <Link href="/inloggen" prefetch={false}>
            {site("signIn")}
          </Link>
        </div>
      </div>
    </aside>
  );
}
