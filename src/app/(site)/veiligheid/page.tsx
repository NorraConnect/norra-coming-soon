import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import {
  ArrowRightIcon,
  ChatIcon,
  CheckIcon,
  ChevronDownIcon,
  EuroIcon,
  LockIcon,
  PersonIcon,
  PhoneIcon,
  ShieldIcon,
  StarIcon,
} from "@/components/icons";
import {
  Band,
  BandHeading,
  CardGrid,
  ClosingCta,
  Eyebrow,
  IconCard,
  PhotoFrame,
  QuestionsBlock,
  SiteHero,
} from "@/components/site/blocks";
import { kindsOfHelp } from "@/modules/site";

import { callNorra } from "../../_chrome/call-norra";
import { siteQuestions } from "../_site/questions";
import { websiteRobots } from "../../_chrome/website-index";

/** Page title and description (`Site.safety`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.safety");
  return { title: t("metaTitle"), description: t("metaDescription"), robots: websiteRobots() };
}

/** Link style of the website: underlined, at least 48 px high. */
const TEXT_LINK = "inline-flex min-h-12 items-center font-semibold underline underline-offset-4";

/** One of the three groups of checks ("Hulpaanbieders", "Hulpvragers", "Hulpvragen"). */
interface CheckGroup {
  readonly title: string;
  readonly items: readonly string[];
}

/**
 * "Wat Norra controleert": three cards side by side from tablet width; on
 * phones the design folds them into disclosures (the first one open). Only
 * one of the two renders at a time (display: none hides the other from
 * assistive technology too).
 */
async function Checks({ groups }: { groups: readonly CheckGroup[] }) {
  const t = await getTranslations("Site.safety.checks");
  const list = (items: readonly string[]) => (
    <ul className="flex flex-col">
      {items.map((item) => (
        <li key={item} className="flex gap-3 border-b border-border py-2 last:border-b-0">
          <CheckIcon size={18} className="mt-1" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <>
      <div className="flex flex-col gap-3 tablet:hidden">
        {groups.map((group, index) => (
          <details key={group.title} open={index === 0} className="group bg-card">
            <summary className="grid min-h-14 cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 px-5 py-3 [&::-webkit-details-marker]:hidden">
              <h3 className="font-semibold">{group.title}</h3>
              <span className="col-start-1 text-sm text-muted-foreground">
                {t("count", { count: group.items.length })}
              </span>
              <span
                aria-hidden="true"
                className="col-start-2 row-span-2 row-start-1 flex items-center gap-2 text-sm font-semibold"
              >
                <span className="group-open:hidden">{t("open")}</span>
                <span className="hidden group-open:inline">{t("close")}</span>
                <ChevronDownIcon size={20} className="transition-transform group-open:rotate-180" />
              </span>
            </summary>
            <div className="border-t border-border px-5 pb-4">{list(group.items)}</div>
          </details>
        ))}
      </div>
      <div className="hidden grid-cols-2 items-start gap-4 tablet:grid lg:grid-cols-3">
        {groups.map((group) => (
          <div
            key={group.title}
            className="flex flex-col gap-3 border-t-4 border-secondary bg-card p-6 rounded-card"
          >
            <h3 className="text-h3">{group.title}</h3>
            {list(group.items)}
          </div>
        ))}
      </div>
    </>
  );
}

/** "Zo blijft elke afspraak veilig": five moments on a vertical line, a photo beside it on desktop. */
async function Moments() {
  const t = await getTranslations("Site.safety.moments");
  const moments: readonly { icon: ReactNode; title: string; text: string }[] = [
    { icon: <LockIcon />, title: t("address"), text: t("addressText") },
    { icon: <ChatIcon />, title: t("chat"), text: t("chatText") },
    { icon: <PhoneIcon />, title: t("call"), text: t("callText") },
    { icon: <CheckIcon />, title: t("code"), text: t("codeText") },
    { icon: <StarIcon />, title: t("finish"), text: t("finishText") },
  ];
  return (
    <Band tone="page" labelledBy="moments-title">
      <BandHeading id="moments-title" title={t("title")} intro={t("intro")} />
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <ol className="flex flex-col gap-4">
          {moments.map((moment) => (
            <li
              key={moment.title}
              className="relative flex gap-4 before:absolute before:top-11 before:-bottom-4 before:left-[1.3rem] before:w-0.5 before:bg-sky last:before:hidden"
            >
              <span
                aria-hidden="true"
                className="on-dark relative flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground"
              >
                {moment.icon}
              </span>
              <div className="flex flex-1 flex-col gap-1 bg-card p-5 rounded-card">
                <h3 className="font-semibold">{moment.title}</h3>
                <p>{moment.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <PhotoFrame
          photo="companionship"
          alt={t("photoAlt")}
          sizes="(min-width: 1024px) 440px, 100vw"
          className="hidden lg:block"
        />
      </div>
    </Band>
  );
}

/** "Uw geld is veilig": the four steps of the money, numbered on phones, with icons and arrows on desktop. */
async function Money() {
  const t = await getTranslations("Site.safety.money");
  const steps: readonly { icon: ReactNode; title: string; text: string }[] = [
    { icon: <PersonIcon />, title: t("pay"), text: t("payText") },
    { icon: <LockIcon />, title: t("held"), text: t("heldText") },
    { icon: <CheckIcon />, title: t("done"), text: t("doneText") },
    { icon: <EuroIcon />, title: t("paidOut"), text: t("paidOutText") },
  ];
  return (
    <Band tone="navy" labelledBy="money-title" className="">
      <BandHeading id="money-title" title={t("title")} intro={t("intro")} />
      <ol className="grid grid-cols-1 gap-3 tablet:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="relative flex gap-4 rounded-card bg-white/10 p-5 lg:flex-col lg:gap-3"
          >
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary font-bold lg:hidden"
            >
              {index + 1}
            </span>
            <span aria-hidden="true" className="hidden text-accent lg:block">
              {step.icon}
            </span>
            <span className="flex flex-col gap-1">
              <span className="font-semibold">{step.title}</span>
              <span>{step.text}</span>
            </span>
            {index < steps.length - 1 ? (
              <ArrowRightIcon
                aria-hidden="true"
                className="absolute top-1/2 -right-8 hidden -translate-y-1/2 lg:block"
              />
            ) : null}
          </li>
        ))}
      </ol>
      <p>
        <Link href="/kosten" prefetch={false} className={TEXT_LINK}>
          {t("more")}
        </Link>
      </p>
    </Band>
  );
}

/** "Uw gegevens": three cards; the design leaves this block out on phones (privacy is in the footer). */
async function PersonalData() {
  const t = await getTranslations("Site.safety.data");
  return (
    <Band tone="ice" labelledBy="data-title" className="hidden tablet:block">
      <h2 id="data-title" className="text-h2">
        {t("title")}
      </h2>
      <CardGrid>
        <IconCard icon={<LockIcon />} title={t("minimal")} text={t("minimalText")} />
        <IconCard icon={<ShieldIcon />} title={t("noCopy")} text={t("noCopyText")} />
        <IconCard icon={<LockIcon />} title={t("encrypted")} text={t("encryptedText")} />
      </CardGrid>
      <p>
        <Link href="/privacy" className={TEXT_LINK}>
          {t("privacy")}
        </Link>
      </p>
    </Band>
  );
}

/** "Als er iets niet goed gaat": the ways to get help. 112 is shown in the app (urgent report), not on the website. */
async function Trouble({ number }: { number: string }) {
  const t = await getTranslations("Site.safety.trouble");
  return (
    <Band tone="page" labelledBy="trouble-title">
      <h2 id="trouble-title" className="text-h2">
        {t("title")}
      </h2>
      <CardGrid>
        <IconCard icon={<PhoneIcon />} title={t("call")} text={t("callText", { number })} />
        <IconCard icon={<ChatIcon />} title={t("report")} text={t("reportText")} />
        <IconCard icon={<LockIcon />} title={t("held")} text={t("heldText")} />
      </CardGrid>
      <p>
        <Link href="/contact#klachten" prefetch={false} className={TEXT_LINK}>
          {t("complaints")}
        </Link>
      </p>
    </Band>
  );
}

/** `/veiligheid` (W5, INT-01): checks, safety moments, money, data and what to do when something goes wrong; public. */
export default async function SafetyPage() {
  const t = await getTranslations("Site.safety");
  const shared = await getTranslations("Site.shared");
  const [call, kinds, questions] = await Promise.all([
    callNorra("/contact"),
    kindsOfHelp(),
    siteQuestions(["breaksAgreements", "goesWrong", "noShow", "insured"]),
  ]);
  // BUSINESS RULE: the ages follow services.min_provider_age (16, or 18 for administrative help).
  const ages = kinds.map((kind) => kind.minProviderAge);
  const minAge = Math.min(...ages);
  const adminAge =
    kinds.find((kind) => kind.code === "admin_help")?.minProviderAge ?? Math.max(...ages);

  const checks = (group: "providers" | "requesters" | "requests", keys: readonly string[]) => ({
    title: t(`checks.${group}.title`),
    items: keys.map((key) =>
      t(`checks.${group}.${key}` as "checks.providers.e", { minAge, adminAge }),
    ),
  });

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <SiteHero
        eyebrow={<Eyebrow>{t("hero.eyebrow")}</Eyebrow>}
        title={t("hero.title")}
        intro={t("hero.intro")}
        photo="doorstep"
        photoAlt={t("hero.photoAlt")}
      />

      <Band tone="ice" labelledBy="checks-title">
        <BandHeading id="checks-title" title={t("checks.title")} intro={t("checks.intro")} />
        <Checks
          groups={[
            checks("providers", ["a", "b", "c", "d", "e"]),
            checks("requesters", ["a", "b", "c"]),
            checks("requests", ["a", "b", "c"]),
          ]}
        />
      </Band>

      <Moments />
      <Money />
      <PersonalData />
      <Trouble number={call.number} />

      <Band tone="white" labelledBy="faq-title">
        <QuestionsBlock
          id="faq-title"
          title={shared("cta.questions")}
          questions={questions}
          more={{ href: "/veelgestelde-vragen", label: shared("cta.allQuestions") }}
        />
        <ClosingCta
          title={t("closing.title")}
          text={t("closing.text")}
          action={{
            href: "/registreren/hulp-zoeken?via=website_help",
            label: shared("cta.findHelp"),
          }}
          call={{ href: call.href, label: shared("cta.orCall", { number: call.number }) }}
        />
      </Band>
    </main>
  );
}
