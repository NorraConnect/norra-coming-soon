import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { ArrowRightIcon } from "@/components/icons";
import { Chips } from "@/components/site/blocks";
import { Photo, type PhotoName } from "@/components/site/photo";
import { allMessages } from "@/i18n/messages";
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
 * The six kinds of help as cards in their service colour (W1, W3, W7): photo,
 * name, short text, chips, the minimum age and "Bekijk". The whole card is
 * one link to `/soorten-hulp/[soort]`.
 */
export async function KindCards({
  variant = "compact",
  headingLevel = 3,
}: {
  /** `full`: with the short text and the minimum age (W7). */
  variant?: "compact" | "full";
  headingLevel?: 2 | 3;
}) {
  const t = await getTranslations("Site.shared");
  const kinds = await kindsOfHelp();
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className="grid grid-cols-1 gap-4 tablet:grid-cols-2 lg:grid-cols-3">
      {kinds.map((kind) => {
        const code = kind.code as KindCode;
        const photo = PHOTO_OF[code];
        // The chips are a list; next-intl only types single texts, so read the typed messages.
        const chips: string[] = Object.values(allMessages.Site.shared.kinds[code].chips);
        return (
          <li key={code} data-dienst={code} className="flex">
            <Link
              href={`/soorten-hulp/${kindSlugFor(code)}`}
              prefetch={false}
              className="group flex w-full flex-col bg-dienst-bg no-underline outline-offset-4 hover:brightness-[1.03]"
            >
              <span className="block aspect-[16/9] overflow-hidden border-b-8 border-dienst-accent">
                <Photo
                  name={photo}
                  alt=""
                  sizes="(min-width: 1024px) 380px, (min-width: 600px) 50vw, 100vw"
                />
              </span>
              <span className="flex flex-1 flex-col gap-3 p-5">
                <Heading className="text-h3 underline-offset-4 group-hover:underline">
                  {t(`kinds.${code}.name`)}
                </Heading>
                {variant === "full" ? <span>{t(`kinds.${code}.short`)}</span> : null}
                {chips.length > 0 ? <Chips items={chips} /> : null}
                <span
                  className={cn(
                    "mt-auto flex items-center justify-between gap-3 pt-2 font-semibold",
                  )}
                >
                  {variant === "full" ? (
                    <span className="text-sm font-normal">
                      {kind.requiresSupportReview
                        ? t("kindsMeta.reviewFirst")
                        : t("kindsMeta.fromAge", { age: kind.minProviderAge })}
                    </span>
                  ) : null}
                  <span className="inline-flex items-center gap-2">
                    {t("kindsMeta.view")}
                    <ArrowRightIcon size={18} />
                  </span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
