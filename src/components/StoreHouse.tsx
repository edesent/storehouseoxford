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
 * streams running into the open door. Nothing lost.
 *
 * Only ONE copy of this is ever rendered, so the gradient ids are safe.
 */

/** x, y of where a fragment comes to rest; dx, dy of where it drifts in from. */
type Shard = { x: number; y: number; dx: number; dy: number; r: number; s: number; d: number };

const shards: Shard[] = [
  // the stream coming in from the left
  { x: 44, y: 150, dx: -140, dy: -80, r: -28, s: 17, d: 0.0 },
  { x: 108, y: 232, dx: -170, dy: -40, r: 22, s: 12, d: 0.08 },
  { x: 58, y: 322, dx: -195, dy: 20, r: -14, s: 15, d: 0.16 },
  { x: 128, y: 392, dx: -180, dy: 62, r: 36, s: 10, d: 0.24 },
  { x: 72, y: 474, dx: -160, dy: 96, r: -31, s: 14, d: 0.32 },
  { x: 158, y: 520, dx: -140, dy: 112, r: 17, s: 9, d: 0.4 },
  { x: 106, y: 596, dx: -126, dy: 128, r: -24, s: 12, d: 0.48 },
  { x: 206, y: 630, dx: -104, dy: 118, r: 13, s: 8, d: 0.56 },
  // the stream coming in from the right
  { x: 716, y: 136, dx: 150, dy: -88, r: 26, s: 15, d: 0.04 },
  { x: 648, y: 222, dx: 182, dy: -44, r: -19, s: 11, d: 0.12 },
  { x: 706, y: 310, dx: 200, dy: 16, r: 33, s: 16, d: 0.2 },
  { x: 630, y: 384, dx: 176, dy: 58, r: -12, s: 10, d: 0.28 },
  { x: 690, y: 466, dx: 156, dy: 92, r: 29, s: 13, d: 0.36 },
  { x: 604, y: 514, dx: 134, dy: 110, r: -35, s: 9, d: 0.44 },
  { x: 658, y: 594, dx: 120, dy: 126, r: 20, s: 12, d: 0.52 },
  { x: 554, y: 632, dx: 100, dy: 116, r: -17, s: 8, d: 0.6 },
  // the last few, almost at the door
  { x: 288, y: 648, dx: -70, dy: 58, r: 12, s: 7, d: 0.66 },
  { x: 476, y: 650, dx: 68, dy: 60, r: -16, s: 7, d: 0.72 },
];

export default function StoreHouse({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 760 680"
      className={className}
      role="img"
      aria-label="A storehouse drawn in gold line on deep navy, its arched doorway lit from inside, with scattered fragments gathering in from both sides toward the open door."
    >
      <defs>
        <radialGradient id="sh-lamp" cx="50%" cy="86%" r="70%">
          <stop offset="0%" stopColor="var(--glow)" stopOpacity="1" />
          <stop offset="42%" stopColor="var(--glow)" stopOpacity="0.62" />
          <stop offset="100%" stopColor="var(--gold)" stopOpacity="0.05" />
        </radialGradient>
        <radialGradient id="sh-air" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--glow)" stopOpacity="0.2" />
          <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sh-spill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--glow)" stopOpacity="0.36" />
          <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
        </linearGradient>
        {/* keeps the doorway light inside the arch */}
        <clipPath id="sh-arch">
          <path d="M252 600 V452 a128 128 0 0 1 256 0 V600 Z" />
        </clipPath>
      </defs>

      {/* the light the house throws out of the door */}
      <g className="lamp">
        <circle cx="380" cy="470" r="250" fill="url(#sh-air)" />
        <path d="M252 600 L120 668 L640 668 L508 600 Z" fill="url(#sh-spill)" />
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
              opacity={0.38 + (i % 4) * 0.18}
            />
          </g>
        ))}
      </g>

      {/* the house */}
      <g
        className="house-line"
        fill="none"
        stroke="var(--gold)"
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        {/* gable and walls */}
        <path d="M184 600 V300 L380 126 L576 300 V600" strokeWidth="3.5" />
        {/* the eave, drawn heavier so the roof reads first */}
        <path d="M150 310 L380 106 L610 310" strokeWidth="7" />
        {/* the arched doorway */}
        <path d="M252 600 V452 a128 128 0 0 1 256 0 V600" strokeWidth="5" />
        {/* the vent in the gable, the way a storehouse has one */}
        <path d="M380 196 l40 40 l-40 40 l-40 -40 Z" strokeWidth="3.5" />
        {/* the ground */}
        <path d="M70 600 H690" strokeWidth="2.5" opacity="0.55" />
      </g>

      {/* the lamp inside the arch */}
      <g clipPath="url(#sh-arch)" className="lamp">
        <rect x="252" y="320" width="256" height="280" fill="url(#sh-lamp)" />
        {/* the door standing open */}
        <path d="M380 600 V352" stroke="var(--night)" strokeWidth="3" opacity="0.4" />
      </g>
    </svg>
  );
}
