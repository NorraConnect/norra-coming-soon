import type { SVGProps } from "react";

import { cn } from "@/lib/utils";

/**
 * The Norra icon set, drawn as in the design boards (norra-design/screens/0-*):
 * a 24 px grid, 2 px stroke, square caps and mitred joins, in the text colour.
 * Icons are decorative (`aria-hidden`); a visible word always carries the
 * meaning (norra-design/docs/01: never colour or an icon alone).
 */
type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & { readonly size?: number };

function Icon({
  size = 22,
  className,
  children,
  ...props
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      {...props}
    >
      {children}
    </svg>
  );
}

/** Phone ("Bel Norra"). */
export function PhoneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 3h4l2 5-3 2a11 11 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" />
    </Icon>
  );
}

/** Check mark: done, settled, success. */
export function CheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 12.5l5 5L20 6.5" />
    </Icon>
  );
}

/** Arrow to the right: next step, "your turn", a link onward. */
export function ArrowRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </Icon>
  );
}

/** Arrow to the left: back. */
export function ArrowLeftIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M20 12H5" />
      <path d="M11 6l-6 6 6 6" />
    </Icon>
  );
}

/** Calendar: when, appointments. */
export function CalendarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="5" width="18" height="16" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </Icon>
  );
}

/** Chevron down: an open/close toggle. */
export function ChevronDownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 9l6 6 6-6" />
    </Icon>
  );
}

/** Clock: duration, waiting. */
export function ClockIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </Icon>
  );
}

/** Person: the account, a care recipient. */
export function PersonIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
    </Icon>
  );
}

/** Grid: the overview (Mijn overzicht). */
export function GridIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </Icon>
  );
}

/** Three lines: the menu ("Meer"). */
export function MenuIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </Icon>
  );
}

/** Speech bubble: chat, help and contact. */
export function ChatIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 4h18v13H9l-6 4z" />
    </Icon>
  );
}

/** Euro sign: price, money. */
export function EuroIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M17 6.5A7 7 0 1 0 17 17.5" />
      <path d="M4 10h9M4 14h9" />
    </Icon>
  );
}

/** Info square: a neutral notice. */
export function InfoIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="3" width="18" height="18" />
      <path d="M12 11v6M12 7v.5" />
    </Icon>
  );
}

/** Crossed square: an error that blocks. */
export function ErrorIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="3" width="18" height="18" />
      <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" />
    </Icon>
  );
}

/** Warning triangle: a problem, or something to check. */
export function WarningIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 3L2 21h20z" />
      <path d="M12 10v5M12 18v.5" />
    </Icon>
  );
}

/** Padlock: protected data, payment held safely. */
export function LockIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4" y="10" width="16" height="11" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </Icon>
  );
}

/** Magnifier: search. */
export function SearchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L21 21" />
    </Icon>
  );
}

/** Shield: screening, safety. */
export function ShieldIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 2l8 3v7c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V5z" />
    </Icon>
  );
}

/** Map pin: place. */
export function PinIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 22s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12z" />
      <rect x="10" y="8" width="4" height="4" />
    </Icon>
  );
}

/** Ruler: how long. */
export function RulerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 17l14-14 4 4L7 21z" />
      <path d="M7 13l2 2M10 10l2 2M13 7l2 2" />
    </Icon>
  );
}

/** Dash: expired, stopped. */
export function DashIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 12h14" />
    </Icon>
  );
}

/** Play: in progress. */
export function PlayIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7 4v16l13-8z" />
    </Icon>
  );
}

/** Star: reviews. */
export function StarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6L2.5 9.5l6.6-.8z" />
    </Icon>
  );
}

/** House: home, the website. */
export function HomeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 11l9-8 9 8" />
      <path d="M5 9.5V21h14V9.5" />
    </Icon>
  );
}

/** Envelope: e-mail. */
export function MailIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3 6l9 7 9-7" />
    </Icon>
  );
}

/** Cross: close a full-screen menu. */
export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Icon>
  );
}
