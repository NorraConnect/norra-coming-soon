import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { ButtonLink, ClosingPanel, PageHead, emphasis } from "@/components/site/blocks";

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
  const call = callNorra("/contact");
  const answered = await Promise.all(TOPICS.map((topic) => siteQuestions(topic.questions)));
  const topics = TOPICS.map((topic, index) => ({
    key: topic.key,
    anchor: topic.anchor,
    title: t(`topics.${topic.key}`),
    questions: answered[index] ?? [],
  }));

  return (
    <main id="main-content" className="flex-1">
      <PageHead title={t.rich("title", emphasis)} intro={t("intro")} />
      <FaqSearch topics={topics} />
      <ClosingPanel
        id="not-listed-title"
        title={t.rich("notListed", emphasis)}
        text={t("callText")}
      >
        <ButtonLink href={call.href}>{call.number}</ButtonLink>
        <ButtonLink href="/contact" variant="outline">
          {t("message")}
        </ButtonLink>
      </ClosingPanel>
    </main>
  );
}
