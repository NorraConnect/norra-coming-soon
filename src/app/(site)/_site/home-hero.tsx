"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { ArrowRightIcon, CheckIcon, PhoneIcon } from "@/components/icons";
import { SoftGround } from "@/components/site/soft-ground";
import { StarRating } from "@/components/site/star-rating";
import { cn } from "@/lib/utils";

/** One photo of the hero card, with what happened in it (fictitious examples). */
export interface HeroSlide {
  readonly img: { readonly src: string; readonly width: number; readonly height: number };
  readonly alt: string;
  /** service_categories.code: the colour of the card and the label. */
  readonly kind: string;
  readonly kindName: string;
  readonly title: string;
  readonly helper: string;
  /** "4,6" */
  readonly score: string;
  readonly result: string;
  readonly price: number;
  readonly place: string;
}

type Mode = "seek" | "offer";

/** The texts of the hero, already translated on the server. */
export interface HeroTexts {
  readonly label: string;
  readonly switchLabel: string;
  readonly hint: string;
  readonly seek: {
    readonly tab: string;
    readonly title: string;
    readonly intro: string;
    readonly cta1: string;
    readonly cta2: string;
    readonly callLead: string;
    readonly callLink: string;
  };
  readonly offer: {
    readonly tab: string;
    readonly title: string;
    readonly intro: string;
    readonly cta1: string;
    readonly cta2: string;
  };
  readonly card: {
    readonly label: string;
    readonly screened: string;
    readonly requestIn: string;
    readonly earned: string;
    readonly rating: string;
    readonly photos: string;
    readonly photo: string;
    readonly pause: string;
    readonly play: string;
    readonly prev: string;
    readonly next: string;
  };
}

/**
 * Where the buttons go, per side (feedback Luuk, 4 December): both "Ik zoek
 * hulp" buttons open the page about asking for help, "Meld u aan" opens the
 * page about helping.
 */
const LINKS = {
  seek: { cta1: "/hulp-vragen", cta2: "/hulp-vragen#mantelzorger" },
  offer: { cta1: "/helpen", cta2: "/zo-werkt-het" },
} as const;

/** How long one photo stays (ms). */
const DURATION = 6000;
/** Remembers that the visitor has seen the "Kies hier wat bij u past" label. */
const SEEN_KEY = "norra-keuze-gezien";

/** Fills `{name}`-style placeholders. */
function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

/** Counts up from 0 to `to` when it changes (shows the amount at once with reduced motion). */
function useCountUp(to: number, run: boolean): number {
  const [value, setValue] = useState(to);
  useEffect(() => {
    if (!run) {
      setValue(to);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / 900);
      setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
    };
  }, [to, run]);
  return value;
}

/**
 * The home page hero (feedback Luuk, 3 December): a switch between "Ik zoek
 * hulp" and "Ik wil helpen" that changes the title, intro and buttons, and a
 * photo card in the colour of the kind of help that changes every 6 seconds.
 * WCAG 2.2.2: the card has a pause button, and it stops on hover, when the tab
 * is hidden and with "prefers-reduced-motion". A tap on the right half of the
 * card shows the next example, on the left half the previous one (for phones,
 * where there is no hover). `#helpen` in the address opens the helper side.
 */
export function HomeHero({
  texts,
  slides,
  phone,
}: {
  texts: HeroTexts;
  slides: readonly HeroSlide[];
  phone: { readonly href: string; readonly number: string };
}) {
  const [mode, setMode] = useState<Mode>("seek");
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hint, setHint] = useState(false);
  const hintTimer = useRef<number | undefined>(undefined);

  const hideHint = useCallback(() => {
    setHint(false);
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Storage can be blocked; the label then simply shows again next time.
    }
  }, []);

  // Start: reduced motion, the side from the address, and the label on a first visit.
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(motion.matches);
    if (motion.matches) setPaused(true);
    const fromHash = () => {
      if (window.location.hash === "#helpen") setMode("offer");
      else if (window.location.hash === "#hulp-vragen") setMode("seek");
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    let seen = false;
    try {
      seen = localStorage.getItem(SEEN_KEY) === "1";
    } catch {
      seen = false;
    }
    if (!seen) {
      setHint(true);
      hintTimer.current = window.setTimeout(hideHint, 12000);
    }
    return () => {
      window.removeEventListener("hashchange", fromHash);
      window.clearTimeout(hintTimer.current);
    };
  }, [hideHint]);

  // Hold the card while the tab is hidden.
  useEffect(() => {
    const onVisibility = () => {
      setHeld(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // The next photo after DURATION, unless paused or held.
  useEffect(() => {
    if (paused || held) return;
    const timer = window.setTimeout(() => {
      setCurrent((index) => (index + 1) % slides.length);
    }, DURATION);
    return () => {
      window.clearTimeout(timer);
    };
  }, [current, paused, held, slides.length]);

  const slide = slides[current] ?? slides[0];
  const amount = useCountUp(slide?.price ?? 0, !reduced);
  if (!slide) return null;

  const side = texts[mode];
  const choose = (next: Mode) => {
    setMode(next);
    hideHint();
  };

  return (
    <section aria-label={texts.label} className="soft-ground">
      <SoftGround />
      <div className="mx-auto grid w-full max-w-page grid-cols-[minmax(0,1fr)] items-center gap-11 page-gutter pt-10 pb-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-10 lg:pt-16 lg:pb-36">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex flex-col items-start">
            <div
              role="group"
              aria-label={texts.switchLabel}
              data-mode={mode}
              className={cn("hero-switch", hint && !reduced && "hero-switch-attention")}
            >
              <span aria-hidden="true" className="hero-switch-thumb" />
              {(["seek", "offer"] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={mode === key}
                  onClick={() => {
                    choose(key);
                  }}
                >
                  {texts[key].tab}
                </button>
              ))}
            </div>
            {hint ? (
              <span className="hero-hint">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 19V5M6 11l6-6 6 6" />
                </svg>
                {texts.hint}
              </span>
            ) : null}
          </div>

          <div key={mode} className="hero-swap flex flex-col gap-6">
            <h1 className="max-w-[16em] text-[clamp(2rem,4vw,3rem)] leading-[1.12] font-bold tracking-[-0.02em] text-ink [text-wrap:balance]">
              {side.title}
            </h1>
            <p className="max-w-[34rem] text-[1.1rem] text-ink-soft">{side.intro}</p>
            {/* The two "Ik zoek hulp" buttons side by side from tablet width (feedback Luuk). */}
            <div
              className={cn(
                "flex flex-col gap-3",
                mode === "seek" ? "tablet:grid tablet:grid-cols-2" : "tablet:flex-row tablet:flex-wrap",
              )}
            >
              <Link
                href={LINKS[mode].cta1}
                prefetch={false}
                className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-control border-2 border-ink bg-ink px-5 py-2 text-center leading-snug font-bold text-white no-underline transition-colors hover:border-ink-hover hover:bg-ink-hover"
              >
                {side.cta1}
                <ArrowRightIcon size={18} className="shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={LINKS[mode].cta2}
                prefetch={false}
                className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-control border-2 border-lilac bg-card px-5 py-2 text-center leading-snug font-bold text-ink no-underline transition-colors hover:border-ink hover:bg-soft-top"
              >
                {side.cta2}
                <ArrowRightIcon size={18} className="shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            {mode === "seek" ? (
              <p className="flex items-start gap-2 text-ink-soft">
                <PhoneIcon size={18} className="mt-1" />
                <span>
                  {texts.seek.callLead}{" "}
                  <a href={phone.href} className="font-bold text-violet underline underline-offset-4">
                    {texts.seek.callLink}
                  </a>
                  : <span className="whitespace-nowrap">{phone.number}</span>
                </span>
              </p>
            ) : null}
          </div>
        </div>

        <div
          className="min-w-0"
          onMouseEnter={() => {
            setHeld(true);
          }}
          onMouseLeave={() => {
            setHeld(document.hidden);
          }}
        >
          <article
            aria-label={texts.card.label}
            data-dienst={slide.kind}
            className="relative flex flex-col overflow-hidden rounded-card bg-dienst-solid text-white shadow-[0_30px_60px_-34px_rgba(38,29,79,0.55)] transition-colors duration-700"
          >
            <div className="relative m-3 mb-0 aspect-[16/10] overflow-hidden rounded-card bg-black/20">
              {slides.map((item, index) => (
                // eslint-disable-next-line @next/next/no-img-element -- plain img for the crossfade; the files are already sized
                <img
                  key={item.img.src}
                  src={item.img.src}
                  width={item.img.width}
                  height={item.img.height}
                  alt={index === current ? item.alt : ""}
                  aria-hidden={index === current ? undefined : true}
                  decoding="async"
                  loading={index === 0 ? "eager" : "lazy"}
                  className={cn("hero-photo", index === current && "hero-photo-on")}
                />
              ))}
              <span
                key={`tag-${String(current)}`}
                className="hero-swap absolute top-3.5 left-3.5 z-10 inline-flex max-w-[calc(100%-1.75rem)] items-center gap-2 rounded-[0.5rem] bg-card px-3 py-1.5 font-bold text-foreground shadow-badge"
              >
                <span aria-hidden="true" className="size-3 shrink-0 rounded-full bg-dienst-solid" />
                {slide.kindName}
              </span>
            </div>
            <div key={`${mode}-${String(current)}`} className="hero-swap flex flex-col gap-3 px-5 pt-5 pb-6 tablet:px-6">
              <p className="text-[1.4rem] leading-tight font-bold">{slide.title}</p>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.92rem]">
                {mode === "seek" ? (
                  <>
                    <span>{fill(texts.card.screened, { name: slide.helper })}</span>
                    <StarRating
                      value={Number(slide.score.replace(",", "."))}
                      short={`${slide.score}/5`}
                      label={fill(texts.card.rating, { score: slide.score })}
                    />
                  </>
                ) : (
                  <span>{fill(texts.card.requestIn, { place: slide.place, name: slide.helper })}</span>
                )}
              </p>
              <p className="flex items-start gap-3 font-semibold">
                <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white/20">
                  <CheckIcon size={14} />
                </span>
                <span>
                  {fill(texts.card.earned, { name: slide.helper, amount: `€ ${String(amount)}` })}
                </span>
              </p>
              <p className="flex items-start gap-3 font-semibold">
                <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white/20">
                  <CheckIcon size={14} />
                </span>
                <span>{slide.result}</span>
              </p>
            </div>
            {/* Tap left for the previous example, right for the next one. */}
            <div className="absolute inset-0 z-20 grid grid-cols-2">
              {(["prev", "next"] as const).map((way) => (
                <button
                  key={way}
                  type="button"
                  aria-label={texts.card[way]}
                  onClick={() => {
                    setCurrent((index) =>
                      way === "next" ? (index + 1) % slides.length : (index - 1 + slides.length) % slides.length,
                    );
                  }}
                  className="cursor-pointer rounded-card bg-transparent focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white"
                />
              ))}
            </div>
          </article>
          <div className={cn("mt-5 flex flex-wrap items-center gap-4", (paused || held) && "hero-paused")}>
            <div role="group" aria-label={texts.card.photos} className="flex gap-1.5">
              {slides.map((item, index) => (
                <button
                  key={item.img.src}
                  type="button"
                  aria-label={fill(texts.card.photo, { n: index + 1, kind: item.kindName })}
                  aria-current={index === current}
                  onClick={() => {
                    setCurrent(index);
                  }}
                  className={cn(
                    "hero-dot",
                    index < current && "hero-dot-done",
                    index === current && "hero-dot-active",
                  )}
                >
                  <span key={index === current ? `on-${String(current)}` : "off"} />
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-pressed={paused}
              onClick={() => {
                setPaused((value) => !value);
              }}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border-2 border-lilac bg-card px-3 text-sm font-semibold text-violet hover:border-violet"
            >
              <svg viewBox="0 0 10 10" aria-hidden="true" className="size-3 fill-current">
                {paused ? (
                  <path d="M2 1l7 4-7 4z" />
                ) : (
                  <>
                    <rect x="1" y="1" width="3" height="8" />
                    <rect x="6" y="1" width="3" height="8" />
                  </>
                )}
              </svg>
              {paused ? texts.card.play : texts.card.pause}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
