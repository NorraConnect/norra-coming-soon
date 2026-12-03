import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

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
 * the name and a short story of three sentences on top, a small arrow in the
 * corner, the photo at the bottom. The whole block is one link to `/soorten-hulp/[soort]`. `full`
 * adds the minimum age (W7).
 */
/** One kind of help as a rendered card, plus what the carousel needs to name it. */
export interface KindCardItem {
  readonly code: KindCode;
  readonly name: string;
  readonly card: ReactNode;
}

/**
 * The six cards as separate items, for the grid below or the endless row on
 * the home page (`KindsDeck`).
 */
export async function kindCardItems({
  variant = "compact",
  headingLevel = 3,
}: {
  /** `full`: with the minimum age or "Norra keurt eerst goed" (W7). */
  variant?: "compact" | "full";
  headingLevel?: 2 | 3;
} = {}): Promise<KindCardItem[]> {
  const t = await getTranslations("Site.shared");
  const kinds = await kindsOfHelp();
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return kinds.map((kind) => {
    const code = kind.code as KindCode;
    const name = t(`kinds.${code}.name`);
    return {
      code,
      name,
      card: (
        <Link
          href={`/soorten-hulp/${kindSlugFor(code)}`}
          prefetch={false}
          draggable={false}
          className="group relative flex w-full flex-col overflow-hidden rounded-card bg-dienst-solid text-dienst-on no-underline outline-offset-4 transition-[filter] hover:brightness-[1.06]"
        >
          {/* A small arrow in the corner shows the block is a link, without a "Bekijk" row. */}
          <span
            aria-hidden="true"
            className="absolute top-5 right-5 flex size-9 items-center justify-center rounded-full bg-white/20 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 lg:top-6 lg:right-6"
          >
            <ArrowRightIcon size={18} className="-rotate-45" />
          </span>
          <span className="flex flex-1 flex-col gap-3 p-6 lg:p-7">
            <Heading className="pr-12 text-[1.444rem] leading-tight font-extrabold tracking-[-0.02em] underline-offset-4 group-hover:underline">
              {name}
            </Heading>
            <span className="leading-relaxed">{t(`kinds.${code}.story`)}</span>
            {variant === "full" ? (
              <span className="mt-auto pt-1 text-sm font-semibold">
                {kind.requiresSupportReview
                  ? t("kindsMeta.reviewFirst")
                  : t("kindsMeta.fromAge", { age: kind.minProviderAge })}
              </span>
            ) : null}
          </span>
          <span className={cn("mx-4 mb-4 block aspect-[2/1] overflow-hidden rounded-card tablet:aspect-[16/10]")}>
            <Photo
              name={PHOTO_OF[code]}
              alt=""
              sizes="(min-width: 1024px) 360px, (min-width: 600px) 45vw, 100vw"
            />
          </span>
        </Link>
      ),
    };
  });
}

/** The six kinds of help as a grid of cards (W3, W7). */
export async function KindCards({
  variant = "compact",
  headingLevel = 3,
}: {
  /** `full`: with the minimum age or "Norra keurt eerst goed" (W7). */
  variant?: "compact" | "full";
  headingLevel?: 2 | 3;
}) {
  const items = await kindCardItems({ variant, headingLevel });
  return (
    <ul className="grid grid-cols-1 gap-5 tablet:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.code} data-dienst={item.code} className="flex">
          {item.card}
        </li>
      ))}
    </ul>
  );
}
