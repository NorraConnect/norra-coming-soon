import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";

/**
 * The small "Binnenkort" label next to a button or link that will need an
 * account. Night blue with a white label, like the neutral statuses of the
 * design system (never coral, which means "do this").
 */
export function ComingSoonTag({ className }: { className?: string }) {
  const t = useTranslations("Site.comingSoon");
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-tag border-2 border-current px-1.5 py-px text-sm leading-tight font-semibold whitespace-nowrap",
        className,
      )}
    >
      {t("tag")}
    </span>
  );
}
