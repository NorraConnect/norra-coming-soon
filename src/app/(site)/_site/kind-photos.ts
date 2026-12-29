import type { PhotoName } from "@/components/site/photo";
import type { KindCode } from "@/modules/site";

/**
 * The photo per kind of help, with the part that stays in view (the faces) in
 * a wide card and in the tall top of its own page.
 */
export const KIND_PHOTO: Readonly<
  Record<KindCode, { readonly name: PhotoName; readonly inCard: string; readonly inHero: string }>
> = {
  home_help: { name: "home_help", inCard: "object-[50%_40%]", inHero: "object-[50%_40%]" },
  companionship: { name: "companionship", inCard: "object-[50%_45%]", inHero: "object-[60%_40%]" },
  outside_support: {
    name: "outside_support",
    inCard: "object-[50%_15%]",
    inHero: "object-[48%_15%]",
  },
  digital_help: { name: "digital_help", inCard: "object-[50%_40%]", inHero: "object-[58%_40%]" },
  admin_help: { name: "admin_help", inCard: "object-[50%_40%]", inHero: "object-[60%_40%]" },
  other: { name: "other_help", inCard: "object-[50%_20%]", inHero: "object-[62%_30%]" },
};
