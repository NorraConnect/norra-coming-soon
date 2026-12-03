"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { CloseIcon, MenuIcon, PersonIcon, PhoneIcon } from "@/components/icons";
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
 * Header of the public website (V2): the wordmark, six menu items, "Bel Norra"
 * (to the contact page with the number, so a desktop click does not open a
 * calling app) and "Inloggen" as plain links, all on one line from 1280 px. Below that,
 * "Bel" and "Menu"; the menu opens as a full screen (a `<details>` element,
 * no modal, works without JavaScript).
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
      className="inline-flex min-h-12 items-center gap-2 font-semibold whitespace-nowrap no-underline hover:underline"
    >
      <PersonIcon size={20} />
      {props.signInLabel}
    </Link>
  );

  const menu = (orientation: "row" | "column") => (
    <ul
      className={cn(
        orientation === "row" && "flex items-stretch gap-1",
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
                "flex w-full items-center [hyphens:none] whitespace-nowrap no-underline",
                orientation === "row" &&
                  "my-3 rounded-full px-3.5 font-semibold hover:bg-band",
                orientation === "column" &&
                  "min-h-[3.556rem] border-l-4 px-5 text-[1.167rem] font-semibold",
                active && orientation === "row" && "bg-band text-violet",
                active && orientation === "column" && "border-violet bg-band",
                !active && orientation === "column" && "border-transparent",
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
    <header className="relative z-30 bg-soft-top">
      <div className="mx-auto flex max-w-[90rem] items-stretch justify-between">
        <div className="flex items-stretch">
          <Wordmark href="/" label={props.homeLabel} />
          <nav aria-label={props.menuLabel} className="hidden xl:flex">
            {menu("row")}
          </nav>
        </div>
        <div className="hidden items-center gap-5 px-6 whitespace-nowrap xl:flex">
          <Link
            href="/contact#bellen"
            prefetch={false}
            className="inline-flex min-h-12 items-center gap-2 rounded-control border-2 border-violet px-4 font-bold text-violet no-underline transition-colors hover:bg-violet/10"
          >
            <PhoneIcon size={18} />
            {props.call.label}
          </Link>
          {account}
        </div>
        {/* Below 1280 px: call and the full-screen menu. */}
        <div className="flex items-center gap-1 pr-2 xl:hidden">
          <Link
            href="/contact#bellen"
            prefetch={false}
            className="inline-flex min-h-12 min-w-12 flex-col items-center justify-center gap-0.5 px-2 text-sm font-semibold no-underline"
          >
            <PhoneIcon size={22} />
            {props.call.shortLabel}
          </Link>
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
    </header>
  );
}
