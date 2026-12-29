import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { CheckDisc, CrossDisc, PlusDisc } from "@/components/icons";
import { cn } from "@/lib/utils";

import { Photo, type PhotoName } from "./photo";

/**
 * For `t.rich`: the words between `<em>` in a heading are set in the serif
 * italic. Only for headings.
 */
export const emphasis = { em: (chunks: ReactNode) => <em>{chunks}</em> };

/** A link inside the site; `tel:`, `mailto:` and other addresses become a plain `<a>`. */
function SiteLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (!href.startsWith("/")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    // typedRoutes checks literals only; these addresses come in as a plain string.
    <Link href={href as Route} prefetch={false} className={className}>
      {children}
    </Link>
  );
}

/** A link that looks like a button. `accent` is the green button on a dark panel. */
export function ButtonLink({
  href,
  variant = "default",
  className,
  children,
}: {
  href: string;
  variant?: "default" | "outline" | "accent";
  className?: string;
  children: ReactNode;
}) {
  return (
    <SiteLink
      href={href}
      className={cn(
        "button",
        variant === "outline" && "button-outline",
        variant === "accent" && "button-accent",
        className,
      )}
    >
      {children}
    </SiteLink>
  );
}

/** An underlined link on its own line. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SiteLink href={href} className="text-link">
      {children}
    </SiteLink>
  );
}

/** The top of a page: a dark blue panel with the title, and a photo beside it (below it on a phone). */
export function SiteHero({
  title,
  intro,
  actions,
  photo,
  photoAlt,
  photoClassName,
  large = false,
}: {
  title: ReactNode;
  intro: string;
  actions?: ReactNode;
  photo: PhotoName;
  photoAlt: string;
  /** Which part of the photo stays in view (`object-[x_y]`). */
  photoClassName?: string;
  /** The larger title of the home page. */
  large?: boolean;
}) {
  return (
    <div className="wide w-full">
      <div className="hero">
        <div className="panel on-navy">
          <h1 className={large ? undefined : "h1-small"}>{title}</h1>
          <p className="intro">{intro}</p>
          {actions ? <div className="actions">{actions}</div> : null}
        </div>
        <Photo name={photo} alt={photoAlt} priority {...(photoClassName ? { className: photoClassName } : {})} />
      </div>
    </div>
  );
}

/** The top of a page without a photo (questions, documents, "binnenkort"). */
export function PageHead({
  title,
  intro,
  children,
}: {
  title: ReactNode;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <div className="wrap page-head w-full">
      <div className="flow">
        <h1 className="h1-small">{title}</h1>
        <p>{intro}</p>
        {children}
      </div>
    </div>
  );
}

/** A section on the white page, with its content in the 1240 px column. */
export function Section({
  id,
  labelledBy,
  className,
  children,
}: {
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("section", className)}>
      <div className="wrap stack">{children}</div>
    </section>
  );
}

const PANEL_TONE = { sand: "on-sand", navy: "on-navy", green: "on-green" } as const;

/** A section as a large rounded coloured panel. */
export function PanelSection({
  id,
  labelledBy,
  tone = "sand",
  narrow = false,
  className,
  children,
}: {
  id?: string;
  labelledBy?: string;
  tone?: keyof typeof PANEL_TONE;
  /** The slightly narrower content of the two photo panels on the home page. */
  narrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("wide w-full", className)}>
      <div className={cn("panel", PANEL_TONE[tone])}>
        <div className={narrow ? "inner inner-narrow" : "inner"}>{children}</div>
      </div>
    </section>
  );
}

/** The heading of a section with an optional line below it. */
export function SectionHead({
  id,
  title,
  intro,
}: {
  id?: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <div className="flow section-head gap-3">
      <h2 id={id}>{title}</h2>
      {intro ? <p>{intro}</p> : null}
    </div>
  );
}

/** A list with a green check (or a white cross for what Norra does not do) in front of every item. */
export function CheckList({
  items,
  mark = "check",
}: {
  items: readonly { readonly key: string; readonly text: ReactNode }[];
  mark?: "check" | "cross";
}) {
  return (
    <ul className="checks">
      {items.map((item) => (
        <li key={item.key}>
          {mark === "check" ? <CheckDisc /> : <CrossDisc />}
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

/** A title with a short text. */
export interface TextItem {
  readonly title: string;
  readonly text: ReactNode;
}

const COLUMNS = { 1: "", 2: "cols-2", 3: "cols-3", 4: "cols-4" } as const;

/** Numbered steps, in one to three columns on a laptop. */
export function Steps({
  steps,
  columns = 1,
}: {
  steps: readonly TextItem[];
  columns?: 1 | 2 | 3;
}) {
  return (
    // Three long steps next to each other get too narrow on a tablet; six short ones do not.
    <ol className={cn("steps", COLUMNS[columns], columns === 3 && steps.length === 3 && "keep-3")}>
      {steps.map((step, index) => (
        <li key={step.title}>
          <span className="step-number" aria-hidden="true">
            {index + 1}
          </span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Short texts with a title, in one to four columns. */
export function TextGrid({
  items,
  columns = 1,
}: {
  items: readonly TextItem[];
  columns?: 1 | 2 | 3 | 4;
}) {
  return (
    <ul
      className={cn("grid-list", COLUMNS[columns], columns === 3 && items.length === 3 && "keep-3")}
    >
      {items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** One line of a cost example. */
export interface ReceiptLine {
  readonly label: string;
  readonly amount: string;
}

/** The lines of a cost example with the total below a rule. */
export function Receipt({
  lines,
  total,
  dense = false,
}: {
  lines: readonly ReceiptLine[];
  total: ReceiptLine;
  /** Lines closer together, for the full examples on /kosten. */
  dense?: boolean;
}) {
  return (
    <div className={cn("receipt flow", dense && "gap-2")}>
      {lines.map((line) => (
        <p key={line.label}>
          <span>{line.label}</span>
          <span>{line.amount}</span>
        </p>
      ))}
      <p className="receipt-total">
        <span>{total.label}</span>
        <span>{total.amount}</span>
      </p>
    </div>
  );
}

/** A plain table. `stacked`: on a phone every row becomes a small block, for longer texts. */
export function SiteTable({
  caption,
  head,
  rows,
  stacked = false,
}: {
  /** For screen readers; the heading above the table says the same. */
  caption: string;
  head: readonly string[];
  rows: readonly (readonly string[])[];
  stacked?: boolean;
}) {
  return (
    <table className={cn("data-table", stacked && "table-stacked")}>
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          {head.map((cell) => (
            <th key={cell} scope="col">
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([first, ...rest]) => (
          <tr key={first}>
            <th scope="row">{first}</th>
            {rest.map((cell, index) => (
              <td key={head[index + 1]}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** One question with its answer. */
export interface Question {
  readonly question: string;
  readonly answer: string;
}

/** Questions that fold open; more than one may be open at the same time. */
export function QuestionList({
  questions,
  openFirst = false,
}: {
  questions: readonly Question[];
  openFirst?: boolean;
}) {
  return (
    <div className="question-list">
      {questions.map((item, index) => (
        <details key={item.question} open={openFirst && index === 0}>
          <summary>
            <span>{item.question}</span>
            <PlusDisc />
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** "Veelgestelde vragen": the title and a link to all questions beside the list. */
export function QuestionsSection({
  id,
  title,
  questions,
  more,
  className,
}: {
  id: string;
  title: ReactNode;
  questions: readonly Question[];
  more: { readonly href: string; readonly label: string };
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={cn("section", className)}>
      <div className="wrap stack questions-layout">
        <div className="flow">
          <h2 id={id}>{title}</h2>
          <TextLink href={more.href}>{more.label}</TextLink>
        </div>
        <QuestionList questions={questions} openFirst />
      </div>
    </section>
  );
}

/** The green panel that ends a page: one question and at most two buttons. */
export function ClosingPanel({
  id,
  title,
  text,
  children,
}: {
  id: string;
  title: ReactNode;
  text: ReactNode;
  /** The buttons. */
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="wide w-full pb-6" data-print="hide">
      <div className="panel on-green">
        <div className="closing inner-narrow">
          <div className="flow gap-2.5">
            <h2 id={id}>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="actions">{children}</div>
        </div>
      </div>
    </section>
  );
}

/** The green panel with the photo of Luuk and the phone number in very large figures. */
export function CallPanel({
  id,
  labelledBy,
  photoAlt,
  call,
  heading,
  children,
  after,
}: {
  id?: string;
  labelledBy: string;
  photoAlt: string;
  call: { readonly href: string; readonly number: string };
  heading: ReactNode;
  /** Between the heading and the number. */
  children: ReactNode;
  /** Below the number: the opening hours. */
  after?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className="wide w-full">
      <div className="panel on-green">
        <div className="call-block inner-narrow">
          <Photo name="team_luuk" alt={photoAlt} className="portrait photo-rounded" />
          <div className="flow gap-2.5">
            {heading}
            {children}
            <a href={call.href} className="phone-large self-start">
              {call.number}
            </a>
            {after ? <p>{after}</p> : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/** "Soorten hulp › Gezelschap", above the title of a page below another page. */
export function Breadcrumb({
  label,
  parent,
  current,
}: {
  label: string;
  parent: { readonly href: string; readonly label: string };
  current: string;
}) {
  return (
    <nav aria-label={label} className="wrap breadcrumb w-full">
      <SiteLink href={parent.href}>{parent.label}</SiteLink>
      <span aria-hidden="true">›</span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}
