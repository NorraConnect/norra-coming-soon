import { getTranslations } from "next-intl/server";

import { Photo } from "@/components/site/photo";
import { isPlaceholder } from "@/modules/site";

/**
 * "Wie zit er achter Norra?" on /over-norra: one person with photo, name and
 * role (feedback 29 November 2026; the home page no longer shows the team).
 * The role stays hidden until the client supplies it (register #22).
 */
export async function TeamCards() {
  const t = await getTranslations("Site.about.team");
  const role = t("role");
  return (
    <div className="flex items-center gap-5 bg-card p-5 lg:max-w-[30rem] rounded-card">
      <span className="block size-24 shrink-0 overflow-hidden rounded-full">
        <Photo name="team_luuk" alt={t("photoAlt")} sizes="96px" />
      </span>
      <span className="flex flex-col gap-1">
        <span className="text-h3">{t("name")}</span>
        {isPlaceholder(role) ? null : <span className="text-muted-foreground">{role}</span>}
      </span>
    </div>
  );
}
