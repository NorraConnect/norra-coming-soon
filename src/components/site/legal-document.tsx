import type { ReactNode } from "react";

import { PageHead } from "./blocks";

/** One numbered chapter of a long legal text. */
export interface LegalChapter {
  readonly id: string;
  readonly title: string;
  readonly body: string;
}

/**
 * A long legal text (norra-design S14): title, draft notice, version, a table
 * of contents (sticky beside the text on a laptop, above it on smaller
 * screens) and numbered chapters.
 */
export function LegalDocument({
  title,
  version,
  draftNotice,
  tocLabel,
  chapters,
  printAction,
}: {
  title: ReactNode;
  version: string;
  draftNotice: string;
  tocLabel: string;
  chapters: readonly LegalChapter[];
  printAction: ReactNode;
}) {
  return (
    <main id="main-content" className="flex-1">
      <PageHead title={title} intro={draftNotice}>
        <p className="meta">{version}</p>
      </PageHead>
      <div className="section pt-12">
        <div className="wrap legal">
          <nav aria-labelledby="toc-title" data-print="hide">
            <h2 id="toc-title" className="h2-small pb-2">
              {tocLabel}
            </h2>
            <ol>
              {chapters.map((chapter, index) => (
                <li key={chapter.id}>
                  <a href={`#${chapter.id}`}>
                    {index + 1}. {chapter.title}
                  </a>
                </li>
              ))}
            </ol>
            <div className="button-row pt-5">{printAction}</div>
          </nav>
          <div>
            {chapters.map((chapter, index) => (
              <section
                key={chapter.id}
                id={chapter.id}
                aria-labelledby={`${chapter.id}-title`}
                className="chapter"
              >
                <h2 id={`${chapter.id}-title`}>
                  {index + 1}. {chapter.title}
                </h2>
                <p className="pending whitespace-pre-line">{chapter.body}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
