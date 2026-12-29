import type { ReactNode } from "react";

import type { KindCode } from "@/modules/site";

/** One drawing per kind of help. */
const DRAWINGS: Readonly<Record<KindCode, ReactNode>> = {
  // A shopping bag.
  home_help: (
    <>
      <path d="M84 86 C78 64 84 52 92 48 C94 62 98 72 96 86Z" strokeWidth="3.5" strokeLinejoin="round" className="fill-card stroke-primary" />
      <path d="M112 86 L124 50 C130 46 138 50 136 57 L126 86Z" strokeWidth="3.5" className="fill-card stroke-primary" />
      <path d="M122 62 L131 65 M118 73 L128 76" strokeWidth="3" strokeLinecap="round" className="stroke-primary" />
      <path d="M62 84 L138 84 L131 148 L69 148Z" strokeWidth="4" strokeLinejoin="round" className="fill-accent stroke-primary" />
      <path d="M84 97 C84 124 116 124 116 97" fill="none" strokeWidth="4" strokeLinecap="round" className="stroke-primary" />
    </>
  ),
  // A cup of coffee.
  companionship: (
    <>
      <path d="M62 84 L128 84 C128 120 116 136 95 136 C74 136 62 120 62 84Z" strokeWidth="4" strokeLinejoin="round" className="fill-accent stroke-primary" />
      <path d="M127 92 C150 88 150 118 121 116" fill="none" strokeWidth="4" className="stroke-primary" />
      <path d="M50 143 C70 152 122 152 142 143" fill="none" strokeWidth="4.5" strokeLinecap="round" className="stroke-primary" />
      <path d="M82 73 C76 63 88 59 82 48 M105 73 C99 63 111 59 105 48" fill="none" strokeWidth="3.5" strokeLinecap="round" className="stroke-primary" />
    </>
  ),
  // A bus.
  outside_support: (
    <>
      <path d="M47 78 C47 71 51 67 57 67 L141 67 C149 67 152 73 153 81 L155 133 L47 133Z" strokeWidth="4" strokeLinejoin="round" className="fill-accent stroke-primary" />
      <path d="M56 78 L76 78 L76 99 L56 99Z M83 78 L103 78 L103 99 L83 99Z M110 78 L122 78 L122 125 L110 125Z M129 78 L143 78 L146 99 L129 99Z" strokeWidth="3.5" strokeLinejoin="round" className="fill-card stroke-primary" />
      <circle cx="70" cy="135" r="11" className="fill-primary" />
      <circle cx="134" cy="135" r="11" className="fill-primary" />
    </>
  ),
  // A video call on a tablet.
  digital_help: (
    <>
      <rect x="60" y="46" width="80" height="106" rx="9" className="fill-primary" />
      <rect x="68" y="55" width="64" height="80" className="fill-accent" />
      <path d="M75 135 C77 117 88 111 100 111 C112 111 123 117 125 135Z" strokeWidth="3" className="fill-card stroke-primary" />
      <circle cx="100" cy="90" r="17" strokeWidth="3" className="fill-card stroke-primary" />
      <path d="M92 96 C96 102 104 102 108 96" fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-primary" />
      <path d="M84 84 C86 69 114 69 116 84 C108 81 98 81 92 77 C90 81 88 83 84 84Z" className="fill-primary" />
      <circle cx="100" cy="144" r="3" className="fill-card" />
    </>
  ),
  // A letter in an envelope.
  admin_help: (
    <>
      <path d="M63 62 L132 54 L137 96 L67 102Z" strokeWidth="3.5" strokeLinejoin="round" className="fill-card stroke-primary" />
      <path d="M75 72 L121 67 M77 81 L112 77" strokeWidth="3" strokeLinecap="round" className="stroke-primary" />
      <path d="M48 86 L100 122 L152 86 L152 147 L48 147Z" strokeWidth="4" strokeLinejoin="round" className="fill-accent stroke-primary" />
      <path d="M48 147 L86 113 M152 147 L114 113" fill="none" strokeWidth="3.5" className="stroke-primary" />
    </>
  ),
  // A house.
  other: (
    <>
      <path d="M118 58 L118 46 L130 46 L130 70" strokeWidth="3.5" className="fill-card stroke-primary" />
      <path d="M62 92 L62 147 L138 147 L138 92" strokeWidth="4" strokeLinejoin="round" className="fill-card stroke-primary" />
      <path d="M51 95 L100 49 L149 95Z" strokeWidth="4" strokeLinejoin="round" className="fill-accent stroke-primary" />
      <path d="M89 147 L89 114 C89 103 111 103 111 114 L111 147Z" className="fill-primary" />
      <path d="M69 106 L81 106 L81 121 L69 121Z M119 106 L131 106 L131 121 L119 121Z" strokeWidth="3" className="fill-accent stroke-primary" />
    </>
  ),
};

/** The id of the filter that gives the drawings their slightly unsteady pencil line. */
const PENCIL_FILTER_ID = "pencil";

/** Put this once on a page that shows `KindDrawing`; it draws nothing itself. */
export function PencilFilter() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <defs>
        <filter id={PENCIL_FILTER_ID} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" />
        </filter>
      </defs>
    </svg>
  );
}

/** The hand-drawn picture of a kind of help. Decoration: the name is always next to it. */
export function KindDrawing({ code }: { code: KindCode }) {
  return (
    <svg viewBox="42 40 116 116" aria-hidden="true">
      <g filter={`url(#${PENCIL_FILTER_ID})`}>{DRAWINGS[code]}</g>
    </svg>
  );
}
