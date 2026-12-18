import { AnimatePresence, motion, type PanInfo, type Variants } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SectionTitle } from '../components/ui/SectionTitle';
import { SmartImage } from '../components/ui/Interactive';
import { wedding } from '../config/wedding';
import { useExperience } from '../context/Experience';
import { imgUrl } from '../lib/format';
import { curtainReveal, useGsap, useMediaQuery } from '../lib/hooks';
import { gsap, ScrollTrigger } from '../lib/motion';

const photos = wedding.gallery.photos;

const SLIDE: Variants = {
  enter: (d: number) => ({ opacity: 0, x: d * 120, scale: 0.94 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (d: number) => ({ opacity: 0, x: d * -120, scale: 0.94 }),
};

/** Infinite marquee whose direction and speed follow the scroll velocity. */
function Marquee() {
  const ref = useGsap<HTMLDivElement>(({ el }) => {
    const rows = el.querySelectorAll<HTMLElement>('.mq-row');
    const tweens = Array.from(rows).map((row, i) =>
      i % 2
        ? gsap.fromTo(row, { xPercent: -50 }, { xPercent: 0, repeat: -1, duration: 46, ease: 'none' })
        : gsap.to(row, { xPercent: -50, repeat: -1, duration: 40, ease: 'none' }),
    );
    // Ease the marquee speed toward the scroll velocity in one ticker callback
    // (no new tweens are created while scrolling).
    let target = 1;
    let current = 1;
    let active = false;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        active = self.isActive;
        tweens.forEach((tw) => (active ? tw.resume() : tw.pause()));
      },
      onUpdate: (self) => {
        const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300);
        target = (self.direction || 1) * (1 + Math.abs(v));
      },
    });
    active = st.isActive;
    if (!active) tweens.forEach((tw) => tw.pause());
    const ease = () => {
      if (!active) return;
      target += (Math.sign(target) - target) * 0.04; // drift back to cruising speed
      current += (target - current) * 0.12;
      tweens.forEach((tw) => tw.timeScale(current));
    };
    gsap.ticker.add(ease);
    return () => {
      st.kill();
      gsap.ticker.remove(ease);
    };
  });
  const { groom, bride, hashtag } = wedding.couple;
  const line = `${groom.first} ✦ ${bride.first} ✦ Subha Vivaham ✦ ${hashtag} ✦ `;
  return (
    <div ref={ref} className="relative -rotate-2 select-none overflow-hidden border-y border-gold-500/30 bg-maroon-900 py-4 sm:py-6" aria-hidden="true">
      {[0, 1].map((r) => (
        <div key={r} className={`mq-row flex w-max whitespace-nowrap ${r ? 'mt-1 font-script text-3xl text-gold-500/70 sm:text-5xl' : 'font-caps text-2xl tracking-[0.2em] text-gold-300 sm:text-4xl'}`}>
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="px-4">
              {line}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function Lightbox({ index, onClose, onNav }: { index: number; onClose: () => void; onNav: (d: number) => void }) {
  const p = photos[index];
  const [dir, setDir] = useState(0);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const go = useCallback(
    (d: number) => {
      setDir(d);
      onNav(d);
    },
    [onNav],
  );
  useEffect(() => {
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, onClose]);
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };
  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-maroon-950/[0.97]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={onClose}
      data-lenis-prevent
    >
      <div className="absolute inset-4 border border-gold-500/20 sm:inset-8" aria-hidden="true" />
      <AnimatePresence initial={false} custom={dir} mode="popLayout">
        <motion.figure
          key={index}
          custom={dir}
          className="relative z-10 flex max-h-[80svh] max-w-[90vw] flex-col items-center"
          variants={SLIDE}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.5}
          onDragEnd={onDragEnd}
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={imgUrl(p.src, 1800, 82)}
            alt={p.alt}
            className="max-h-[74svh] w-auto max-w-[90vw] select-none object-contain shadow-2xl"
            draggable={false}
          />
          <figcaption className="mt-4 text-center font-display text-lg italic text-gold-100/80">{p.alt}</figcaption>
        </motion.figure>
      </AnimatePresence>
      <p className="absolute left-1/2 top-6 z-20 -translate-x-1/2 font-caps text-xs tracking-royal text-gold-400 sm:top-10">
        {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
      </p>
      <button ref={closeBtn} onClick={onClose} className="lb-btn absolute right-6 top-6 z-20 sm:right-12 sm:top-12" aria-label="Close photo viewer">
        <X size={20} />
      </button>
      <button onClick={(e) => (e.stopPropagation(), go(-1))} className="lb-btn absolute left-3 top-1/2 z-20 -translate-y-1/2 sm:left-12" aria-label="Previous photo">
        <ChevronLeft size={22} />
      </button>
      <button onClick={(e) => (e.stopPropagation(), go(1))} className="lb-btn absolute right-3 top-1/2 z-20 -translate-y-1/2 sm:right-12" aria-label="Next photo">
        <ChevronRight size={22} />
      </button>
    </motion.div>
  );
}

/** Section 6 — editorial masonry gallery with scroll reveals and a full-screen viewer. */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const { lockScroll } = useExperience();

  useEffect(() => {
    if (open === null) return;
    lockScroll(true);
    return () => lockScroll(false);
  }, [open, lockScroll]);

  // Explicit columns (rather than CSS columns) so each can drift at its own speed.
  const wide = useMediaQuery('(min-width: 1024px)');
  const colCount = wide ? 3 : 2;
  const cols = Array.from({ length: colCount }, (_, c) => photos.map((p, i) => ({ p, i })).filter(({ i }) => i % colCount === c));

  const ref = useGsap<HTMLElement>(
    ({ el }) => {
      gsap.utils.toArray<HTMLElement>('.gl-item', el).forEach((item, i) => {
        curtainReveal(item, { delay: (i % colCount) * 0.12, scrollTrigger: { trigger: item, start: 'top 88%', toggleActions: 'play none none none' } });
        if (!wide) return; // per-photo parallax is desktop-only; phones keep the column drift
        gsap.fromTo(item.querySelector('.gl-parallax'), { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      // Columns travel at different speeds — the grid breathes as you scroll.
      const speeds = colCount === 3 ? [4, -10, 2] : [3, -6];
      gsap.utils.toArray<HTMLElement>('.gl-col', el).forEach((col, c) => {
        gsap.fromTo(col, { yPercent: speeds[c] }, { yPercent: -speeds[c], ease: 'none', scrollTrigger: { trigger: '.gl-grid', start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    },
    [colCount],
  );

  return (
    <section id="gallery" ref={ref} className="relative overflow-clip bg-maroon-950 pb-24 text-gold-100 sm:pb-36" aria-label="Photo gallery">
      <div className="silk-texture absolute inset-0 opacity-50" />
      <div className="relative px-5 pb-16 pt-24 sm:pb-24 sm:pt-32">
        <SectionTitle chapter="V" kicker="Gnapakalu" eyebrow="Memories in frames" title={wedding.gallery.title} subtitle={wedding.gallery.subtitle} />
      </div>
      <Marquee />
      <div className="gl-grid relative mx-auto mt-20 flex max-w-[1500px] items-start gap-3 px-3 sm:mt-28 sm:gap-6 sm:px-8">
        {cols.map((col, c) => (
          <div key={c} className={`gl-col flex flex-1 flex-col gap-3 sm:gap-6 ${c === 1 ? 'pt-16 sm:pt-28' : ''}`}>
            {col.map(({ p, i }) => (
              <button
                key={i}
                onClick={() => setOpen(i)}
                className="gl-item group relative block w-full overflow-hidden"
                style={{ aspectRatio: String(p.ratio) }}
                data-cursor="View"
                aria-label={`Open photo: ${p.alt}`}
              >
                <div className="gl-parallax absolute -inset-y-[8%] inset-x-0">
                  <SmartImage src={p.src} alt="" curtain className="h-full w-full" imgClassName="transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110" sizes="(min-width:1024px) 33vw, 50vw" width={900} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/85 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-3 border border-gold-300/0 transition-all duration-700 group-hover:inset-4 group-hover:border-gold-300/70" />
                <span className="pointer-events-none absolute left-3 top-3 font-caps text-[9px] tracking-[0.3em] text-ivory/80 mix-blend-difference sm:left-4 sm:top-4 sm:text-[10px]">
                  Nº {String(i + 1).padStart(2, '0')}
                </span>
                <p className="absolute inset-x-0 bottom-0 translate-y-4 p-5 text-left font-display text-lg italic text-ivory opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
                  {p.alt}
                </p>
              </button>
            ))}
          </div>
        ))}
      </div>
      <AnimatePresence>
        {open !== null && <Lightbox index={open} onClose={() => setOpen(null)} onNav={(d) => setOpen((o) => (o === null ? o : (o + d + photos.length) % photos.length))} />}
      </AnimatePresence>
    </section>
  );
}
