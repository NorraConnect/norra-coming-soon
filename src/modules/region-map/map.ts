import { assetPath } from "@/lib/asset-path";

/**
 * The map of /hulpvragen (feedback 14 November 2026): fixed OpenStreetMap
 * tiles of the pilot region with one marker per place. Pure functions, so the
 * projection and the counting are unit tested.
 *
 * PRIVACY: a help request is shown on the map by its place only (the place of
 * the list card), never by address or postcode; the coordinates below are the
 * public town centres, rounded.
 */

/** Zoom level and tile range of `public/images/kaart` (tooling/fetch-map-tiles.mjs). */
export const MAP_TILES: {
  readonly zoom: number;
  readonly x: readonly [number, number];
  readonly y: readonly [number, number];
} = { zoom: 12, x: [2109, 2112], y: [1355, 1358] };

/** Tile size in pixels. */
const TILE = 256;

/** The part of the tile mosaic that is shown (SVG viewBox, in mosaic pixels). */
export const MAP_VIEW = { x: 100, y: 230, width: 860, height: 645 } as const;

/** One place of the pilot region (spec 00, `pilot_region_places`) with its town centre. */
export interface MapPlace {
  readonly name: string;
  readonly lat: number;
  readonly lon: number;
}

export const MAP_PLACES: readonly MapPlace[] = [
  { name: "Oss", lat: 51.765, lon: 5.518 },
  { name: "Heesch", lat: 51.734, lon: 5.527 },
  { name: "Berghem", lat: 51.77, lon: 5.57 },
  { name: "Schaijk", lat: 51.746, lon: 5.632 },
  { name: "Ravenstein", lat: 51.796, lon: 5.65 },
  { name: "Herpen", lat: 51.773, lon: 5.64 },
  { name: "Geffen", lat: 51.738, lon: 5.466 },
  { name: "Nuland", lat: 51.722, lon: 5.433 },
  { name: "Lith", lat: 51.806, lon: 5.437 },
  { name: "Lithoijen", lat: 51.804, lon: 5.478 },
  { name: "Macharen", lat: 51.795, lon: 5.57 },
  { name: "Megen", lat: 51.822, lon: 5.565 },
];

/** The key of help requests in a place that is not on the map. */
export const OTHER_PLACES = "overig";

/**
 * Web Mercator: a latitude and longitude as pixels in the tile mosaic, with
 * the top-left corner of tile (`MAP_TILES.x[0]`, `MAP_TILES.y[0]`) as 0,0.
 */
export function projectToMap(lat: number, lon: number): { x: number; y: number } {
  const scale = 2 ** MAP_TILES.zoom * TILE;
  const rad = (lat * Math.PI) / 180;
  const x = ((lon + 180) / 360) * scale;
  const y = ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * scale;
  return { x: x - MAP_TILES.x[0] * TILE, y: y - MAP_TILES.y[0] * TILE };
}

/** The tiles of the mosaic with their position, for `<image>` elements. */
export function mapTiles(): { href: string; x: number; y: number }[] {
  const tiles: { href: string; x: number; y: number }[] = [];
  for (let x = MAP_TILES.x[0]; x <= MAP_TILES.x[1]; x += 1) {
    for (let y = MAP_TILES.y[0]; y <= MAP_TILES.y[1]; y += 1) {
      tiles.push({
        href: assetPath(`/images/kaart/${String(MAP_TILES.zoom)}-${String(x)}-${String(y)}.png`),
        x: (x - MAP_TILES.x[0]) * TILE,
        y: (y - MAP_TILES.y[0]) * TILE,
      });
    }
  }
  return tiles;
}

/** The place on the map a card belongs to: its own name, or `OTHER_PLACES`. */
export function mapPlaceOf(city: string): string {
  const wanted = city.trim().toLocaleLowerCase("nl");
  return (
    MAP_PLACES.find((place) => place.name.toLocaleLowerCase("nl") === wanted)?.name ?? OTHER_PLACES
  );
}

/** How many help requests each place has, and how many lie outside the map. */
export function countByPlace(cities: readonly string[]): {
  readonly perPlace: ReadonlyMap<string, number>;
  readonly other: number;
} {
  const perPlace = new Map<string, number>();
  let other = 0;
  for (const city of cities) {
    const place = mapPlaceOf(city);
    if (place === OTHER_PLACES) other += 1;
    else perPlace.set(place, (perPlace.get(place) ?? 0) + 1);
  }
  return { perPlace, other };
}

/** A `plaats` search parameter as a known place, `OTHER_PLACES` or null. */
export function placeFromParam(value: unknown): string | null {
  if (typeof value !== "string") return null;
  if (value === OTHER_PLACES) return OTHER_PLACES;
  const place = mapPlaceOf(value);
  return place === OTHER_PLACES ? null : place;
}
