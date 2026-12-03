import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import {
  ChatIcon,
  CheckIcon,
  ClockIcon,
  ErrorIcon,
  EuroIcon,
  GridIcon,
  LockIcon,
  PersonIcon,
  PhoneIcon,
  ShieldIcon,
  StarIcon,
} from "@/components/icons";
import { Band, ButtonLink, Eyebrow, SiteHero } from "@/components/site/blocks";
import { feePercentages, kindsOfHelp } from "@/modules/site";

import { callNorra } from "../../_chrome/call-norra";
import { websiteRobots } from "../../_chrome/website-index";

/** Page title and description (`Site.howItWorks`). */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Site.howItWorks");
  return { title: t("metaTitle"), description: t("metaDescription"), robots: websiteRobots() };
}

/** One step: the text and the icon in the corner of its card. */
interface Step {
  readonly title: string;
  readonly text: string;
  readonly icon: ReactNode;
}

/** The steps as a timeline: navy number squares joined by a sky-blue line, a card per step. */
function Timeline({
  steps,
  label,
  className,
}: {
  steps: readonly Step[];
  label: string;
  className: string;
}) {
  return (
    <ol aria-label={label} className={className}>
      {steps.map((step, index) => (
        <li key={step.title} className="flex gap-4">
          <span className="flex shrink-0 flex-col items-center">
            <span
              aria-hidden="true"
              className="on-dark flex size-12 items-center justify-center rounded-full bg-secondary text-figure text-secondary-foreground"
            >
              {index + 1}
            </span>
            {index < steps.length - 1 ? (
              <span aria-hidden="true" className="w-0.5 flex-1 bg-sky" />
            ) : null}
          </span>
          <div className="mb-4 flex flex-1 items-start justify-between gap-4 bg-card p-5 rounded-card">
            <div className="flex flex-col gap-2">
              <h3 className="text-h3">{step.title}</h3>
              <p>{step.text}</p>
            </div>
            <span
              aria-hidden="true"
              className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-band tablet:flex"
            >
              {step.icon}
            </span>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** `/zo-werkt-het` (W2, INT-01): every step for both sides, with a switch that works without JavaScript; public. */
export default async function HowItWorksPage() {
  const t = await getTranslations("Site.howItWorks");
  const shared = await getTranslations("Site.shared");
  const [call, kinds, fee] = await Promise.all([
    callNorra("/contact"),
    kindsOfHelp(),
    feePercentages(),
  ]);
  // BUSINESS RULE: the youngest provider age follows the categories (16 for most kinds).
  const minAge = Math.min(...kinds.map((kind) => kind.minProviderAge));

  const seekIcons = [
    <PersonIcon key="1" />,
    <GridIcon key="2" />,
    <ChatIcon key="3" />,
    <PersonIcon key="4" />,
    <PhoneIcon key="5" />,
    <LockIcon key="6" />,
    <CheckIcon key="7" />,
    <StarIcon key="8" />,
  ];
  const offerIcons = [
    <PersonIcon key="1" />,
    <ShieldIcon key="2" />,
    <ChatIcon key="3" />,
    <PhoneIcon key="4" />,
    <ClockIcon key="5" />,
    <EuroIcon key="6" />,
  ];
  const seek = seekIcons.map((icon, index) => {
    const n = String(index + 1);
    return {
      title: t(`steps.seek${n}` as "steps.seek1"),
      text: t(`steps.seek${n}Text` as "steps.seek1Text"),
      icon,
    };
  });
  const offer = offerIcons.map((icon, index) => {
    const n = String(index + 1);
    return {
      title: t(`steps.offer${n}` as "steps.offer2"),
      text: t(`steps.offer${n}Text` as "steps.offer1Text", { age: minAge, fee: fee.provider }),
      icon,
    };
  });

  const linkClass = "inline-flex min-h-12 items-center font-semibold underline underline-offset-4";

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <SiteHero
        eyebrow={<Eyebrow>{t("hero.eyebrow")}</Eyebrow>}
        title={t("hero.title")}
        intro={t("hero.intro")}
      />

      <Band tone="page" labelledBy="steps-title">
        <h2 id="steps-title" className="sr-only">
          {t("steps.title")}
        </h2>
        <div className="group/how grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-6">
            <fieldset className="flex w-fit gap-1 rounded-full bg-card p-1">
              <legend className="sr-only">{t("steps.switchLabel")}</legend>
              {(["seek", "offer"] as const).map((side) => (
                <label
                  key={side}
                  className="flex min-h-12 cursor-pointer items-center rounded-full px-5 font-semibold transition-colors hover:text-violet has-checked:bg-secondary has-checked:text-secondary-foreground has-checked:hover:text-secondary-foreground has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ring"
                >
                  <input
                    type="radio"
                    name="steps-side"
                    value={side}
                    defaultChecked={side === "seek"}
                    className="sr-only"
                  />
                  {t(`steps.${side}`)}
                </label>
              ))}
            </fieldset>
            <Timeline
              steps={seek}
              label={t("steps.seekList")}
              className="flex flex-col group-has-[input[value=offer]:checked]/how:hidden"
            />
            <Timeline
              steps={offer}
              label={t("steps.offerList")}
              className="hidden flex-col group-has-[input[value=offer]:checked]/how:flex"
            />
          </div>

          <aside
            aria-labelledby="side-title"
            className="flex flex-col gap-4 tablet:order-first lg:order-none lg:mt-19"
          >
            <div className="flex flex-col gap-3 bg-band p-6 text-ink rounded-card">
              <h2 id="side-title" className="text-h3">
                {t("side.title")}
              </h2>
              <p className="group-has-[input[value=offer]:checked]/how:hidden">{t("side.text")}</p>
              <ButtonLink
                href="/registreren/hulp-zoeken?via=website_help"
                variant="ink"
                className="group-has-[input[value=offer]:checked]/how:hidden"
              >
                {shared("cta.findHelp")}
              </ButtonLink>
              <ButtonLink
                href="/registreren/helpen?via=website_help"
                variant="ink"
                className="hidden group-has-[input[value=offer]:checked]/how:inline-flex"
              >
                {shared("cta.offerHelp")}
              </ButtonLink>
            </div>
            <div className="flex flex-col gap-1 bg-card p-5 rounded-card">
              <p className="font-semibold">{t("side.questions")}</p>
              <a href={call.href} className={`${linkClass} gap-2`}>
                <PhoneIcon size={20} />
                {call.number}
              </a>
              <Link href="/veelgestelde-vragen" prefetch={false} className={linkClass}>
                {t("side.faq")}
              </Link>
            </div>
          </aside>
        </div>

        <div className="flex flex-col gap-4 bg-card p-6 lg:flex-row lg:items-center lg:justify-between rounded-card">
          <div className="flex gap-3">
            <ShieldIcon className="mt-1" />
            <div className="flex flex-col gap-1">
              <p className="font-semibold">{t("safety.title")}</p>
              <p>{t("safety.text")}</p>
            </div>
          </div>
          <ButtonLink
            href="/veiligheid"
            variant="secondary"
            className="shrink-0 self-start lg:self-auto"
          >
            {t("safety.action")}
          </ButtonLink>
        </div>
      </Band>

      <Band tone="ice" labelledBy="scope-title">
        <h2 id="scope-title" className="text-h2">
          {t("scope.title")}
        </h2>
        <div className="grid grid-cols-1 gap-4 tablet:grid-cols-2">
          <div className="flex flex-col gap-3 bg-card p-6 rounded-card">
            <h3 className="text-h3">{t("scope.does")}</h3>
            <ul className="flex flex-col border-t border-border">
              {(["does1", "does2", "does3", "does4"] as const).map((key) => (
                <li key={key} className="flex gap-3 border-b border-border py-3 last:border-b-0">
                  <span
                    aria-hidden="true"
                    className="on-dark flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground"
                  >
                    <CheckIcon size={16} />
                  </span>
                  {t(`scope.${key}`)}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 bg-card p-6 rounded-card">
            <h3 className="text-h3">{t("scope.doesNot")}</h3>
            <ul className="flex flex-col border-t border-border">
              {(["doesNot1", "doesNot2", "doesNot3", "doesNot4"] as const).map((key) => (
                <li key={key} className="flex gap-3 border-b border-border py-3 last:border-b-0">
                  <ErrorIcon size={22} className="shrink-0" />
                  {t(`scope.${key}`)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>
    </main>
  );
}
