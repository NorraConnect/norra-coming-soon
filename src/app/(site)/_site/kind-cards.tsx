import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { ArrowRightIcon } from "@/components/icons";
import { Photo, type PhotoName } from "@/components/site/photo";
import { cn } from "@/lib/utils";
import { kindSlugFor, kindsOfHelp, type KindCode } from "@/modules/site";

const PHOTO_OF: Readonly<Record<KindCode, PhotoName>> = {
  home_help: "home_help",
  companionship: "companionship",
  outside_support: "outside_support",
  digital_help: "digital_help",
  admin_help: "admin_help",
  other: "other_help",
};

/**
 * The six kinds of help as large rounded blocks in their service colour (V2):
 * the name, a short story of three sentences and "Bekijk" on top, the photo at
 * the bottom. The whole block is one link to `/soorten-hulp/[soort]`. `full`
 * adds the minimum age (W7).
 */
export async function KindCards({
  variant = "compact",
  headingLevel = 3,
}: {
  /** `full`: with the minimum age or "Norra keurt eerst goed" (W7). */
  variant?: "compact" | "full";
  headingLevel?: 2 | 3;
}) {
  const t = await getTranslations("Site.shared");
  const kinds = await kindsOfHelp();
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className="grid grid-cols-1 gap-5 tablet:grid-cols-2 lg:grid-cols-3">
      {kinds.map((kind) => {
        const code = kind.code as KindCode;
        return (
          <li key={code} data-dienst={code} className="flex">
            <Link
              href={`/soorten-hulp/${kindSlugFor(code)}`}
              prefetch={false}
              className="group flex w-full flex-col overflow-hidden rounded-card bg-dienst-solid text-dienst-on no-underline outline-offset-4 transition-[filter] hover:brightness-[1.06]"
            >
              <span className="flex flex-1 flex-col gap-3 p-6 lg:p-7">
                <Heading className="text-[1.444rem] leading-tight font-extrabold tracking-[-0.02em] underline-offset-4 group-hover:underline">
                  {t(`kinds.${code}.name`)}
                </Heading>
                <span className="leading-relaxed">{t(`kinds.${code}.story`)}</span>
                <span className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2 font-bold">
                  {variant === "full" ? (
                    <span className="text-sm font-semibold">
                      {kind.requiresSupportReview
                        ? t("kindsMeta.reviewFirst")
                        : t("kindsMeta.fromAge", { age: kind.minProviderAge })}
                    </span>
                  ) : null}
                  <span className="inline-flex items-center gap-2">
                    {t("kindsMeta.view")}
                    <ArrowRightIcon
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </span>
              </span>
              <span className={cn("mx-4 mb-4 block aspect-[2/1] overflow-hidden rounded-card tablet:aspect-[16/10]")}>
                <Photo
                  name={PHOTO_OF[code]}
                  alt=""
                  sizes="(min-width: 1024px) 360px, (min-width: 600px) 45vw, 100vw"
                />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
