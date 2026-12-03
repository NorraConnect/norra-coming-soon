import { getImageProps } from "next/image";

import { assetPath } from "@/lib/asset-path";
import { cn } from "@/lib/utils";

/**
 * The website photos (15 November 2026): generated images of fictitious people
 * in a Dutch setting, supplied by the client (register #21: check the usage
 * rights before launch). JPEG, 1400 px wide, without metadata.
 */
export const PHOTOS = {
  // The kinds of help (feedback Luuk, 3 December): new photos per kind.
  home_help: { src: assetPath("/images/hulp-klus.jpg"), width: 1400, height: 933 },
  companionship: { src: assetPath("/images/hulp-kaarten.jpg"), width: 1400, height: 933 },
  outside_support: { src: assetPath("/images/hulp-boodschappen.jpg"), width: 1400, height: 933 },
  digital_help: { src: assetPath("/images/hulp-tablet.jpg"), width: 1400, height: 933 },
  admin_help: { src: assetPath("/images/hulp-administratie-tafel.jpg"), width: 1400, height: 933 },
  other_help: { src: assetPath("/images/hulp-sneeuw.jpg"), width: 1400, height: 933 },
  garden: { src: assetPath("/images/hulp-tuin.jpg"), width: 1400, height: 933 },
  // The example stories and "Waarom Norra?" keep the photos that match their text.
  story_companionship: { src: assetPath("/images/gezelschap.jpg"), width: 1400, height: 1050 },
  story_digital: { src: assetPath("/images/digitaal.jpg"), width: 1400, height: 933 },
  story_outside: { src: assetPath("/images/buitenshuis.jpg"), width: 1400, height: 1050 },
  doorstep: { src: assetPath("/images/aan-de-deur.jpg"), width: 1400, height: 933 },
  caregiver: { src: assetPath("/images/mantelzorger.jpg"), width: 1400, height: 933 },
  helper_student: { src: assetPath("/images/helpen-student.jpg"), width: 1400, height: 933 },
  helper_retired: { src: assetPath("/images/helpen-gepensioneerd.jpg"), width: 1400, height: 933 },
  /** The example profile of "Emma" on /hulp-vragen (square). */
  example_provider: { src: assetPath("/images/emma-profiel.jpg"), width: 800, height: 800 },
  /** Luuk van Bodegom on /over-norra: a real photo supplied by the client, not generated. */
  team_luuk: { src: assetPath("/images/team-luuk.jpg"), width: 200, height: 200 },
};

export type PhotoName = keyof typeof PHOTOS;

/**
 * A responsive, optimised photo (next/image's srcset) as a plain `<img>`.
 * SECURITY: next/image renders `style="color:transparent"`, which the CSP
 * (`style-src-attr 'none'`, ADR-024) blocks; this keeps the srcset without it.
 */
export function Photo({
  name,
  alt,
  sizes,
  priority = false,
  className,
}: {
  name: PhotoName;
  /** Empty when the photo is decoration next to text that says the same. */
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const photo = PHOTOS[name];
  const { props } = getImageProps({
    src: photo.src,
    width: photo.width,
    height: photo.height,
    alt,
    sizes,
    preload: priority,
    quality: 75,
  });
  return (
    // eslint-disable-next-line @next/next/no-img-element -- next/image would add an inline style the CSP blocks
    <img
      src={props.src}
      srcSet={props.srcSet}
      sizes={props.sizes}
      width={props.width}
      height={props.height}
      loading={props.loading}
      decoding={props.decoding}
      fetchPriority={props.fetchPriority}
      alt={alt}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
