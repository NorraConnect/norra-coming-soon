"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { CloseIcon, MenuIcon, PersonIcon, PhoneIcon } from "@/components/icons";
import { ComingSoonTag } from "@/components/site/coming-soon-tag";
import { cn } from "@/lib/utils";

import { isActive, type CallNorra, type NavItem } from "./nav-items";
import { Wordmark } from "./wordmark";

export interface SiteHeaderProps {
  readonly items: readonly NavItem[];
  readonly menuLabel: string;
  readonly call: CallNorra;
  /** Signed in: "Ingelogd als Eva" and a link to the own overview instead of Inloggen. */
  readonly signedIn: {
    readonly name: string;
    readonly label: string;
    readonly home: string;
    readonly homeLabel: string;
  } | null;
  readonly signInLabel: string;
  readonly openMenuLabel: string;
  readonly closeMenuLabel: string;
  readonly homeLabel: string;
}

/**
 * Header of the public website (norra-design board 4 and W1): wordmark, seven
 * menu items, "Bel Norra" with the number, and Inloggen. Below 1536 px the
 * menu has its own row (seven items do not fit next to the rest at 1280 px).
 * Phone: "Bel" and "Menu"; the menu opens as a full screen
 * (a `<details>` element, no modal, works without JavaScript).
 */
export function SiteHeader(props: SiteHeaderProps) {
  const pathname = usePathname();
  const account = props.signedIn ? (
    <Link
      href={props.signedIn.home}
      className="inline-flex min-h-12 items-center gap-2 font-semibold underline underline-offset-4"
    >
      <PersonIcon size={20} />
      {props.signedIn.homeLabel}
    </Link>
  ) : (
    <Link
      href="/inloggen"
      className="inline-flex min-h-12 items-center gap-2 rounded-control border-2 border-foreground px-4 font-semibold whitespace-nowrap no-underline hover:bg-muted"
    >
      <PersonIcon size={20} />
      {props.signInLabel}
      <ComingSoonTag />
    </Link>
  );

  const menu = (orientation: "row" | "grid" | "column") => (
    <ul
      className={cn(
        orientation === "row" && "flex items-stretch px-2 xl:gap-1 xl:px-4",
        orientation === "grid" && "grid auto-cols-fr grid-flow-col",
        orientation === "column" && "flex flex-col",
      )}
    >
      {props.items.map((item) => {
        const active = isActive(item, pathname);
        return (
          <li key={item.href} className="flex">
            <Link
              href={item.href}
              // The information pages are rarely the next click; no prefetch on every page view.
              prefetch={false}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex w-full items-center [hyphens:none] whitespace-nowrap no-underline hover:underline",
                orientation === "row" && "border-b-4 px-2.5 pt-1 xl:px-3",
                orientation === "grid" &&
                  "min-h-[3.556rem] justify-center border-b-4 px-2 text-center",
                orientation === "column" &&
                  "min-h-[3.556rem] border-l-4 px-5 text-[1.167rem] font-semibold",
                active ? "border-primary font-semibold" : "border-transparent",
                active && orientation !== "row" && "bg-muted",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <header className="relative border-b border-border bg-card">
      <div className="flex items-stretch justify-between">
        <div className="flex items-stretch">
          <Wordmark href="/" label={props.homeLabel} />
          <nav aria-label={props.menuLabel} className="hidden 2xl:flex">
            {menu("row")}
          </nav>
        </div>
        <div className="hidden items-center gap-4 px-4 whitespace-nowrap tablet:flex xl:px-6">
          <a
            href={props.call.href}
            className="inline-flex min-h-12 items-center gap-2 font-semibold no-underline hover:underline"
          >
            <PhoneIcon size={20} />
            <span>
              {props.call.label}{" "}
              <span className="hidden underline underline-offset-4 2xl:inline">
                {props.call.number}
              </span>
            </span>
          </a>
          {account}
        </div>
        {/* Phone: call and the full-screen menu. */}
        <div className="flex items-center gap-1 pr-2 tablet:hidden">
          <a
            href={props.call.href}
            className="inline-flex min-h-12 min-w-12 flex-col items-center justify-center gap-0.5 px-2 text-sm font-semibold no-underline"
          >
            <PhoneIcon size={22} />
            {props.call.shortLabel}
          </a>
          <details className="group">
            <summary className="inline-flex min-h-12 min-w-12 cursor-pointer list-none flex-col items-center justify-center gap-0.5 px-2 text-sm font-semibold [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">
                <MenuIcon size={22} />
              </span>
              <span className="hidden group-open:inline">
                <CloseIcon size={22} />
              </span>
              <span className="group-open:hidden">{props.openMenuLabel}</span>
              <span className="hidden group-open:inline">{props.closeMenuLabel}</span>
            </summary>
            <div className="absolute inset-x-0 top-full z-40 flex min-h-[calc(100dvh-4rem)] flex-col gap-6 border-t border-border bg-card pb-8">
              <nav aria-label={props.menuLabel}>{menu("column")}</nav>
              <div className="flex flex-col gap-4 px-5">
                {account}
                {props.signedIn ? null : (
                  <p className="text-muted-foreground">
                    {props.call.label}: {props.call.number}
                  </p>
                )}
              </div>
            </div>
          </details>
        </div>
      </div>
      <nav
        aria-label={props.menuLabel}
        className="hidden border-t border-border tablet:block 2xl:hidden"
      >
        {menu("grid")}
      </nav>
    </header>
  );
}
