"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

/** One card of the row, rendered on the server. */
export interface DeckItem {
  readonly code: string;
  readonly name: string;
  readonly card: ReactNode;
}

/** The texts of the row, already translated on the server. */
export interface DeckTexts {
  readonly label: string;
  readonly dots: string;
  readonly prev: string;
  readonly next: string;
  /** "{n} van {total}" */
  readonly position: string;
}

/**
 * "Waar kunt u hulp bij krijgen?" as one row that runs on endlessly (feedback
 * Luuk, 3 December): after card 6 comes card 1. Swipe, drag with the mouse,
 * the arrow buttons, the arrow keys or the coloured dots. The card in the
 * middle comes forward a little. A hidden copy of the row on both sides makes
 * the loop; once scrolling stops the row jumps back to the same card in the
 * middle copy, which looks identical. While dragging, links do not open, so a
 * swipe never opens a page by accident.
 */
export function KindsDeck({ items, texts }: { items: readonly DeckItem[]; texts: DeckTexts }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const count = items.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track || count === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const all = Array.from(track.children) as HTMLElement[];

    // The copies are for the eye only: out of the tab order.
    all.forEach((li, index) => {
      if (index < count || index >= 2 * count) {
        li.querySelectorAll("a").forEach((a) => {
          a.tabIndex = -1;
        });
      }
    });

    const setWidth = () => (all[count]?.offsetLeft ?? 0) - (all[0]?.offsetLeft ?? 0);
    const centerOf = (k: number) => {
      const li = all[k];
      return li ? li.offsetLeft + li.offsetWidth / 2 - track.clientWidth / 2 : 0;
    };
    const currentAbs = () => {
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let distance = Infinity;
      all.forEach((li, k) => {
        const d = Math.abs(li.offsetLeft + li.offsetWidth / 2 - mid);
        if (d < distance) {
          distance = d;
          best = k;
        }
      });
      return best;
    };
    const goAbs = (k: number, instant = false) => {
      const target = Math.max(0, Math.min(all.length - 1, k));
      track.scrollTo({ left: centerOf(target), behavior: instant || reduce ? "auto" : "smooth" });
    };
    const goReal = (i: number) => {
      const cur = currentAbs();
      const options = [i, i + count, i + 2 * count];
      const best = options.reduce((a, b) => (Math.abs(b - cur) < Math.abs(a - cur) ? b : a));
      goAbs(best);
    };

    let activeAbs = -1;
    const render = () => {
      const k = currentAbs();
      if (k !== activeAbs) {
        all[activeAbs]?.classList.remove("is-active");
        all[k]?.classList.add("is-active");
        activeAbs = k;
      }
      setActive(k % count);
    };
    const recentre = () => {
      if (track.classList.contains("dragging")) return;
      const k = currentAbs();
      if (k < count) track.scrollLeft += setWidth();
      else if (k >= 2 * count) track.scrollLeft -= setWidth();
    };

    let frame = 0;
    let idle = 0;
    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          render();
        });
      }
      window.clearTimeout(idle);
      idle = window.setTimeout(recentre, 140);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    const onResize = () => {
      goAbs(count + (activeAbs % count), true);
    };
    window.addEventListener("resize", onResize);

    // Drag with the mouse; touch uses the browser's own swipe.
    let down = false;
    let moved = 0;
    let startX = 0;
    let startLeft = 0;
    let lastX = 0;
    let lastT = 0;
    let velocity = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true;
      moved = 0;
      startX = lastX = e.clientX;
      startLeft = track.scrollLeft;
      lastT = performance.now();
      velocity = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 4) track.classList.add("dragging");
      track.scrollLeft = startLeft - dx;
      const now = performance.now();
      velocity = (e.clientX - lastX) / Math.max(1, now - lastT);
      lastX = e.clientX;
      lastT = now;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      if (!track.classList.contains("dragging")) return;
      // Keep the links unclickable until the click that follows this drag has passed.
      track.classList.add("nolink");
      window.setTimeout(() => {
        track.classList.remove("nolink");
      }, 120);
      track.classList.remove("dragging");
      const first = all[0];
      const second = all[1];
      if (!first || !second) return;
      const step = second.offsetLeft - first.offsetLeft;
      const mid = track.scrollLeft + track.clientWidth / 2 - velocity * 200;
      goAbs(Math.round((mid - (first.offsetLeft + first.offsetWidth / 2)) / step));
    };
    const onClickCapture = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    // Touch: once a swipe moves the row, links stay unclickable until shortly after.
    let touching = false;
    let touchLeft = 0;
    let touchTimer = 0;
    const onTouchDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      touching = true;
      touchLeft = track.scrollLeft;
    };
    const onTouchScroll = () => {
      if (touching && Math.abs(track.scrollLeft - touchLeft) > 8) track.classList.add("nolink");
    };
    const onTouchUp = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || !touching) return;
      touching = false;
      window.clearTimeout(touchTimer);
      touchTimer = window.setTimeout(() => {
        track.classList.remove("nolink");
      }, 350);
    };
    const onDragStart = (e: DragEvent) => {
      e.preventDefault();
    };
    track.addEventListener("dragstart", onDragStart);
    track.addEventListener("pointerdown", onDown);
    track.addEventListener("pointerdown", onTouchDown);
    track.addEventListener("scroll", onTouchScroll, { passive: true });
    track.addEventListener("click", onClickCapture, true);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointerup", onTouchUp);
    window.addEventListener("pointercancel", onTouchUp);

    // The buttons, dots and arrow keys talk to the row through these.
    const controls = track.closest("[data-deck]");
    const onControl = (e: Event) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-go]");
      if (!target) return;
      const go = target.dataset.go;
      if (go === "prev") goAbs(currentAbs() - 1);
      else if (go === "next") goAbs(currentAbs() + 1);
      else if (go !== undefined) goReal(Number(go));
    };
    const onKey = (e: Event) => {
      const key = (e as KeyboardEvent).key;
      if (key === "ArrowRight") {
        goAbs(currentAbs() + 1);
        e.preventDefault();
      } else if (key === "ArrowLeft") {
        goAbs(currentAbs() - 1);
        e.preventDefault();
      }
    };
    controls?.addEventListener("click", onControl);
    controls?.addEventListener("keydown", onKey);

    // Start with card 1 in the middle copy (card 2 centred on wide screens, so 1-2-3 are in view).
    goAbs(count + (track.clientWidth > 900 ? 1 : 0), true);
    render();

    return () => {
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("dragstart", onDragStart);
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("pointerdown", onTouchDown);
      track.removeEventListener("scroll", onTouchScroll);
      track.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointerup", onTouchUp);
      window.removeEventListener("pointercancel", onTouchUp);
      window.removeEventListener("resize", onResize);
      controls?.removeEventListener("click", onControl);
      controls?.removeEventListener("keydown", onKey);
      window.clearTimeout(idle);
      window.clearTimeout(touchTimer);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  const copies = [0, 1, 2] as const;
  const current = items[active];
  return (
    <div data-deck="" className="flex flex-col gap-2">
      <div
        role="region"
        aria-roledescription="carrousel"
        aria-label={texts.label}
        className="kinds-deck"
      >
        <ul ref={trackRef} className="kinds-track">
          {copies.map((copy) =>
            items.map((item) => (
              <li
                key={`${String(copy)}-${item.code}`}
                data-dienst={item.code}
                aria-hidden={copy === 1 ? undefined : true}
              >
                {item.card}
              </li>
            )),
          )}
        </ul>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label={texts.dots} className="flex items-center gap-2">
          {items.map((item, index) => (
            <button
              key={item.code}
              type="button"
              data-go={index}
              data-dienst={item.code}
              aria-label={item.name}
              aria-current={index === active}
              className={cn("kinds-dot bg-dienst-solid", index === active && "kinds-dot-on")}
            />
          ))}
        </div>
        <p aria-live="polite" className="order-first basis-full font-bold tablet:order-none tablet:basis-auto">
          {current?.name}
          <span className="ml-2 font-normal text-muted-foreground tabular-nums">
            {texts.position
              .replace("{n}", String(active + 1))
              .replace("{total}", String(count))}
          </span>
        </p>
        <div className="flex gap-2.5">
          <button type="button" data-go="prev" aria-label={texts.prev} className="kinds-nav">
            <ArrowLeftIcon size={22} />
          </button>
          <button type="button" data-go="next" aria-label={texts.next} className="kinds-nav">
            <ArrowRightIcon size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}
