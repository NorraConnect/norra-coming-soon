import Link from "next/link";
import type { ReactNode } from "react";

import { ChevronDownIcon, ErrorIcon, PhoneIcon } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { isComingSoon } from "@/lib/coming-soon";
import { cn } from "@/lib/utils";

import { ComingSoonTag } from "./coming-soon-tag";
import { Photo, type PhotoName } from "./photo";

/*
 * Building blocks of the public website (norra-design screens 1-website, W1–W11):
 * bands that alternate white and ice blue, a hero with a photo, cards, steps,
 * receipts, a closing call to action and the questions block. Texts come in as
 * props from messages/site/*.json; nothing here talks to the backend.
 */

const BAND_TONE = {
  white: "bg-card",
  ice: "bg-band",
  page: "bg-background",
  navy: "on-dark bg-secondary text-secondary-foreground [&_a:not(.btn)]:text-secondary-foreground",
} as const;

/** A full-width band with the page gutters: 64 px apart on phones, 104 px on desktop. */
export function Band({
  tone = "page",
  labelledBy,
  className,
  children,
}: {
  tone?: keyof typeof BAND_TONE;
  /** Id of the band's h2, so the section is a named region. */
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={labelledBy} className={cn(BAND_TONE[tone], className)}>
      <div className="mx-auto flex w-full max-w-page flex-col gap-8 page-gutter py-16 lg:px-10 xl:py-[5.778rem]">
        {children}
      </div>
    </section>
  );
}

/** The h2 of a band with an optional intro line. */
export function BandHeading({
  id,
  title,
  intro,
  aside,
}: {
  id: string;
  title: string;
  intro?: string | undefined;
  /** E.g. a "voorbeeld" or "tekstvoorstel" tag next to the intro. */
  aside?: ReactNode;
}) {
  return (
    <div className="flex max-w-text flex-col gap-3">
      <h2 id={id} className="text-h2">
        {title}
      </h2>
      {intro ? (
        <p className="text-intro">
          {intro} {aside}
        </p>
      ) : null}
    </div>
  );
}

/** The "VOORBEELD" / "TEKSTVOORSTEL" tag of the design: text that is not final yet. */
export function DraftTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-tag border border-dashed border-current px-1.5 align-middle text-xs font-semibold tracking-[0.04em] uppercase">
      {children}
    </span>
  );
}

/** A photo with the offset colour block behind it (the design's only decoration on photos). */
export function PhotoFrame({
  photo,
  alt,
  sizes,
  priority,
  dienst,
  className,
}: {
  photo: PhotoName;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** service_categories.code for the block colour; night blue without it. */
  dienst?: string;
  className?: string;
}) {
  return (
    <div data-dienst={dienst} className={cn("relative mt-4 ml-4 aspect-[4/3]", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "absolute -top-4 -left-4 h-2/3 w-2/3",
          dienst ? "bg-dienst-accent" : "bg-secondary",
        )}
      />
      <div className="relative h-full overflow-hidden">
        <Photo name={photo} alt={alt} sizes={sizes} priority={priority ?? false} />
      </div>
    </div>
  );
}

/** One label next to a photo: a name in bold and up to two short lines. */
export interface PhotoBadge {
  readonly title: string;
  readonly lines?: readonly ReactNode[];
}

/** Where each of up to three labels sits on the photo from 1024 px. */
const BADGE_POSITION = [
  "lg:absolute lg:top-[42%] lg:-right-4",
  "lg:absolute lg:bottom-16 lg:-left-6",
  "lg:absolute lg:-bottom-6 lg:right-6",
] as const;

/**
 * Small text labels on a photo ("Sjors · Gescreende hulpaanbieder"), as in a
 * marketplace hero: they name the people in the picture and what they agreed.
 * Real text, never baked into the image, so it is readable, translatable and
 * zoomable. On phones and tablets the labels sit as a list under the photo so
 * they never cover the faces; from 1024 px they float on its corners.
 */
export function PhotoBadges({ label, badges }: { label: string; badges: readonly PhotoBadge[] }) {
  return (
    <ul aria-label={label} className="mt-4 flex flex-col gap-2 lg:mt-0">
      {badges.slice(0, BADGE_POSITION.length).map((badge, index) => (
        <li
          key={badge.title}
          className={cn(
            "flex w-fit max-w-[18rem] flex-col border-l-4 border-primary bg-card px-4 py-2 text-foreground",
            BADGE_POSITION[index],
          )}
        >
          <span className="font-semibold">{badge.title}</span>
          {badge.lines?.map((line, lineIndex) => (
            <span key={lineIndex} className="text-sm">
              {line}
            </span>
          ))}
        </li>
      ))}
    </ul>
  );
}

/**
 * The top of a website page: eyebrow, h1, intro, actions and a photo on the
 * right (on phones the photo goes below the text). `badges` puts labels on the
 * photo (home page).
 */
export function SiteHero({
  eyebrow,
  title,
  intro,
  actions,
  note,
  photo,
  photoAlt,
  dienst,
  breadcrumb,
  tone = "white",
  badges,
}: {
  eyebrow?: ReactNode;
  title: string;
  intro: string;
  actions?: ReactNode;
  /** A line under the buttons ("Regelt u hulp voor iemand anders? …"). */
  note?: ReactNode;
  photo?: PhotoName | undefined;
  photoAlt?: string;
  dienst?: string;
  breadcrumb?: ReactNode;
  tone?: "white" | "navy";
  badges?: ReactNode;
}) {
  return (
    <div className={tone === "navy" ? BAND_TONE.navy : "bg-card"}>
      <div
        className={cn(
          "mx-auto grid w-full max-w-page grid-cols-[minmax(0,1fr)] items-center gap-10 page-gutter py-10 lg:px-10 lg:py-16",
          photo ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" : "",
        )}
      >
        <div className="flex flex-col gap-6">
          {breadcrumb}
          {eyebrow ? <div>{eyebrow}</div> : null}
          <h1 className="text-h1">{title}</h1>
          <p className="max-w-text text-intro">{intro}</p>
          {actions ? (
            <div className="flex flex-col gap-3 tablet:flex-row tablet:flex-wrap">{actions}</div>
          ) : null}
          {note ? <p>{note}</p> : null}
        </div>
        {photo ? (
          <div className="relative">
            <PhotoFrame
              photo={photo}
              alt={photoAlt ?? ""}
              sizes="(min-width: 1024px) 560px, 100vw"
              priority
              {...(dienst ? { dienst } : {})}
            />
            {badges}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** A small caption above a heading ("KOSTEN EN BETALEN", "Soort hulp"). */
export function Eyebrow({ children, dienst }: { children: ReactNode; dienst?: string }) {
  return dienst ? (
    <span
      data-dienst={dienst}
      className="inline-block bg-dienst-bg px-2 py-0.5 text-sm font-semibold text-foreground"
    >
      {children}
    </span>
  ) : (
    <span className="text-caption">{children}</span>
  );
}

/** "Soorten hulp › Gezelschap". */
export function Breadcrumb({
  items,
  label,
}: {
  items: readonly { href?: string; label: string }[];
  label: string;
}) {
  return (
    <nav aria-label={label}>
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true">›</span> : null}
            {item.href ? (
              <Link href={item.href} className="inline-flex min-h-12 items-center underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** A white card with a small icon tile, a title and a line of text. */
export function IconCard({
  icon,
  title,
  text,
  dienst,
  children,
}: {
  icon?: ReactNode;
  title: string;
  text?: string;
  dienst?: string;
  children?: ReactNode;
}) {
  return (
    <div data-dienst={dienst} className="flex flex-col gap-3 bg-card p-6">
      {icon ? (
        <span
          aria-hidden="true"
          className={cn(
            "flex size-11 items-center justify-center",
            dienst ? "bg-dienst-bg" : "bg-muted",
          )}
        >
          {icon}
        </span>
      ) : null}
      <h3 className="text-h3">{title}</h3>
      {text ? <p>{text}</p> : null}
      {children}
    </div>
  );
}

/** A responsive grid of cards: one column on phones, two on tablets, three on desktop. */
export function CardGrid({ columns = 3, children }: { columns?: 2 | 3 | 4; children: ReactNode }) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 tablet:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        columns === 4 && "lg:grid-cols-4",
      )}
    >
      {children}
    </div>
  );
}

/**
 * A card with a navy number square ("1 Vertel wat u nodig heeft"); `band`
 * gives it the ice-blue fill for use on a white band.
 */
export function NumberedCard({
  number,
  title,
  text,
  surface = "card",
}: {
  number: number;
  title: string;
  text?: string;
  surface?: "card" | "band";
}) {
  return (
    <li className={cn("flex flex-col gap-3 p-6", surface === "band" ? "bg-band" : "bg-card")}>
      <span
        aria-hidden="true"
        className="on-dark flex size-10 items-center justify-center bg-secondary text-figure text-secondary-foreground"
      >
        {number}
      </span>
      <h3 className="text-h3">{title}</h3>
      {text ? <p>{text}</p> : null}
    </li>
  );
}

/** The list "Dit valt niet onder …" with crossed boxes and a coloured left border. */
export function BoundaryList({
  title,
  items,
  note,
  dienst,
}: {
  title: string;
  items: readonly string[];
  note?: string;
  dienst?: string;
}) {
  return (
    <div
      data-dienst={dienst}
      className={cn(
        "flex flex-col gap-3 border-l-4 bg-card p-6",
        dienst ? "border-dienst-accent" : "border-foreground",
      )}
    >
      <h3 className="font-semibold">{title}</h3>
      <ul className="flex flex-col gap-2 border-t border-border pt-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <ErrorIcon size={18} className="mt-1" />
            {item}
          </li>
        ))}
      </ul>
      {note ? <p className="text-sm whitespace-pre-line text-muted-foreground">{note}</p> : null}
    </div>
  );
}

/** One line of a receipt: label and amount; `strong` for the total. */
export interface ReceiptLine {
  readonly label: string;
  readonly amount: string;
  readonly strong?: boolean;
}

/** A receipt ("U betaalt € 28,03"): a bordered block with lines and a bold total. */
export function Receipt({ title, lines }: { title: string; lines: readonly ReceiptLine[] }) {
  return (
    <div className="flex flex-col gap-2 border-2 border-foreground bg-card p-6 text-foreground">
      <p className="text-caption">{title}</p>
      <dl className="flex flex-col">
        {lines.map((line) => (
          <div
            key={line.label}
            className={cn(
              "flex items-baseline justify-between gap-4 py-2",
              line.strong ? "mt-1 border-t-2 border-foreground pt-3" : "border-b border-border",
            )}
          >
            <dt className={line.strong ? "font-semibold" : ""}>{line.label}</dt>
            <dd className={cn("whitespace-nowrap", line.strong && "text-figure text-[1.333rem]")}>
              {line.amount}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** A quiet note with a sky-blue left border. */
export function InfoStrip({ children }: { children: ReactNode }) {
  return <div className="border-l-4 border-sky bg-card px-5 py-4">{children}</div>;
}

/** A timeline of steps in a row (on phones a list); one step can be highlighted in coral. */
export function StepTimeline({
  steps,
}: {
  steps: readonly { title: string; text?: string; highlight?: boolean }[];
}) {
  return (
    <ol className="grid grid-cols-1 gap-4 tablet:grid-cols-3 lg:grid-flow-col lg:grid-cols-none">
      {steps.map((step) => (
        <li
          key={step.title}
          className={cn(
            "flex flex-col gap-1 border-t-4 pt-3",
            step.highlight ? "border-primary" : "border-foreground",
          )}
        >
          <span className="font-semibold">{step.title}</span>
          {step.text ? (
            <span
              className={cn("text-sm", step.highlight ? "font-semibold" : "text-muted-foreground")}
            >
              {step.text}
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

/** A simple table with a caption for screen readers; scrolls inside its own box on phones. */
export function SiteTable({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <div className="relative overflow-x-auto bg-card">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b-2 border-foreground">
            {head.map((cell) => (
              <th key={cell} scope="col" className="px-4 py-3 text-caption">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")} className="border-b border-border">
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={cell} scope="row" className="px-4 py-3 font-semibold">
                    {cell}
                  </th>
                ) : (
                  <td key={`${String(index)}-${cell}`} className="px-4 py-3">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Small open labels ("Boodschappen", "Heesch"). */
export function Chips({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="rounded-tag border border-foreground px-2 text-sm">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** A light strip with one action (e.g. "Wilt u zelf gezelschap bieden?"). */
export function CtaStrip({
  title,
  text,
  action,
  dienst,
}: {
  title: string;
  text: string;
  action: ReactNode;
  dienst?: string;
}) {
  return (
    <div
      data-dienst={dienst}
      className={cn(
        "flex flex-col gap-4 border-l-4 p-6 lg:flex-row lg:items-center lg:justify-between",
        dienst ? "border-dienst-accent bg-dienst-bg" : "border-sky bg-card",
      )}
    >
      <div className="flex flex-col gap-1">
        <p className="text-h3">{title}</p>
        <p>{text}</p>
      </div>
      <div className="shrink-0">{action}</div>
    </div>
  );
}

/** The closing night-blue band: a question, one coral action and "Of bel …". */
export function ClosingCta({
  title,
  text,
  action,
  call,
}: {
  title: string;
  text: string;
  action: { href: string; label: string };
  call: { href: string; label: string };
}) {
  return (
    <div className="on-dark flex flex-col gap-5 bg-secondary decor-diagonal p-8 text-secondary-foreground lg:flex-row lg:items-center lg:justify-between lg:p-10 [&_a:not(.btn)]:text-secondary-foreground">
      <div className="flex flex-col gap-2">
        <p className="text-h2">{title}</p>
        <p>{text}</p>
      </div>
      <div className="flex flex-col gap-3">
        <Link href={action.href} data-button="" className={buttonVariants()}>
          {action.label}
        </Link>
        <a
          href={call.href}
          className="inline-flex min-h-12 items-center justify-center gap-2 font-semibold underline underline-offset-4"
        >
          <PhoneIcon size={20} />
          {call.label}
        </a>
      </div>
    </div>
  );
}

/** One question and its answer. */
export interface Question {
  readonly question: string;
  readonly answer: string;
}

/**
 * The questions block (W1, W6, W8): the h2 on the left, the questions as
 * `<details>` on the right (the first one open), and a link to all questions.
 */
export function QuestionsBlock({
  id,
  title,
  questions,
  more,
}: {
  id: string;
  title: string;
  questions: readonly Question[];
  more?: { href: string; label: string };
}) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <h2 id={id} className="text-h2">
        {title}
      </h2>
      <div className="flex flex-col">
        <QuestionList questions={questions} />
        {more ? (
          <p className="pt-4">
            <Link
              href={more.href}
              prefetch={false}
              className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4"
            >
              {more.label}
            </Link>
          </p>
        ) : null}
      </div>
    </div>
  );
}

/** Questions as disclosures; the first one is open (norra-design: "het eerste blok staat open"). */
export function QuestionList({
  questions,
  openFirst = true,
}: {
  questions: readonly Question[];
  openFirst?: boolean;
}) {
  return (
    <div className="flex flex-col border-t-2 border-foreground">
      {questions.map((item, index) => (
        <details
          key={item.question}
          open={openFirst && index === 0}
          className="group border-b border-border"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDownIcon size={20} className="transition-transform group-open:rotate-180" />
          </summary>
          <p className="pb-4 whitespace-pre-line">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

/**
 * A link styled as a button (the website's calls to action). A link into a part
 * that is not live yet gets the "Binnenkort" label.
 */
export function ButtonLink({
  href,
  children,
  variant = "default",
  size = "default",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "default" | "secondary" | "outline";
  /** `large`: the two entry buttons of the home page hero ("Ik zoek hulp", "Ik wil helpen"). */
  size?: "default" | "large";
  className?: string;
}) {
  return (
    <Link
      href={href}
      prefetch={false}
      data-button=""
      className={cn(
        buttonVariants({ variant }),
        "no-underline",
        size === "large" ? "min-h-16 px-8 py-3 text-[1.222rem]" : "",
        className,
      )}
    >
      {children}
      {isComingSoon(href) ? <ComingSoonTag className="ml-1" /> : null}
    </Link>
  );
}
