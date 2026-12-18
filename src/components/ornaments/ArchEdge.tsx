/**
 * A row of scalloped jharokha arches used as a seam between sections of
 * different colours, so backgrounds flow into each other instead of cutting.
 */
export function ArchEdge({ color, flip = false, className = '' }: { color: string; flip?: boolean; className?: string }) {
  const n = 24;
  const w = 1200 / n;
  let d = `M0,0 L1200,0 L1200,10`;
  for (let i = n - 1; i >= 0; i--) {
    const x0 = (i + 1) * w;
    const x1 = i * w;
    const mid = x1 + w / 2;
    d += ` L${x0},10 C${x0},24 ${mid + w * 0.3},28 ${mid},40 C${mid - w * 0.3},28 ${x1},24 ${x1},10`;
  }
  d += ' L0,10Z';
  return (
    <svg
      className={`pointer-events-none block h-6 w-full sm:h-10 ${flip ? 'rotate-180' : ''} ${className}`}
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={d} fill={color} />
    </svg>
  );
}
