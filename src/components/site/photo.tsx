import { getImageProps } from "next/image";

import { assetPath } from "@/lib/asset-path";

/**
 * The website photos (15 November 2026): generated images of fictitious people
 * in a Dutch setting, supplied by the client (register #21: check the usage
 * rights before launch). JPEG, 1400 px wide, without metadata.
 */
export const PHOTOS = {
  // One photo per kind of help.
  home_help: { src: assetPath("/images/hulp-klus.jpg"), width: 1400, height: 933 },
  companionship: { src: assetPath("/images/hulp-kaarten.jpg"), width: 1400, height: 933 },
  outside_support: { src: assetPath("/images/hulp-boodschappen.jpg"), width: 1400, height: 933 },
  admin_help: { src: assetPath("/images/hulp-administratie-tafel.jpg"), width: 1400, height: 933 },
  other_help: { src: assetPath("/images/hulp-sneeuw.jpg"), width: 1400, height: 933 },
  garden: { src: assetPath("/images/hulp-tuin.jpg"), width: 1400, height: 933 },
  companionship_game: { src: assetPath("/images/gezelschap.jpg"), width: 1400, height: 1050 },
  digital_help: { src: assetPath("/images/digitaal.jpg"), width: 1400, height: 933 },
  market: { src: assetPath("/images/buitenshuis.jpg"), width: 1400, height: 1050 },
  doorstep: { src: assetPath("/images/aan-de-deur.jpg"), width: 1400, height: 933 },
  caregiver: { src: assetPath("/images/mantelzorger.jpg"), width: 1400, height: 933 },
  helper_student: { src: assetPath("/images/helpen-student.jpg"), width: 1400, height: 933 },
  helper_retired: { src: assetPath("/images/helpen-gepensioneerd.jpg"), width: 1400, height: 933 },
  /** The example profile of "Emma" on /hulp-vragen (square). */
  example_provider: { src: assetPath("/images/emma-profiel.jpg"), width: 800, height: 800 },
  /** Luuk van Bodegom on /over-norra: a real photo supplied by the client, not generated. */
  team_luuk: { src: assetPath("/images/team-luuk.jpg"), width: 392, height: 392 },
};

export type PhotoName = keyof typeof PHOTOS;

/**
 * A photo as a plain `<img>`; the size comes from the building block around it.
 * SECURITY: next/image renders `style="color:transparent"`, which a strict CSP
 * (`style-src-attr 'none'`) blocks; this uses its props without that style.
 */
export function Photo({
  name,
  alt,
  priority = false,
  className,
}: {
  name: PhotoName;
  /** Empty when the photo is decoration next to text that says the same. */
  alt: string;
  /** For the photo at the top of a page: load it at once. */
  priority?: boolean;
  /** The part that stays in view (`object-[x_y]`), and a shape or height if needed. */
  className?: string;
}) {
  const { props } = getImageProps({ ...PHOTOS[name], alt, preload: priority });
  return (
    <img
      src={props.src}
      width={props.width}
      height={props.height}
      loading={props.loading}
      decoding={props.decoding}
      fetchPriority={props.fetchPriority}
      alt={alt}
      className={className}
    />
  );
}
