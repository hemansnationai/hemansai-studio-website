import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const N = 24;
const squares = Array.from({ length: N * N }, (_, i) => {
  const col = i % N;
  const row = Math.floor(i / N);
  const x = col * 4 + 2;
  const y = row * 4 + 2;
  if ((y < 26 && x < 70) || (x < 26 && y < 70)) return { col, row, color: '#7bf6fe' };
  const depth = (x >= 70 && y >= 28 * ((x - 70) / 26)) || (y >= 70 && x >= 28 * ((y - 70) / 26));
  return depth ? { col, row, color: '#3859cf' } : null;
}).filter((s) => s !== null);

/** The link preview: logo top left, title bottom left, pixel mark on the right. */
export async function preview(title: string) {
  const font = await readFile(join(process.cwd(), 'assets/Manrope-SemiBold.ttf'));
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#fff', color: '#11141a', fontFamily: 'Manrope' }}>
        <div style={{ position: 'absolute', left: 64, top: 64, display: 'flex', alignItems: 'center', gap: 20, fontSize: 32, letterSpacing: '-0.015em' }}>
          <svg width="40" height="40" viewBox="0 0 96 96">
            <path fill="#3859CF" d="M70 0 96 28V96H28L0 70H70Z" />
            <path fill="#7BF6FE" d="M0 0H70V26H26V70H0Z" />
          </svg>
          HemansAI
        </div>
        <div style={{ position: 'absolute', left: 64, bottom: 56, width: 660, display: 'flex', fontSize: title.length > 24 ? 72 : 96, lineHeight: 1, letterSpacing: '-0.045em' }}>{title}</div>
        <svg width="384" height="384" viewBox="0 0 24 24" style={{ position: 'absolute', right: 64, top: 123 }}>
          {squares.map((s) => <rect key={`${s.col}-${s.row}`} x={s.col + 0.1} y={s.row + 0.1} width="0.8" height="0.8" fill={s.color} />)}
        </svg>
      </div>
    ),
    { ...size, fonts: [{ name: 'Manrope', data: font, weight: 600 }] },
  );
}
