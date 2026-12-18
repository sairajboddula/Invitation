import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { wedding } from '../../config/wedding';
import { useExperience } from '../../context/Experience';
import { gsap, ScrollTrigger } from '../../lib/motion';
import { Mandala } from '../ornaments/Mandala';

export const SECTIONS = [
  { id: 'home', label: 'Welcome', hint: 'Swagatam' },
  { id: 'story', label: 'Our Story', hint: 'Mana Katha' },
  { id: 'countdown', label: 'Countdown', hint: 'Eduruchupu' },
  { id: 'events', label: 'Celebrations', hint: 'Vedukalu' },
  { id: 'gallery', label: 'Gallery', hint: 'Gnapakalu' },
  { id: 'family', label: 'Family', hint: 'Kutumbam' },
  { id: 'venue', label: 'Venue', hint: 'Vedika' },
  { id: 'rsvp', label: 'RSVP', hint: 'Javabu' },
];

export function Navigation() {
  const { opened, scrollTo, lockScroll } = useExperience();
  const [menu, setMenu] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const [m1, m2] = wedding.couple.monogram;

  useEffect(() => {
    if (!opened) return;
    let last = 0;
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (progress.current) gsap.set(progress.current, { scaleX: self.progress });
        const y = self.scroll();
        setSolid(y > 80);
        // Only flip visibility after a deliberate movement, not on every jitter.
        if (Math.abs(y - last) > 12) {
          setHidden(y > last && y > 400);
          last = y;
        }
      },
    });
    return () => st.kill();
  }, [opened]);

  useEffect(() => {
    if (!opened) return;
    lockScroll(menu);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu, opened, lockScroll]);

  const go = (id: string) => {
    setMenu(false);
    // Wait for the overlay to start closing so the scroll is visible.
    window.setTimeout(() => scrollTo(`#${id}`), 350);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={opened ? { y: hidden && !menu ? -100 : 0, opacity: 1 } : { y: -100, opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: opened && !solid ? 1.6 : 0 }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ${
          solid && !menu ? 'bg-maroon-950/[0.97] shadow-[0_10px_30px_-15px_rgba(0,0,0,.6)]' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:h-20 sm:px-8">
          <button onClick={() => go('home')} className="group flex items-center gap-2 text-gold-300" aria-label="Back to the top">
            <span className="font-script text-3xl leading-none transition-transform duration-500 group-hover:-translate-x-0.5">{m1}</span>
            <span className="font-caps text-[10px] tracking-royal text-gold-500">&amp;</span>
            <span className="font-script text-3xl leading-none transition-transform duration-500 group-hover:translate-x-0.5">{m2}</span>
          </button>
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setMenu((m) => !m)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/40 text-gold-200 transition hover:border-gold-300 hover:bg-gold-400/10"
              aria-label={menu ? 'Close menu' : 'Open menu'}
              aria-expanded={menu}
              aria-controls="site-menu"
            >
              {menu ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <div className="h-px w-full bg-gold-500/10">
          <div ref={progress} className="h-px origin-left scale-x-0 bg-gradient-to-r from-gold-700 via-gold-300 to-gold-600" />
        </div>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.nav
            id="site-menu"
            aria-label="Sections"
            className="fixed inset-0 z-40 flex overflow-clip bg-maroon-950 text-gold-200"
            initial={{ clipPath: 'circle(0% at calc(100% - 48px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 48px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 48px) 40px)' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <div className="silk-texture absolute inset-0 opacity-60" />
            <Mandala className="spin-slow pointer-events-none absolute -right-40 top-1/2 h-[120vmin] w-[120vmin] -translate-y-1/2 text-gold-500/10 md:-right-20" />
            <div className="relative z-10 flex w-full flex-col justify-center overflow-y-auto px-6 pb-10 pt-24 sm:px-16 md:px-24">
              <p className="mb-6 font-caps text-[11px] tracking-royal text-gold-500">Navigate the celebration</p>
              <ul className="space-y-1 sm:space-y-2">
                {SECTIONS.map((s, i) => (
                  <motion.li
                    key={s.id}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20, transition: { duration: 0.2 } }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <button onClick={() => go(s.id)} className="menu-link group flex items-baseline gap-4 text-left sm:gap-6">
                      <span className="w-6 font-caps text-xs text-gold-600">{String(i + 1).padStart(2, '0')}</span>
                      <span className="font-display text-[2.4rem] font-light leading-[1.15] text-ivory transition-colors duration-500 group-hover:text-gold-300 sm:text-6xl">
                        {s.label}
                      </span>
                      <span className="hidden font-script text-2xl text-gold-500 opacity-0 transition-all duration-500 group-hover:translate-x-2 group-hover:opacity-100 sm:inline">
                        {s.hint}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="mt-10 font-caps text-[11px] tracking-royal text-gold-500/80"
              >
                {wedding.couple.hashtag}
              </motion.p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
