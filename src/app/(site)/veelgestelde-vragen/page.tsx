import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { PhoneIcon } from "@/components/icons";
import { Band, Eyebrow } from "@/components/site/blocks";
import { SoftGround } from "@/components/site/soft-ground";

import { callNorra } from "../../_chrome/call-norra";
import { siteQuestions, type FaqKey } from "../_site/questions";
import { websiteRobots } from "../../_chrome/website-index";
import { FaqSearch } from "./faq-topics";

/** Page title (`Site.faq`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.faq");
  return { title: t("metaTitle"), robots: websiteRobots() };
}

type TopicKey = "about" | "ask" | "offer" | "safety" | "payment" | "account";

/** The six topics in order, with their anchor and questions (W10). */
const TOPICS: readonly { key: TopicKey; anchor: string; questions: readonly FaqKey[] }[] = [
  { key: "about", anchor: "over-norra", questions: ["whatIsNorra", "isCare", "places"] },
  {
    key: "ask",
    anchor: "hulp-vragen",
    questions: ["cost", "forParent", "computer", "noResponse"],
  },
  { key: "offer", anchor: "helpen", questions: ["age", "screening", "whenPaid", "kvk"] },
  {
    key: "safety",
    anchor: "veiligheid",
    questions: ["whoComes", "goesWrong", "insured", "noShow"],
  },
  { key: "payment", anchor: "betalen", questions: ["payUpfront", "cash", "cancel"] },
  {
    key: "account",
    anchor: "account",
    questions: ["twoRoles", "deleteAccount", "forgotPassword"],
  },
];

/**
 * `/veelgestelde-vragen` (W10): all questions by topic, with a search that
 * filters in the browser.
 */
export default async function FaqPage() {
  const t = await getTranslations("Site.faq");
  const [call, ...answered] = await Promise.all([
    callNorra("/contact"),
    ...TOPICS.map((topic) => siteQuestions(topic.questions)),
  ]);
  const topics = TOPICS.map((topic, index) => ({
    key: topic.key,
    anchor: topic.anchor,
    title: t(`topics.${topic.key}`),
    questions: answered[index] ?? [],
  }));

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <div className="soft-ground">
        <SoftGround />
        <div className="mx-auto flex w-full max-w-page flex-col gap-6 page-gutter pt-10 pb-28 lg:px-10 lg:pt-16 lg:pb-36">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h1 className="text-h1">{t("title")}</h1>
        </div>
      </div>

      <Band tone="page">
        <FaqSearch topics={topics} />
        <section
          aria-labelledby="not-listed-title"
          className="flex max-w-text flex-col gap-2 bg-band p-5 text-ink rounded-card"
        >
          <h2 id="not-listed-title" className="text-h3">
            {t("notListed")}
          </h2>
          <a
            href={call.href}
            className="inline-flex min-h-12 items-center gap-2 font-semibold underline underline-offset-4"
          >
            <PhoneIcon size={20} />
            {call.number}
          </a>
          <Link
            href="/contact"
            prefetch={false}
            className="inline-flex min-h-12 items-center underline underline-offset-4"
          >
            {t("message")}
          </Link>
        </section>
      </Band>
    </main>
  );
}
