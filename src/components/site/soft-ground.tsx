/**
 * The decoration of a soft ground: two blurred light spots and, with `wave`,
 * the moving wave at the bottom. Put it inside an element with the
 * `soft-ground` class (see globals.css); it is hidden from screen readers.
 * The front wave takes the colour of the section below by itself.
 */
export function SoftGround({ wave = true }: { wave?: boolean }) {
  return (
    <>
      <span aria-hidden="true" className="soft-glow soft-glow-a" />
      <span aria-hidden="true" className="soft-glow soft-glow-b" />
      {wave ? (
        <span aria-hidden="true" className="soft-wave">
          <svg className="soft-wave-back" viewBox="0 0 2880 80" preserveAspectRatio="none">
            <path d="M0 40 C 240 0, 480 80, 720 40 S 1200 0, 1440 40 S 1920 80, 2160 40 S 2640 0, 2880 40 V80 H0Z" />
          </svg>
          <svg className="soft-wave-front" viewBox="0 0 2880 80" preserveAspectRatio="none">
            <path d="M0 55 C 360 20, 1080 90, 1440 55 C 1800 20, 2520 90, 2880 55 V80 H0Z" />
          </svg>
        </span>
      ) : null}
    </>
  );
}
