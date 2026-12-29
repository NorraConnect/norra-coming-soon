import { MAP_PLACES, MAP_VIEW, mapTiles, projectToMap } from "./map";

/** Where a place name sits relative to its dot, in map pixels. */
interface LabelPlacement {
  readonly dx: number;
  readonly dy: number;
  readonly anchor: "start" | "middle" | "end";
}

/** Right of the dot, unless that would collide with a neighbour or the edge. */
const DEFAULT_LABEL: LabelPlacement = { dx: 15, dy: 0, anchor: "start" };

const LABEL_PLACEMENT: Readonly<Record<string, LabelPlacement>> = {
  // Next to Macharen and the right edge: above the dot.
  Ravenstein: { dx: 10, dy: -26, anchor: "end" },
  // Right of Berghem's name and near the edge: below the dot.
  Herpen: { dx: 0, dy: 28, anchor: "middle" },
};

/**
 * The pilot region on /over-norra as a real street map (feedback 29 November
 * 2026, instead of a drawn sketch): the same OpenStreetMap tiles as the map
 * of /hulpvragen, served by Norra itself so a visitor's browser never
 * contacts OpenStreetMap, with a dot and the name of each of the twelve places. Decoration
 * next to the list of places, so hidden from screen readers; positioned with
 * SVG attributes only (the CSP blocks inline styles).
 */
export function RegionMap({
  attribution,
}: {
  /** "Kaartgegevens van" + the linked "OpenStreetMap", and the screen-reader note for the new tab. */
  attribution: { text: string; link: string; newTab: string };
}) {
  return (
    <figure className="relative">
      <svg
        viewBox={`${String(MAP_VIEW.x)} ${String(MAP_VIEW.y)} ${String(MAP_VIEW.width)} ${String(MAP_VIEW.height)}`}
        aria-hidden="true"
        focusable="false"
        className="h-auto w-full rounded-[22px] bg-accent-light"
      >
        {mapTiles().map((tile) => (
          <image key={tile.href} href={tile.href} x={tile.x} y={tile.y} width={256} height={256} />
        ))}
        {MAP_PLACES.map((place) => {
          const point = projectToMap(place.lat, place.lon);
          const label = LABEL_PLACEMENT[place.name] ?? DEFAULT_LABEL;
          return (
            <g key={place.name}>
              <circle
                cx={point.x}
                cy={point.y}
                r={9}
                className="fill-primary stroke-card"
                strokeWidth={3}
              />
              {/* A white halo behind the name keeps it readable on top of the tiles. */}
              <text
                x={point.x + label.dx}
                y={point.y + label.dy}
                textAnchor={label.anchor}
                dy="0.35em"
                fontSize={place.name === "Oss" ? 30 : 24}
                fontWeight={600}
                paintOrder="stroke"
                strokeWidth={6}
                strokeLinejoin="round"
                className="fill-foreground stroke-card"
              >
                {place.name}
              </text>
            </g>
          );
        })}
      </svg>
      {/* Feedback 29 November: a small credit on the map itself; the link opens in a new tab so the site stays open. */}
      <figcaption className="absolute right-0 bottom-0 rounded-tl-lg rounded-br-[22px] bg-card/85 pr-4 pl-2 py-0.5 text-[14px] leading-snug text-foreground">
        {attribution.text}{" "}
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          {attribution.link}
          <span className="sr-only"> {attribution.newTab}</span>
        </a>
      </figcaption>
    </figure>
  );
}
