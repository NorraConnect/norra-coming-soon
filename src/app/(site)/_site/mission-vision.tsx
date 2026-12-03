import { getTranslations } from "next-intl/server";

import { CardGrid } from "@/components/site/blocks";

/**
 * The mission and vision of Norra as two cards, on the home page ("Over ons")
 * and at the top of /over-norra. One source (`Site.home.about`), so both pages
 * always say the same; the texts are placeholders until the client supplies
 * them (register #163).
 */
export async function MissionVision({ surface = "band" }: { surface?: "band" | "card" }) {
  const t = await getTranslations("Site.home.about");
  const cardClass = `flex flex-col gap-2 rounded-card p-6 lg:p-8 ${surface === "band" ? "bg-band" : "bg-card"}`;
  return (
    <CardGrid columns={2}>
      <div className={cardClass}>
        <h3 className="text-h3">{t("mission")}</h3>
        <p>{t("missionText")}</p>
      </div>
      <div className={cardClass}>
        <h3 className="text-h3">{t("vision")}</h3>
        <p className="whitespace-pre-line">{t("visionText")}</p>
      </div>
    </CardGrid>
  );
}
