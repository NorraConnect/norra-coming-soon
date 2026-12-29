"use client";

import { useTranslations } from "next-intl";
import { useId, useState } from "react";

import { QuestionList, type Question } from "@/components/site/blocks";

/** One topic of the FAQ with its questions, ready to show. */
export interface FaqTopic {
  readonly key: string;
  readonly anchor: string;
  readonly title: string;
  readonly questions: readonly Question[];
}

/** Lower case without accents, so "één" matches "een". */
function normalise(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/** True when every word of the search occurs in the question or its answer. */
function matches(question: Question, words: readonly string[]): boolean {
  const haystack = normalise(`${question.question} ${question.answer}`);
  return words.every((word) => haystack.includes(word));
}

/**
 * The search box and the questions by topic (W10). The platform filters on
 * the server; this website has no server, so it filters in the browser.
 * Without JavaScript every question simply stays visible.
 */
export function FaqSearch({ topics }: { topics: readonly FaqTopic[] }) {
  const t = useTranslations("Site.faq");
  const [query, setQuery] = useState("");
  const inputId = useId();
  const hintId = useId();
  const words = normalise(query.trim()).split(/\s+/).filter(Boolean);
  const shown = topics
    .map((topic) => ({ ...topic, questions: topic.questions.filter((q) => matches(q, words)) }))
    .filter((topic) => topic.questions.length > 0);
  const found = shown.reduce((sum, topic) => sum + topic.questions.length, 0);

  return (
    <>
      <div className="wrap stack w-full pt-7 pb-16">
        <form
          role="search"
          className="search-box"
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <label htmlFor={inputId}>{t("searchLabel")}</label>
          <span id={hintId}>{t("searchHint")}</span>
          <input
            id={inputId}
            type="search"
            value={query}
            maxLength={100}
            placeholder={t("searchPlaceholder")}
            aria-describedby={hintId}
            onChange={(event) => {
              setQuery(event.target.value);
            }}
          />
        </form>
        {shown.length > 0 ? (
          <nav aria-label={t("topicsLabel")} className="jump">
            {shown.map((topic) => (
              <a key={topic.key} href={`#${topic.anchor}`}>
                {topic.title}
              </a>
            ))}
          </nav>
        ) : null}
        <div role="status" className={words.length > 0 ? undefined : "sr-only"}>
          {words.length > 0 ? (
            <p className={found > 0 ? "font-semibold" : "note"}>
              {found > 0 ? t("results", { count: found, query: query.trim() }) : t("noResults")}
            </p>
          ) : null}
        </div>
      </div>
      <div className="wrap w-full">
        {shown.map((topic) => (
          <section
            key={topic.key}
            id={topic.anchor}
            aria-labelledby={`${topic.anchor}-title`}
            className="topic"
          >
            <h2 id={`${topic.anchor}-title`}>{topic.title}</h2>
            <QuestionList questions={topic.questions} />
          </section>
        ))}
      </div>
    </>
  );
}
