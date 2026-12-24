import { cn } from '@/lib/utils';

const COLS = 48;
const ROWS = 4;

/** The same order every time, so the server and the browser agree. */
const noise = (x: number, y: number) => {
  const v = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

const cells = Array.from({ length: COLS * ROWS }, (_, i) => ({ x: i % COLS, y: Math.floor(i / COLS) })).filter(({ x, y }) => noise(x, y) < (y + 1) / (ROWS + 0.6));

/** Where a quiet section meets a white one: the edge breaks into the logo's squares. */
export function PixelEdge({ flip = false, className }: { flip?: boolean; className?: string }) {
  return (
    <div aria-hidden="true" className={cn('h-16 overflow-hidden', className)}>
      <svg className={cn('h-full w-full', flip && '-scale-y-100')}>
        <defs>
          <pattern id="hai-edge" width={COLS * 16} height={ROWS * 16} patternUnits="userSpaceOnUse">
            {cells.map(({ x, y }) => (
              <rect key={`${x}-${y}`} x={x * 16} y={y * 16} width="16.2" height="16.2" fill="var(--chatcn-bg-subtle)" />
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hai-edge)" />
      </svg>
    </div>
  );
}
