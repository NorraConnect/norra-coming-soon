import { cn } from "@/lib/utils";

/**
 * The icons of the website. All decoration: the word next to an icon always
 * says the same, so they are hidden from screen readers.
 */
interface IconProps {
  readonly className?: string;
}

const PHONE_PATH =
  "M21 16.5v3a2 2 0 0 1-2.2 2A18 18 0 0 1 2.5 5.2A2 2 0 0 1 4.5 3h3a1.5 1.5 0 0 1 1.5 1.3c.1 1 .4 2 .7 2.9a1.5 1.5 0 0 1-.3 1.6L8.1 10.1a14 14 0 0 0 5.8 5.8l1.3-1.3a1.5 1.5 0 0 1 1.6-.3c.9.3 1.9.6 2.9.7a1.5 1.5 0 0 1 1.3 1.5z";

/** A telephone receiver. */
export function PhoneIcon({ className }: IconProps) {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d={PHONE_PATH} />
    </svg>
  );
}

/** Three lines: open the menu. */
export function MenuIcon({ className }: IconProps) {
  return (
    <svg
      width="22"
      height="18"
      viewBox="0 0 22 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d="M2 2H20M2 9H20M2 16H20" />
    </svg>
  );
}

/** A cross: close the menu. */
export function CloseIcon({ className }: IconProps) {
  return (
    <svg
      width="22"
      height="18"
      viewBox="0 0 22 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d="M4 2L18 16M18 2L4 16" />
    </svg>
  );
}

/** A small arrow to the right: this row is a link. */
export function ChevronRightIcon({ className }: IconProps) {
  return (
    <svg
      width="12"
      height="20"
      viewBox="0 0 12 20"
      fill="none"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0 stroke-primary", className)}
    >
      <path d="M2 2L10 10L2 18" />
    </svg>
  );
}

/** A check mark on a green disc, in front of a list item. */
export function CheckDisc({ className }: IconProps) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true" className={className}>
      <circle cx="15" cy="15" r="15" className="fill-accent" />
      <path
        d="M8.5 15.5l4.5 4.5 8.5-9"
        fill="none"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-accent-foreground"
      />
    </svg>
  );
}

/** A cross on a white disc, in front of something Norra does not do. */
export function CrossDisc({ className }: IconProps) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true" className={className}>
      <circle cx="15" cy="15" r="14" strokeWidth="2" className="fill-card stroke-[#b9b2aa]" />
      <path
        d="M10.5 10.5L19.5 19.5M19.5 10.5L10.5 19.5"
        fill="none"
        strokeWidth="2.6"
        strokeLinecap="round"
        className="stroke-accent-foreground"
      />
    </svg>
  );
}

/** The plus of a question; turned into a cross while the answer is open. */
export function PlusDisc() {
  return (
    <svg width="38" height="38" viewBox="0 0 36 36" aria-hidden="true" className="plus-icon">
      <circle cx="18" cy="18" r="18" className="fill-accent" />
      <path
        d="M18 10V26M10 18H26"
        strokeWidth="2.6"
        strokeLinecap="round"
        className="stroke-accent-foreground"
      />
    </svg>
  );
}

const TRUST_SHAPES = {
  shield: (
    <>
      <path d="M27 14L38 18V27C38 34 33 38.5 27 41C21 38.5 16 34 16 27V18Z" />
      <path d="M22 27L25.5 30.5L32.5 23" />
    </>
  ),
  lock: (
    <>
      <rect x="16.5" y="25" width="21" height="15" rx="3" />
      <path d="M21 25V20.5C21 12.5 33 12.5 33 20.5V25" />
      <path d="M27 31V34" />
    </>
  ),
  phone: <path transform="translate(15 14.5)" d={PHONE_PATH} />,
} as const;

/** A line icon on a light green disc, for the three promises under the top of the home page. */
export function TrustIcon({ shape }: { shape: keyof typeof TRUST_SHAPES }) {
  return (
    <svg
      width="54"
      height="54"
      viewBox="0 0 54 54"
      fill="none"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 stroke-primary"
    >
      <circle cx="27" cy="27" r="27" stroke="none" className="fill-accent-light" />
      {TRUST_SHAPES[shape]}
    </svg>
  );
}
