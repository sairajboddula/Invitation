import { memo, type SVGProps } from 'react';

type Props = SVGProps<SVGSVGElement> & { tone?: 'orange' | 'yellow' | 'rose' };

const TONES = {
  orange: ['#c2410c', '#ea580c', '#f97316', '#fb923c', '#fdba74'],
  yellow: ['#b45309', '#d97706', '#f59e0b', '#fbbf24', '#fde68a'],
  rose: ['#7f1d1d', '#9f1239', '#be123c', '#e11d48', '#fda4af'],
} as const;

type Ring = { n: number; r: number; w: number; h: number };

/** All petals of one ring as a single path of rotated ellipse arcs. */
function ringPath({ n, r, w, h }: Ring, ri: number) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const deg = (360 / n) * i + ri * 9;
    const a = (deg * Math.PI) / 180;
    const cx = r * Math.sin(a);
    const cy = -r * Math.cos(a);
    const ux = Math.cos(a) * w;
    const uy = Math.sin(a) * w;
    d += `M${(cx - ux).toFixed(2)},${(cy - uy).toFixed(2)}A${w},${h} ${deg.toFixed(1)} 1 0 ${(cx + ux).toFixed(2)},${(cy + uy).toFixed(2)}A${w},${h} ${deg.toFixed(1)} 1 0 ${(cx - ux).toFixed(2)},${(cy - uy).toFixed(2)}Z`;
  }
  return d;
}

/**
 * A layered marigold (or rose) bloom drawn from rings of ruffled petals —
 * the flower of every Telugu pandal and toran.
 */
export const Marigold = memo(function Marigold({ tone = 'orange', ...rest }: Props) {
  const c = TONES[tone];
  const rings = [
    { n: 18, r: 44, w: 11, h: 15, col: c[1] },
    { n: 16, r: 36, w: 10, h: 14, col: c[2] },
    { n: 14, r: 27, w: 9, h: 13, col: c[3] },
    { n: 11, r: 18, w: 8, h: 11, col: c[2] },
    { n: 8, r: 10, w: 6, h: 8, col: c[4] },
  ];
  return (
    <svg viewBox="-60 -60 120 120" aria-hidden="true" {...rest}>
      <circle r="50" fill={c[0]} opacity=".35" />
      {rings.map((ring, ri) => (
        <path key={ri} d={ringPath(ring, ri)} fill={ring.col} stroke={c[0]} strokeOpacity=".35" strokeWidth=".8" />
      ))}
      <circle r="6" fill={c[0]} />
      <circle r="3" fill={c[4]} opacity=".7" />
    </svg>
  );
});
