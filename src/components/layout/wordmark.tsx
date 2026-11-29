import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * The "norra" wordmark in its block, the link to the own home page. The block
 * colour shows the role (norra-design board 4): night blue for visitors and
 * requesters, light coral for providers.
 */
export function Wordmark({
  href,
  label,
  tone = "navy",
  className,
}: {
  href: string;
  /** Accessible name of the link, e.g. "Norra, naar uw overzicht". */
  label: string;
  tone?: "navy" | "coral";
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={cn(
        "flex min-h-[3.889rem] shrink-0 items-center px-5 font-display text-[1.556rem] leading-none font-bold tracking-[-0.04em] no-underline tablet:min-h-[4.444rem] tablet:px-6 tablet:text-[1.778rem]",
        tone === "navy"
          ? "on-dark bg-secondary text-secondary-foreground"
          : "bg-accent text-accent-foreground",
        className,
      )}
    >
      norra
    </Link>
  );
}
