/**
 * The home page in one drawing.
 *
 * Their name comes from Matthew 3:12 — the wheat gathered into the garner —
 * and their banner line comes from John 6:12, "gather up the fragments that
 * remain, that nothing be lost." The one picture they reach for on their own
 * site is a gabled house at dusk with the light pouring out of an arched door.
 *
 * So: the house draws itself in gold line, the lamp comes on inside the arch,
 * and the scattered fragments drift in from the edges and settle into two
 * streams running into the doorway. Nothing lost.
 *
 * Only ONE copy of this is ever rendered, so the gradient ids are safe.
 */

/** x, y of where a fragment comes to rest; dx, dy of where it drifts in from. */
type Shard = { x: number; y: number; dx: number; dy: number; r: number; s: number; d: number };

const shards: Shard[] = [
  // the stream coming in from the left
  { x: 108, y: 196, dx: -150, dy: -70, r: -28, s: 15, d: 0.0 },
  { x: 166, y: 251, dx: -170, dy: -34, r: 22, s: 11, d: 0.1 },
  { x: 142, y: 318, dx: -190, dy: 24, r: -14, s: 13, d: 0.2 },
  { x: 206, y: 364, dx: -160, dy: 60, r: 36, s: 9, d: 0.3 },
  { x: 180, y: 430, dx: -140, dy: 88, r: -31, s: 12, d: 0.4 },
  { x: 246, y: 466, dx: -120, dy: 104, r: 17, s: 8, d: 0.5 },
  { x: 258, y: 522, dx: -108, dy: 120, r: -24, s: 10, d: 0.6 },
  // the stream coming in from the right
  { x: 694, y: 180, dx: 164, dy: -84, r: 26, s: 13, d: 0.05 },
  { x: 638, y: 240, dx: 182, dy: -40, r: -19, s: 10, d: 0.15 },
  { x: 672, y: 306, dx: 196, dy: 18, r: 33, s: 14, d: 0.25 },
  { x: 606, y: 352, dx: 168, dy: 54, r: -12, s: 9, d: 0.35 },
  { x: 634, y: 422, dx: 148, dy: 86, r: 29, s: 12, d: 0.45 },
  { x: 566, y: 462, dx: 126, dy: 102, r: -35, s: 8, d: 0.55 },
  { x: 548, y: 520, dx: 112, dy: 118, r: 20, s: 11, d: 0.65 },
  // a few that have almost reached the door
  { x: 318, y: 546, dx: -74, dy: 56, r: 12, s: 7, d: 0.72 },
  { x: 486, y: 548, dx: 72, dy: 58, r: -16, s: 7, d: 0.78 },
];

export default function StoreHouse({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 600"
      className={className}
      role="img"
      aria-label="A storehouse drawn in gold line on deep navy, its arched doorway lit from inside, with scattered fragments gathering in from both sides toward the open door."
    >
      <defs>
        <radialGradient id="sh-lamp" cx="50%" cy="78%" r="62%">
          <stop offset="0%" stopColor="var(--glow)" stopOpacity="0.95" />
          <stop offset="48%" stopColor="var(--gold)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sh-spill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--glow)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sh-halo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
        </linearGradient>
        {/* keeps the doorway light inside the arch */}
        <clipPath id="sh-arch">
          <path d="M294 566 V404 a106 106 0 0 1 212 0 V566 Z" />
        </clipPath>
      </defs>

      {/* the light the house throws onto the ground in front of it */}
      <g className="lamp">
        <path d="M294 566 L186 600 L614 600 L506 566 Z" fill="url(#sh-spill)" />
        <ellipse cx="400" cy="372" rx="300" ry="230" fill="url(#sh-halo)" />
      </g>

      {/* the gathering fragments */}
      <g>
        {shards.map((f, i) => (
          <g
            key={i}
            className="fragment"
            style={
              {
                "--dx": `${f.dx}px`,
                "--dy": `${f.dy}px`,
                "--dr": `${f.r}deg`,
                animationDelay: `${f.d}s`,
                transformOrigin: `${f.x}px ${f.y}px`,
              } as React.CSSProperties
            }
          >
            <path
              d={`M${f.x} ${f.y - f.s} L${f.x + f.s * 0.82} ${f.y + f.s * 0.3} L${f.x + f.s * 0.2} ${
                f.y + f.s
              } L${f.x - f.s * 0.78} ${f.y + f.s * 0.42} Z`}
              fill="var(--gold)"
              opacity={0.34 + (i % 4) * 0.16}
            />
          </g>
        ))}
      </g>

      {/* the house */}
      <g
        className="house-line"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="3"
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        {/* gable and walls */}
        <path d="M232 566 V300 L400 150 L568 300 V566" />
        {/* the eave line across the front */}
        <path d="M206 306 L400 133 L594 306" strokeWidth="5" />
        {/* the ground */}
        <path d="M120 566 H680" strokeWidth="2" opacity="0.5" />
        {/* the arched doorway */}
        <path d="M294 566 V404 a106 106 0 0 1 212 0 V566" strokeWidth="4" />
        {/* the vent in the gable, the way a storehouse has one */}
        <path d="M400 206 l34 34 l-34 34 l-34 -34 Z" strokeWidth="3" />
      </g>

      {/* the lamp inside the arch */}
      <g clipPath="url(#sh-arch)" className="lamp">
        <rect x="294" y="290" width="212" height="276" fill="url(#sh-lamp)" />
        {/* the door standing open */}
        <path d="M400 566 V318" stroke="var(--night)" strokeWidth="3" opacity="0.45" />
      </g>
    </svg>
  );
}
