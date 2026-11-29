import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const VARIANTS = {
  /** A white panel on the page colour (account, admin details). */
  boxed: "gap-4 bg-card p-6",
  /** Sections separated by a night-blue line (one-task pages with several parts). */
  divided: "gap-4 border-t-2 border-foreground pt-6",
  /** Highlighted panel: "your turn" (Hoe ging het?, Je startcode, Terugblik). */
  highlight:
    "relative mt-4 ml-4 gap-4 border-3 border-foreground bg-card p-6 before:absolute before:-top-5 before:-left-5 before:-z-10 before:size-16 before:bg-primary",
  /** Plain text sections (legal and information pages). */
  plain: "gap-3",
} as const;

/**
 * A page section with an h2. With an `id` the section is labelled by its
 * heading (WCAG 1.3.1, landmarks for screen readers).
 */
export function Section({
  id,
  title,
  variant = "boxed",
  children,
}: {
  readonly id?: string;
  readonly title: string;
  readonly variant?: keyof typeof VARIANTS;
  readonly children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={cn("flex flex-col", VARIANTS[variant])}>
      <h2 id={id} className="text-h3">
        {title}
      </h2>
      {children}
    </section>
  );
}
