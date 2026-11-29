import type { ReactNode } from "react";

import { ChevronDownIcon } from "@/components/icons";

/** One numbered chapter of a long legal text. */
export interface LegalChapter {
  readonly id: string;
  readonly title: string;
  /** "Kort gezegd": one or two B1 sentences above the legal text. */
  readonly summary?: string;
  readonly body: string;
}

/**
 * A long legal text (norra-design S14): title, version, draft notice, a table
 * of contents (left and sticky on desktop, a disclosure on phones, under the
 * title on tablets), numbered chapters with a "Kort gezegd" summary, in a
 * column of at most 720 px.
 */
export function LegalDocument({
  title,
  version,
  draftNotice,
  tocLabel,
  summaryLabel,
  chapters,
  printAction,
  children,
}: {
  title: string;
  version: string;
  draftNotice: string;
  tocLabel: string;
  summaryLabel: string;
  chapters: readonly LegalChapter[];
  printAction?: ReactNode;
  /** Extra content after the chapters. */
  children?: ReactNode;
}) {
  const toc = (
    <ol className="flex flex-col">
      {chapters.map((chapter, index) => (
        <li key={chapter.id}>
          <a
            href={`#${chapter.id}`}
            className="flex min-h-12 items-center gap-3 border-l-4 border-transparent pl-3 no-underline hover:border-primary hover:underline"
          >
            <span className="text-figure">{index + 1}</span>
            {chapter.title}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-card">
      <div className="mx-auto grid w-full max-w-page grid-cols-[minmax(0,1fr)] gap-10 page-gutter py-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:px-10 lg:py-16">
        <nav aria-labelledby="toc-title" className="hidden lg:block" data-print="hide">
          <div className="sticky top-6 flex flex-col gap-4">
            <p id="toc-title" className="text-caption">
              {tocLabel}
            </p>
            {toc}
            {printAction}
          </div>
        </nav>
        <article className="flex max-w-[40rem] flex-col gap-8">
          <header className="flex flex-col gap-3">
            <h1 className="text-h1">{title}</h1>
            <p className="text-muted-foreground">{version}</p>
            <p className="border-l-4 border-sky bg-muted px-5 py-4 rounded-card">{draftNotice}</p>
          </header>
          <details className="group border-y-2 border-foreground lg:hidden" data-print="hide">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
              {tocLabel}
              <ChevronDownIcon size={20} className="group-open:rotate-180" />
            </summary>
            <nav aria-label={tocLabel} className="pb-4">
              {toc}
            </nav>
          </details>
          {chapters.map((chapter, index) => (
            <section key={chapter.id} aria-labelledby={chapter.id} className="flex flex-col gap-3">
              <h2 id={chapter.id} className="scroll-mt-6 text-h3">
                {index + 1}. {chapter.title}
              </h2>
              {chapter.summary ? (
                <div className="bg-muted px-5 py-4 rounded-card">
                  <p className="font-semibold">{summaryLabel}</p>
                  <p>{chapter.summary}</p>
                </div>
              ) : null}
              <p className="text-[1.056rem] leading-[1.7] whitespace-pre-line">{chapter.body}</p>
            </section>
          ))}
          {children}
        </article>
      </div>
    </main>
  );
}
