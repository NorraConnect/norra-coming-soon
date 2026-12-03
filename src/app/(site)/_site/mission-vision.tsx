import { getTranslations } from "next-intl/server";

/**
 * The mission and vision of Norra as two full-width rows (feedback Luuk,
 * 3 December): from 768 px the title on the left and the text on the right.
 * On the home page ("Over ons") and at the top of /over-norra. One source (`Site.home.about`), so both pages
 * always say the same; the texts are placeholders until the client supplies
 * them (register #163).
 */
export async function MissionVision({ surface = "band" }: { surface?: "band" | "card" }) {
  const t = await getTranslations("Site.home.about");
  const rowClass = `grid grid-cols-1 gap-2.5 rounded-card p-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-x-10 lg:p-8 ${surface === "band" ? "bg-band" : "bg-card"}`;
  return (
    <div className="flex flex-col gap-4">
      <div className={rowClass}>
        <h3 className="text-h3">{t("mission")}</h3>
        <p className="max-w-[46em]">{t("missionText")}</p>
      </div>
      <div className={rowClass}>
        <h3 className="text-h3">{t("vision")}</h3>
        <p className="max-w-[46em] whitespace-pre-line">{t("visionText")}</p>
      </div>
    </div>
  );
}
