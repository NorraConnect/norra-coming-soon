"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type Side = "seek" | "offer";

/** The texts of the block, already translated on the server. */
export interface HowTexts {
  readonly title: string;
  readonly switchLabel: string;
  readonly seek: string;
  readonly offer: string;
  readonly seekLabel: string;
  readonly offerLabel: string;
  readonly seekSteps: readonly string[];
  readonly offerSteps: readonly string[];
  readonly more: string;
}

/** Time a step stays lit, and the pause after the last one (ms). */
const STEP = 1200;
const REST = 2400;

/**
 * "Zo werkt het" on the home page (feedback Luuk, 3 December): only the step
 * titles in white cards, 8 for help seekers and 6 for helpers. Once in view
 * the steps light up one after another with a progress bar above them; it
 * pauses on hover and while the tab is hidden, starts again on a switch of
 * side, and stands still (all steps done) with reduced motion.
 */
export function HowSteps({ texts }: { texts: HowTexts }) {
  const [side, setSide] = useState<Side>("seek");
  const [index, setIndex] = useState(-1);
  const [started, setStarted] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [held, setHeld] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const steps = side === "seek" ? texts.seekSteps : texts.offerSteps;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(motion);
    const root = rootRef.current;
    if (!root) return;
    if (!("IntersectionObserver" in window)) {
      setStarted(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          setStarted(true);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(root);
    const onVisibility = () => {
      setHeld(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!started || reduced || held) return;
    const last = index >= steps.length - 1;
    const timer = window.setTimeout(
      () => {
        setIndex(last ? 0 : index + 1);
      },
      index === -1 ? 600 : last ? REST : STEP,
    );
    return () => {
      window.clearTimeout(timer);
    };
  }, [started, reduced, held, index, steps.length]);

  const shown = reduced ? steps.length - 1 : index;
  const progress = started && shown >= 0 ? ((shown + 1) / steps.length) * 100 : 0;

  return (
    <div ref={rootRef} className="flex flex-col gap-6">
      <h2 id="how-title" className="text-h2 text-ink">
        {texts.title}
      </h2>
      <div role="group" aria-label={texts.switchLabel} data-mode={side} className="hero-switch self-start">
        <span aria-hidden="true" className="hero-switch-thumb" />
        {(["seek", "offer"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={side === key}
            onClick={() => {
              setSide(key);
              setIndex(-1);
            }}
          >
            {texts[key]}
          </button>
        ))}
      </div>
      <div aria-hidden="true" className="how-progress">
        <span className={cn("how-progress-bar", progressClass(progress))} />
      </div>
      <ol
        aria-label={side === "seek" ? texts.seekLabel : texts.offerLabel}
        className={cn(
          "grid grid-cols-1 gap-4 tablet:grid-cols-2",
          side === "seek" ? "lg:grid-cols-4" : "lg:grid-cols-3",
          started && "how-play",
        )}
        onMouseEnter={() => {
          setHeld(true);
        }}
        onMouseLeave={() => {
          setHeld(document.hidden);
        }}
      >
        {steps.map((step, k) => (
          <li
            key={`${side}-${step}`}
            className={cn(
              "how-step",
              k === shown && !reduced && "how-step-on",
              (k < shown || (reduced && started)) && "how-step-done",
            )}
          >
            <span aria-hidden="true" className="how-num">
              {k + 1}
            </span>
            <h3 className="text-[1.056rem] leading-snug font-bold">{step}</h3>
          </li>
        ))}
      </ol>
      <p>
        <Link
          href="/zo-werkt-het"
          prefetch={false}
          className="inline-flex min-h-12 items-center font-semibold text-violet underline underline-offset-4"
        >
          {texts.more}
        </Link>
      </p>
    </div>
  );
}

/**
 * The progress bar width as one of a fixed set of classes, rounded to the
 * nearest eighth: no inline styles (CSP), and 6 or 8 steps fit well enough.
 */
function progressClass(percent: number): string {
  if (percent <= 0) return "w-0";
  const steps = ["w-1/8", "w-2/8", "w-3/8", "w-4/8", "w-5/8", "w-6/8", "w-7/8", "w-full"];
  return steps[Math.min(7, Math.max(0, Math.round((percent / 100) * 8) - 1))] ?? "w-full";
}
