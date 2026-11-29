import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

// Pastel surfaces for initials (norra-design S4: "initialen in een pastel vlak,
// nooit een grijs silhouet"). Decoration only; the name is always written out.
const PASTELS = ["digital_help", "outside_support", "home_help", "admin_help", "companionship"];

/** "Emma V." → "EV": the letters on the pastel square when there is no photo. */
export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part.replace(/[^\p{L}]/gu, "").charAt(0))
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toLocaleUpperCase("nl");
}

/** The same name always gets the same pastel, so a card does not change colour on reload. */
function pastelFor(name: string): string {
  let sum = 0;
  for (const char of name) sum += char.codePointAt(0) ?? 0;
  return PASTELS[sum % PASTELS.length] ?? "digital_help";
}

/**
 * The square photo of a person, or their initials on a pastel square.
 * `photo` is the rendered `<img>` (the caller decides on alt text and source).
 */
export function ProfileAvatar({
  name,
  photo,
  className,
}: {
  name: string;
  photo?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("size-20 shrink-0 overflow-hidden", className)}>
      {photo ?? (
        <span
          aria-hidden="true"
          data-dienst={pastelFor(name)}
          className="flex size-full items-center justify-center bg-dienst-bg text-figure text-[1.556rem] lg:text-[2.222rem]"
        >
          {initialsOf(name)}
        </span>
      )}
    </div>
  );
}

/**
 * A person card to compare people side by side (norra-design S4): who (photo
 * or initials, name, age tag, reviews), about (bio, video, message) and, on a
 * light surface, the agreement part (`aside`: distance, price, status,
 * buttons). Every card has the same order, so the price and the actions are
 * always in the same place. Two columns from tablet width on; the photo gets
 * its own column on desktop.
 */
export function ProfileCard({
  headingId,
  headingLevel = 3,
  name,
  ageLabel,
  photo,
  reviews,
  children,
  aside,
  testId,
}: {
  headingId: string;
  headingLevel?: 2 | 3;
  name: string;
  /** "18+" or "16–17 jaar", shown as a small tag after the name. */
  ageLabel?: string | undefined;
  photo?: ReactNode;
  /** The review line and the link to the reviews. */
  reviews?: ReactNode;
  /** Bio, video and message, in that order. */
  children?: ReactNode;
  aside: ReactNode;
  testId?: string | undefined;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article
      aria-labelledby={headingId}
      data-testid={testId}
      className="grid grid-cols-[minmax(0,1fr)] bg-card tablet:grid-cols-[minmax(0,1fr)_minmax(14rem,20rem)]"
    >
      <div className="flex flex-col gap-4 p-5 tablet:p-6 lg:grid lg:grid-cols-[8rem_minmax(0,1fr)] lg:items-start lg:gap-x-6">
        <div className="flex items-center gap-4 lg:contents">
          <ProfileAvatar name={name} photo={photo} className="lg:row-span-2 lg:size-32" />
          <div className="flex min-w-0 flex-col gap-1 lg:col-start-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Heading id={headingId} className="text-h3">
                {name}
              </Heading>
              {ageLabel ? (
                <span className="rounded-tag border border-foreground px-2 text-sm">
                  {ageLabel}
                </span>
              ) : null}
            </div>
            {reviews}
          </div>
        </div>
        {children ? (
          <div className="flex min-w-0 flex-col gap-4 lg:col-start-2">{children}</div>
        ) : null}
      </div>
      <div className="flex min-w-0 flex-col gap-4 border-t border-border bg-surface-subtle p-5 tablet:border-t-0 tablet:border-l tablet:p-6 [&_.btn]:w-full rounded-card">
        {aside}
      </div>
    </article>
  );
}
