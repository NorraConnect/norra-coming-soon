import { getTranslations } from "next-intl/server";

import type { Question } from "@/components/site/blocks";
import type { allMessages } from "@/i18n/messages";
import { cancellationHours, feePercentages, hourlyBand, isPlaceholder } from "@/modules/site";

/** A question of the central list in messages/site/faq.json. */
export type FaqKey = keyof (typeof allMessages)["Site"]["faq"]["items"];

/**
 * Questions from the one central list (W10), with the real price band and
 * cancellation hours filled in, so every page answers the same way.
 */
export async function siteQuestions(keys: readonly FaqKey[]): Promise<Question[]> {
  const t = await getTranslations("Site.faq.items");
  const [band, hours, fee] = await Promise.all([
    hourlyBand(),
    cancellationHours(),
    feePercentages(),
  ]);
  const values = { min: band.min, max: band.max, fee: fee.requester, ...hours };
  // An answer that is still "[Tekst volgt]" is left out until the client supplies it (register #27).
  return keys
    .map((key) => ({ question: t(`${key}.q`), answer: t(`${key}.a`, values) }))
    .filter((item) => !isPlaceholder(item.answer));
}
