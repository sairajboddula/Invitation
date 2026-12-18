import { memo } from 'react';

type SvgProps = { className?: string; color?: string };

/** A paisley (ambi / mango) motif — the quintessential Indian textile form. */
export const PAISLEY =
  'M0,0 C-14,-2 -22,-16 -16,-30 C-10,-44 8,-50 20,-40 C30,-32 30,-16 22,-6 C14,4 4,10 -6,24 C-2,12 4,4 0,0Z';

/**
 * Filigree corner ornament. Drawn with `pathLength=1` strokes so it can be
 * animated with stroke-dashoffset (see `.draw-path` in index.css).
 */
export const CornerOrnament = memo(function CornerOrnament({ className, color = 'currentColor' }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 160 160" fill="none" aria-hidden="true">
      <g stroke={color} strokeWidth="1" strokeLinecap="round">
        <path className="draw-path" pathLength={1} d="M4,156 L4,40 C4,20 20,4 40,4 L156,4" />
        <path className="draw-path" pathLength={1} d="M12,156 L12,44 C12,26 26,12 44,12 L156,12" opacity=".6" />
        <path className="draw-path" pathLength={1} d="M24,120 C24,70 40,40 70,30 C90,24 110,26 124,24" />
        <path className="draw-path" pathLength={1} d="M24,124 C34,96 50,80 72,74 C86,70 96,60 96,46" />
        <path className="draw-path" pathLength={1} d="M120,24 C96,34 80,50 74,72 C70,86 60,96 46,96" />
        <path className="draw-path" pathLength={1} d="M30,30 C50,30 62,42 62,62 C42,62 30,50 30,30Z" />
        <path className="draw-path" pathLength={1} d="M40,40 C50,42 54,46 56,56" />
        <path className="draw-path" pathLength={1} d="M148,4 C148,18 140,24 130,24 C138,18 140,12 148,4Z" />
        <path className="draw-path" pathLength={1} d="M4,148 C18,148 24,140 24,130 C18,138 12,140 4,148Z" />
      </g>
      <g fill={color}>
        <circle cx="30" cy="30" r="2.4" />
        <circle cx="72" cy="74" r="1.6" />
        <circle cx="74" cy="72" r="1.6" />
        <circle cx="96" cy="44" r="2" />
        <circle cx="44" cy="96" r="2" />
        <circle cx="124" cy="24" r="1.8" />
        <circle cx="24" cy="124" r="1.8" />
        <circle cx="140" cy="12" r="1.2" />
        <circle cx="12" cy="140" r="1.2" />
      </g>
    </svg>
  );
});

/** Horizontal divider with a central lotus — draws itself in on scroll. */
export const Divider = memo(function Divider({ className, color = 'currentColor' }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 400 40" fill="none" aria-hidden="true">
      <g stroke={color} strokeWidth="1" strokeLinecap="round">
        <path className="draw-path" pathLength={1} d="M10,20 L160,20" />
        <path className="draw-path" pathLength={1} d="M240,20 L390,20" />
        <path className="draw-path" pathLength={1} d="M150,20 C160,10 170,10 176,20 C170,30 160,30 150,20Z" />
        <path className="draw-path" pathLength={1} d="M250,20 C240,10 230,10 224,20 C230,30 240,30 250,20Z" />
        <path className="draw-path" pathLength={1} d="M200,4 C210,12 212,22 200,34 C188,22 190,12 200,4Z" />
        <path className="draw-path" pathLength={1} d="M200,34 C192,26 182,24 176,20 M200,34 C208,26 218,24 224,20" />
        <path className="draw-path" pathLength={1} d="M60,20 C70,12 80,12 90,20 C80,28 70,28 60,20Z" opacity=".5" />
        <path className="draw-path" pathLength={1} d="M310,20 C320,12 330,12 340,20 C330,28 320,28 310,20Z" opacity=".5" />
      </g>
      <g fill={color}>
        <circle cx="200" cy="20" r="2.4" />
        <circle cx="6" cy="20" r="2" />
        <circle cx="394" cy="20" r="2" />
        <circle cx="120" cy="20" r="1.4" />
        <circle cx="280" cy="20" r="1.4" />
      </g>
    </svg>
  );
});

/** Pointed Mughal arch outline, used as frames and window shapes. */
export const ARCH_PATH =
  'M0,400 L0,150 C0,110 20,90 40,80 C70,64 90,40 100,0 C110,40 130,64 160,80 C180,90 200,110 200,150 L200,400Z';

export const ArchOutline = memo(function ArchOutline({ className, color = 'currentColor' }: SvgProps) {
  return (
    <svg className={className} viewBox="-8 -8 216 416" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <path d={ARCH_PATH} stroke={color} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      <path
        d="M8,400 L8,152 C8,116 26,98 44,88 C72,72 92,50 100,16 C108,50 128,72 156,88 C174,98 192,116 192,152 L192,400"
        stroke={color}
        strokeWidth="0.6"
        opacity=".6"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
});

/** A lotus bloom. */
export const Lotus = memo(function Lotus({ className, color = 'currentColor' }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 120 70" fill="none" aria-hidden="true">
      <g stroke={color} strokeWidth="1.1" strokeLinejoin="round">
        <path d="M60,66 C48,50 48,26 60,4 C72,26 72,50 60,66Z" />
        <path d="M60,66 C42,58 30,40 32,18 C48,26 58,44 60,66Z" />
        <path d="M60,66 C78,58 90,40 88,18 C72,26 62,44 60,66Z" />
        <path d="M60,66 C36,66 16,54 8,36 C28,36 48,48 60,66Z" />
        <path d="M60,66 C84,66 104,54 112,36 C92,36 72,48 60,66Z" />
        <path d="M24,68 L96,68" />
      </g>
    </svg>
  );
});

/** Sacred kalash with mango leaves and coconut — for the family invitation. */
export const Kalash = memo(function Kalash({ className, color = 'currentColor' }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 120 150" fill="none" aria-hidden="true">
      <g stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path className="draw-path" pathLength={1} d="M60,8 C72,8 80,18 80,30 C80,40 70,46 60,46 C50,46 40,40 40,30 C40,18 48,8 60,8Z" />
        <path className="draw-path" pathLength={1} d="M60,8 C58,4 60,1 63,0" />
        <path className="draw-path" pathLength={1} d="M42,40 C30,36 20,40 12,48 C24,52 34,50 44,44" />
        <path className="draw-path" pathLength={1} d="M78,40 C90,36 100,40 108,48 C96,52 86,50 76,44" />
        <path className="draw-path" pathLength={1} d="M46,44 C40,50 36,58 36,66 C44,62 48,56 50,48" />
        <path className="draw-path" pathLength={1} d="M74,44 C80,50 84,58 84,66 C76,62 72,56 70,48" />
        <path className="draw-path" pathLength={1} d="M38,52 L82,52 L78,60 L42,60Z" />
        <path className="draw-path" pathLength={1} d="M42,60 C20,70 16,96 26,114 C34,128 48,134 60,134 C72,134 86,128 94,114 C104,96 100,70 78,60" />
        <path className="draw-path" pathLength={1} d="M24,86 L96,86 M22,104 L98,104" />
        <path className="draw-path" pathLength={1} d="M50,134 L46,146 L74,146 L70,134" />
        <path className="draw-path" pathLength={1} d="M60,90 L60,100 M55,95 L65,95 M56,91 L64,99 M64,91 L56,99" />
      </g>
      <g fill={color}>
        <circle cx="34" cy="95" r="1.6" />
        <circle cx="86" cy="95" r="1.6" />
        <circle cx="48" cy="95" r="1.2" />
        <circle cx="72" cy="95" r="1.2" />
      </g>
    </svg>
  );
});

/** Animated oil lamp (diya) with flickering flame. */
export const Diya = memo(function Diya({ className, color = 'currentColor' }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 100 90" aria-hidden="true">
      <defs>
        <radialGradient id="diya-glow" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#fff3c4" stopOpacity=".9" />
          <stop offset="45%" stopColor="#f6b54a" stopOpacity=".35" />
          <stop offset="100%" stopColor="#f6b54a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="diya-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#e0651b" />
          <stop offset="55%" stopColor="#f9c34a" />
          <stop offset="100%" stopColor="#fff6d6" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="30" r="30" fill="url(#diya-glow)" className="diya-glow" />
      <path className="diya-flame" d="M50,8 C56,20 60,28 56,38 C54,44 46,44 44,38 C40,28 44,20 50,8Z" fill="url(#diya-flame)" />
      <path d="M8,52 C20,52 30,56 50,56 C70,56 80,52 92,52 C88,72 72,82 50,82 C28,82 12,72 8,52Z" fill={color} />
      <path d="M14,58 C30,64 70,64 86,58" stroke="#2a0a0e" strokeOpacity=".35" strokeWidth="1.2" fill="none" />
      <circle cx="30" cy="68" r="1.6" fill="#2a0a0e" opacity=".3" />
      <circle cx="50" cy="71" r="1.6" fill="#2a0a0e" opacity=".3" />
      <circle cx="70" cy="68" r="1.6" fill="#2a0a0e" opacity=".3" />
    </svg>
  );
});

/**
 * Marigold & mango-leaf toran (door garland) — procedurally strung along
 * swagged catenary curves. Each swag sways gently via CSS.
 */
export const Toran = memo(function Toran({ className, swags = 5 }: { className?: string; swags?: number }) {
  const W = 1000;
  const sw = W / swags;
  const flowers: JSX.Element[] = [];
  const leaves: JSX.Element[] = [];
  const strands: JSX.Element[] = [];
  for (let s = 0; s < swags; s++) {
    const x0 = s * sw;
    const sag = 46;
    const items: JSX.Element[] = [];
    const count = 9;
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const x = x0 + t * sw;
      const y = 8 + Math.sin(Math.PI * t) * sag;
      const hue = i % 3 === 0 ? '#f2a516' : i % 3 === 1 ? '#e8731a' : '#f6c23e';
      items.push(
        <g key={i} transform={`translate(${x},${y})`}>
          <circle r="7.4" fill={hue} />
          <circle r="4.6" fill="#000" opacity=".12" />
          <circle r="2.2" fill="#fff2b0" opacity=".7" />
        </g>,
      );
    }
    // Hanging strand of flowers + a mango leaf at each joint.
    const hang: JSX.Element[] = [];
    for (let k = 1; k <= 3; k++) {
      hang.push(<circle key={k} cx={x0} cy={8 + k * 13} r={6 - k * 0.6} fill={k % 2 ? '#e8731a' : '#f2a516'} />);
    }
    strands.push(
      <g key={`h${s}`} className="toran-strand" style={{ transformOrigin: `${x0}px 8px`, animationDelay: `${s * 0.35}s` }}>
        <line x1={x0} y1={8} x2={x0} y2={50} stroke="#7a4a12" strokeWidth="1" />
        {hang}
        <path d={`M${x0},52 C${x0 + 9},62 ${x0 + 7},78 ${x0},90 C${x0 - 7},78 ${x0 - 9},62 ${x0},52Z`} fill="#3f6b2a" />
        <path d={`M${x0},54 L${x0},88`} stroke="#9cc27a" strokeWidth=".8" />
      </g>,
    );
    flowers.push(
      <g key={`s${s}`} className="toran-swag" style={{ transformOrigin: `${x0 + sw / 2}px 8px`, animationDelay: `${s * 0.25}s` }}>
        {items}
      </g>,
    );
    leaves.push(
      <path
        key={`l${s}`}
        d={`M${x0 + sw / 2 - 10},${sag + 12} C${x0 + sw / 2},${sag + 22} ${x0 + sw / 2 + 2},${sag + 34} ${x0 + sw / 2},${sag + 44} C${x0 + sw / 2 - 8},${sag + 34} ${x0 + sw / 2 - 12},${sag + 22} ${x0 + sw / 2 - 10},${sag + 12}Z`}
        fill="#4b7a32"
        opacity=".9"
      />,
    );
  }
  return (
    <svg className={className} viewBox="-10 0 1020 100" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <line x1="-10" y1="8" x2="1010" y2="8" stroke="#7a4a12" strokeWidth="2" />
      {leaves}
      {strands}
      {flowers}
    </svg>
  );
});
