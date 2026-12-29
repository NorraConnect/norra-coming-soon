import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { KindDrawing, PencilFilter } from "@/components/icons/kind-drawings";
import { Photo } from "@/components/site/photo";
import { cn } from "@/lib/utils";
import { kindSlugFor, kindsOfHelp, type KindCode } from "@/modules/site";

import { KIND_PHOTO } from "./kind-photos";

/** The text of one card. */
export interface KindCardText {
  readonly code: KindCode;
  readonly title: string;
  readonly text: string;
}

/**
 * The kinds of help as white cards with a small drawing; the whole card is a
 * link. `tall` puts the drawing above the text, for longer texts.
 */
export function KindDrawingCards({
  kinds,
  tall = false,
}: {
  kinds: readonly KindCardText[];
  tall?: boolean;
}) {
  return (
    <div className="cards">
      <PencilFilter />
      {kinds.map((kind) => (
        <Link
          key={kind.code}
          href={`/soorten-hulp/${kindSlugFor(kind.code)}`}
          prefetch={false}
          className={cn("card", tall && "card-tall")}
        >
          <KindDrawing code={kind.code} />
          <span className="flow">
            <h3>{kind.title}</h3>
            <span>{kind.text}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

/** The kinds of help with a photo and the minimum age, on `/soorten-hulp` (W7). */
export async function KindPhotoCards() {
  const t = await getTranslations("Site.shared");
  const kinds = await kindsOfHelp();
  return (
    <div className="kind-cards">
      {kinds.map((kind) => {
        const code = kind.code as KindCode;
        const photo = KIND_PHOTO[code];
        return (
          <Link
            key={code}
            href={`/soorten-hulp/${kindSlugFor(code)}`}
            prefetch={false}
            className="card"
          >
            <Photo name={photo.name} alt="" className={photo.inCard} />
            <span className="flow">
              <h2 className="text-[27px] tracking-[-0.015em]">{t(`kinds.${code}.name`)}</h2>
              <span>{t(`kinds.${code}.story`)}</span>
            </span>
            <span className="tag mt-auto">
              {kind.requiresSupportReview
                ? t("kindsMeta.reviewFirst")
                : t("kindsMeta.fromAge", { age: kind.minProviderAge })}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
