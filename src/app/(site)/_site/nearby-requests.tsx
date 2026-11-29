import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { Band, BandHeading, ButtonLink } from "@/components/site/blocks";
import { ComingSoonTag } from "@/components/site/coming-soon-tag";
import { feePercentages, hourlyBand } from "@/modules/site";

/**
 * "Hulpvragen in de buurt" on the website (W1, W4). On the platform this shows
 * the newest open help requests; this website has none yet, so it says when
 * they will appear.
 *
 * `invite` adds a block for would-be providers (home page): what they can
 * earn, from the same price band and fee as the platform.
 */
export async function NearbyRequests({
  tone = "white",
  invite = false,
}: {
  tone?: "white" | "ice" | "page";
  invite?: boolean;
}) {
  const t = await getTranslations("Site.shared.nearby");
  const shared = await getTranslations("Site.shared");
  const soon = await getTranslations("Site.comingSoon.pages.nearby");
  const [band, fee] = await Promise.all([hourlyBand(), feePercentages()]);
  return (
    <Band tone={tone} labelledBy="nearby-title">
      <BandHeading id="nearby-title" title={t("title")} intro={soon("text")} />
      {invite ? (
        <section
          aria-labelledby="nearby-invite-title"
          className="on-dark flex flex-col gap-5 bg-secondary p-6 text-secondary-foreground lg:flex-row lg:items-center lg:justify-between lg:p-8"
        >
          <div className="flex max-w-text flex-col gap-2">
            <h3 id="nearby-invite-title" className="text-h3">
              {t("inviteTitle")}
            </h3>
            <p>{t("inviteText", { min: band.min, max: band.max, fee: fee.provider })}</p>
          </div>
          <ButtonLink
            href="/registreren/helpen?via=website_home"
            size="large"
            variant="outline"
            className="shrink-0 border-card bg-card text-foreground hover:bg-surface-subtle"
          >
            {shared("cta.offerHelp")}
          </ButtonLink>
        </section>
      ) : null}
      <p>
        <Link
          href="/hulpvragen"
          className="inline-flex min-h-12 items-center gap-2 font-semibold underline underline-offset-4"
        >
          {t("all")}
          <ComingSoonTag />
        </Link>
      </p>
    </Band>
  );
}
