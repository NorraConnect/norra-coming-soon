import { useId } from "react";

const STAR = "M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6L2.5 9.5l6.6-.8z";

/**
 * Five soft yellow stars with rounded points, filled up to `value` (4,6 fills four and a half), with
 * the short score next to them ("4,6/5"). The stars are decoration; screen
 * readers hear `label` ("4,6 van 5 sterren") instead.
 */
export function StarRating({
  value,
  short,
  label,
}: {
  value: number;
  /** The visible score, e.g. "4,6/5". */
  short: string;
  /** The full score for screen readers, e.g. "4,6 van 5 sterren". */
  label: string;
}) {
  const id = useId();
  return (
    <span className="inline-flex items-center gap-1 lg:gap-1.5">
      <span aria-hidden="true" className="inline-flex gap-px">
        {[0, 1, 2, 3, 4].map((index) => {
          const fill = Math.max(0, Math.min(1, value - index));
          const clipId = `${id}-star-${String(index)}`;
          return (
            <svg key={index} viewBox="0 0 24 24" className="size-2.5 tablet:size-3.5 lg:size-[1.1rem]">
              <defs>
                <clipPath id={clipId}>
                  <rect width={24 * fill} height="24" />
                </clipPath>
              </defs>
              {/* A stroke in the fill colour rounds the points of the star. */}
              <path d={STAR} fill="#ebe8f2" stroke="#ebe8f2" strokeWidth="2" strokeLinejoin="round" />
              <path
                d={STAR}
                fill="#fcd447"
                stroke="#fcd447"
                strokeWidth="2"
                strokeLinejoin="round"
                clipPath={`url(#${clipId})`}
              />
            </svg>
          );
        })}
      </span>
      <span aria-hidden="true" className="font-bold">
        {short}
      </span>
      <span className="sr-only">{label}</span>
    </span>
  );
}
