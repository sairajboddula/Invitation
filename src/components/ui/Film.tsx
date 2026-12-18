import { AnimatePresence, motion } from 'framer-motion';
import { VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { wedding } from '../../config/wedding';
import { useExperience } from '../../context/Experience';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../../lib/motion';
import { Mandala } from '../ornaments/Mandala';
import { SECTIONS } from './Navigation';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

/** Fine film grain and a soft vignette over the whole experience. */
export function FilmOverlay() {
  if (prefersReducedMotion) return null;
  return (
    <>
      <div className="film-vignette pointer-events-none fixed inset-0 z-[64]" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-0 z-[65] overflow-hidden" aria-hidden="true">
        <div className="film-grain absolute -inset-[15%]" />
      </div>
    </>
  );
}

/**
 * Desktop "reel" indicator: the current chapter's numeral and title, with a
 * gold thread that fills as the chapter plays.
 */
export function ChapterRail() {
  const { opened } = useExperience();
  const [active, setActive] = useState(0);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!opened) return;
    const triggers = SECTIONS.map((s, i) => {
      const el = document.getElementById(s.id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => self.isActive && setActive(i),
        onUpdate: (self) => {
          if (self.isActive && bar.current) gsap.set(bar.current, { scaleY: self.progress });
        },
      });
    });
    return () => triggers.forEach((t) => t?.kill());
  }, [opened]);

  const s = SECTIONS[active];
  return (
    <motion.aside
      className="pointer-events-none fixed bottom-8 left-8 z-40 hidden items-end gap-4 text-gold-300 mix-blend-difference lg:flex"
      initial={{ opacity: 0, x: -20 }}
      animate={opened ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ delay: 2.5, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <span className="relative h-16 w-px bg-gold-300/25">
        <span ref={bar} className="absolute inset-x-0 top-0 h-full origin-top scale-y-0 bg-gold-300" />
      </span>
      <div className="overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.id}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-display text-3xl font-light italic leading-none">{ROMAN[active]}</p>
            <p className="mt-1 font-caps text-[10px] tracking-[0.3em]">{s.label}</p>
            <p className="font-script text-lg leading-tight opacity-70">{s.hint}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}

/** Always-visible music control, with a first-time hint after the doors open. */
export function MusicControl() {
  const { opened, musicOn, toggleMusic } = useExperience();
  const [hint, setHint] = useState(false);
  const shown = useRef(false);

  useEffect(() => {
    if (!opened || shown.current) return;
    shown.current = true;
    const a = window.setTimeout(() => setHint(true), 3200);
    const b = window.setTimeout(() => setHint(false), 9000);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [opened]);

  return (
    <motion.div
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 sm:bottom-8 sm:right-8"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={opened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
      transition={{ delay: 2.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ pointerEvents: opened ? 'auto' : 'none' }}
    >
      <AnimatePresence>
        {hint && (
          <motion.p
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.6 }}
            className="hidden rounded-full border border-gold-500/30 bg-maroon-950/85 px-4 py-2 font-caps text-[10px] tracking-[0.22em] text-gold-200 sm:block"
          >
            {musicOn ? `${wedding.music.title} · tap to mute` : 'Tap for traditional music'}
          </motion.p>
        )}
      </AnimatePresence>
      <button
        onClick={toggleMusic}
        className="music-btn group relative flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/50 bg-maroon-950/80 text-gold-200 shadow-[0_10px_40px_-10px_rgba(0,0,0,.7)] transition-colors duration-500 hover:border-gold-300"
        aria-label={musicOn ? 'Mute music' : 'Play music'}
        aria-pressed={musicOn}
        data-cursor={musicOn ? 'Mute' : 'Play'}
      >
        <Mandala className={`absolute inset-1 text-gold-400/50 ${musicOn ? 'spin-slow' : ''}`} rings={4} />
        <span className="relative flex h-5 items-end gap-[3px]" aria-hidden="true">
          {musicOn ? (
            [0, 1, 2, 3].map((i) => <span key={i} className="eq-bar is-playing" style={{ animationDelay: `${i * 0.15}s` }} />)
          ) : (
            <VolumeX size={16} />
          )}
        </span>
        {musicOn && <span className="music-ring absolute inset-0 rounded-full" aria-hidden="true" />}
      </button>
    </motion.div>
  );
}
