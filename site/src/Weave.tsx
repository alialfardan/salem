const MOTIF = 12;
const COLORS = ['#e9a820', '#f04f64', '#ffffff', '#b62194', '#721cb9', '#721cb9', '#ffffff', '#f04f64', '#e9a820', '#ffffff', '#b62194', '#721cb9', '#e9a820'];
const STREET = '#c9c3cf';
const CELL = 10;

// Nested diamonds, as in the woven tibeb border of Ethiopian cotton dress.
const thread = (x: number, y: number) =>
  COLORS[Math.abs((x % MOTIF) - MOTIF / 2) + Math.abs((y % MOTIF) - MOTIF / 2)];

const scatter = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

/** Loose grey stitches at the bottom gather into a finished pattern at the top. */
export function WeavePanel() {
  const cols = MOTIF * 3 + 1;
  const rows = MOTIF * 4 + 1;
  return (
    <svg className="weave" viewBox={`0 0 ${cols * CELL} ${rows * CELL}`} aria-hidden="true">
      {Array.from({ length: rows }, (_, y) => {
        const strength = 1 - y / (rows - 1);
        return (
          <g key={y} className="weave-row" style={{ animationDelay: `${strength * 1100}ms` }}>
            {Array.from({ length: cols }, (_, x) => {
              const chance = scatter(x, y);
              if (chance > 0.1 + strength * 1.7) return null;
              const colored = scatter(y, x) < strength * 2.2 - 0.25;
              const fill = colored ? thread(x, y) : STREET;
              if (fill === '#ffffff') return null;
              return <rect key={x} x={x * CELL + 0.75} y={y * CELL + 0.75} width={CELL - 1.5} height={CELL - 1.5} fill={fill} />;
            })}
          </g>
        );
      })}
    </svg>
  );
}

/** A finished strip of the same cloth. */
export function WeaveBand() {
  const size = MOTIF * 6;
  return (
    <svg className="weave-band" width="100%" height={13 * 6} aria-hidden="true">
      <defs>
        <pattern id="tibeb" width={size} height={size} patternUnits="userSpaceOnUse">
          {Array.from({ length: MOTIF * MOTIF }, (_, i) => {
            const x = i % MOTIF;
            const y = Math.floor(i / MOTIF);
            return <rect key={i} x={x * 6 + 0.5} y={y * 6 + 0.5} width={5} height={5} fill={thread(x, y)} />;
          })}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#tibeb)" />
    </svg>
  );
}
