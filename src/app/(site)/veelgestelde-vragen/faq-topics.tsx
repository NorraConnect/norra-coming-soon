"use client";

import { useTranslations } from "next-intl";
import { useId, useState } from "react";

import { SearchIcon } from "@/components/icons";
import { QuestionList, type Question } from "@/components/site/blocks";
import { Input } from "@/components/ui/input";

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
    <div className="flex flex-col gap-8">
      <form
        role="search"
        className="flex flex-col gap-2"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <label htmlFor={inputId} className="font-semibold">
          {t("searchLabel")}
        </label>
        <p id={hintId} className="sr-only">
          {t("searchHint")}
        </p>
        <div className="flex max-w-form items-center gap-3">
          <SearchIcon size={22} />
          <Input
            id={inputId}
            type="search"
            value={query}
            maxLength={100}
            placeholder={t("searchPlaceholder")}
            aria-describedby={hintId}
            className="flex-1"
            onChange={(event) => {
              setQuery(event.target.value);
            }}
          />
        </div>
        <div role="status" className="min-h-6">
          {words.length > 0 ? (
            <p className="font-semibold">
              {found > 0 ? t("results", { count: found, query: query.trim() }) : t("noResults")}
            </p>
          ) : null}
        </div>
      </form>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-x-10">
        {shown.length > 0 ? (
          <nav aria-label={t("topicsLabel")} className="lg:col-start-1">
            <ul className="-mx-[16px] flex gap-2 overflow-x-auto px-[16px] pb-2 lg:sticky lg:top-4 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:bg-card lg:p-2">
              {shown.map((topic) => (
                <li key={topic.key} className="shrink-0">
                  <a
                    href={`#${topic.anchor}`}
                    className="inline-flex min-h-12 items-center border-2 border-foreground bg-card px-4 font-semibold whitespace-nowrap lg:border-0 lg:bg-transparent lg:px-2 lg:font-normal lg:whitespace-normal lg:underline lg:underline-offset-4 rounded-card"
                  >
                    {topic.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <div className="flex flex-col gap-12 lg:col-start-2">
          {shown.map((topic, index) => (
            <section
              key={topic.key}
              id={topic.anchor}
              aria-labelledby={`${topic.anchor}-title`}
              className="flex scroll-mt-28 flex-col gap-4"
            >
              <h2 id={`${topic.anchor}-title`} className="text-h2">
                {topic.title}
              </h2>
              <QuestionList questions={topic.questions} openFirst={index === 0 && words.length === 0} />
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
