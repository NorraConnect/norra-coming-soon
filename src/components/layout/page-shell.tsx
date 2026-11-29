import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowLeftIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

/** The way back on deeper pages: always in the same place, under the header. */
export interface BackLink {
  readonly href: string;
  readonly label: string;
}

/** The white strip with the long arrow back (norra-design board 4). */
export function BackBar({ back }: { back: BackLink }) {
  return (
    <div className="border-b border-border bg-card" data-print="hide">
      <div className="mx-auto w-full max-w-page page-gutter lg:px-10">
        <Link
          href={back.href}
          className="inline-flex min-h-[3.556rem] items-center gap-5 font-semibold no-underline hover:underline"
        >
          <ArrowLeftIcon size={26} className="w-12" />
          {back.label}
        </Link>
      </div>
    </div>
  );
}

/**
 * Page layout of the app and the website (norra-design boards S3, S4b):
 * - optional tabs (`tabs`, e.g. Uitbetalingen / Belastinggegevens) and an
 *   optional back bar under the header;
 * - a single h1 (Lexend Exa) with an optional intro, on the page colour, or in
 *   the night-blue band (`hero`) with the main action on the right. With
 *   `service` the band takes the colour of that kind of help (S2b, S15);
 *   `heroMeta` goes under the intro in the band (a status label);
 * - the content column (680 px text width, the full 1200 px with `width="page"`,
 *   or about 1800 px with `width="wide"` for the help request overview)
 *   and an optional side column of 320–376 px. On tablet and phone the side
 *   column moves above the content (board T0), unless `asideLast` is set for forms.
 */
export function PageShell({
  title,
  titleVisual,
  intro,
  eyebrow,
  back,
  hero = false,
  heroActions,
  heroMeta,
  service,
  tabs,
  aside,
  asideLast = false,
  width = "text",
  printHeader,
  children,
}: {
  title: string;
  /** Decoration left of the h1, e.g. the other person's photo in a chat (S9); the h1 names them. */
  titleVisual?: ReactNode;
  intro?: string | undefined;
  /** Small line above the h1, e.g. the area ("Hulp vragen"). */
  eyebrow?: string | undefined;
  back?: BackLink | undefined;
  /** The night-blue title band of overview pages. */
  hero?: boolean;
  /** Links and the one main action, right of the h1 in the band. */
  heroActions?: ReactNode;
  /** Under the h1 and intro in the band, e.g. the status of an application. */
  heroMeta?: ReactNode;
  /** service_categories.code: the band in the colour of that kind of help instead of night blue. */
  service?: string | undefined;
  /** A tab bar (`TabNav`) at the very top, above the back bar. */
  tabs?: ReactNode;
  aside?: ReactNode;
  /** Forms: on small screens the explanation goes below the form. */
  asideLast?: boolean;
  width?: "text" | "page" | "wide";
  /** Only on paper: the top of a printed page (`PrintHeader`, norra-design S11). */
  printHeader?: ReactNode;
  children?: ReactNode;
}) {
  const heading = (
    <div className="flex flex-col gap-4">
      {eyebrow ? (
        <p
          className={cn(
            "font-semibold print:text-[0.778rem] print:font-normal",
            hero ? "text-sky" : "text-muted-foreground",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      {hero && service ? (
        <span aria-hidden="true" className="hidden h-2 w-18 bg-dienst-accent lg:block" />
      ) : null}
      {titleVisual ? (
        <div className="flex items-center gap-4">
          {titleVisual}
          <h1 className="min-w-0 text-h1">{title}</h1>
        </div>
      ) : (
        <h1 className="text-h1">{title}</h1>
      )}
      {intro ? <p className="max-w-text text-intro">{intro}</p> : null}
      {hero ? heroMeta : null}
    </div>
  );

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      {printHeader ? <div className="hidden page-gutter print:block">{printHeader}</div> : null}
      {tabs}
      {back ? <BackBar back={back} /> : null}
      {hero ? (
        <div
          data-dienst={service}
          className={
            service
              ? "bg-dienst-bg decor-diagonal text-foreground"
              : "on-dark bg-secondary decor-diagonal text-secondary-foreground [&_a:not(.btn)]:text-secondary-foreground"
          }
        >
          <div className="mx-auto flex w-full max-w-page flex-col gap-6 page-gutter py-8 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-12">
            {heading}
            {heroActions ? (
              <div className="flex min-w-0 flex-col gap-4 tablet:flex-row tablet:items-center">
                {heroActions}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
      <div
        className={cn(
          "mx-auto grid w-full grid-cols-[minmax(0,1fr)] gap-8 page-gutter py-8 tablet:py-12 lg:px-10",
          width === "wide" ? "max-w-wide" : "max-w-page",
          // On paper a plain block with tighter spacing, so an overview fits on one A4 (S11).
          "print:block print:space-y-6 print:py-6",
          // The title row keeps its own height; a tall side column grows the content row,
          // so no gap opens between the intro and the content.
          aside
            ? "lg:grid-cols-[minmax(0,1fr)_minmax(18rem,21rem)] lg:grid-rows-[auto_1fr] lg:gap-x-16"
            : "",
        )}
      >
        {/* The h1 always comes first; the side column follows it on small screens (board T0). */}
        {hero ? null : <div className="max-w-text lg:col-start-1">{heading}</div>}
        <div
          className={cn(
            "flex min-w-0 flex-col gap-8 lg:col-start-1",
            width === "text" ? "max-w-text" : "",
            aside && !asideLast ? "order-2 lg:order-none" : "",
          )}
        >
          {children}
        </div>
        {aside ? (
          <aside
            className={cn(
              "flex flex-col gap-6 lg:col-start-2 lg:row-span-2 lg:row-start-1",
              asideLast ? "" : "order-1 lg:order-none",
            )}
          >
            {aside}
          </aside>
        ) : null}
      </div>
    </main>
  );
}
