import { Marigold } from '../components/ornaments/Marigold';
import { useEffect, useRef, useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { ArchEdge } from '../components/ornaments/ArchEdge';
import { Mandala } from '../components/ornaments/Mandala';
import { Diya } from '../components/ornaments/Ornaments';
import { Magnetic } from '../components/ui/Interactive';
import { SectionTitle } from '../components/ui/SectionTitle';
import { wedding } from '../config/wedding';
import { downloadIcs, fmtDate, fmtTime, fmtWeekday } from '../lib/format';
import { useGsap, useNow } from '../lib/hooks';
import { gsap, prefersReducedMotion } from '../lib/motion';

const ROLL = 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * A rolling digit: a fixed strip of numerals that only ever moves with a GPU
 * transform. Each glyph carries its own gold gradient, so nothing is lost
 * mid-roll. The extra cell at the top lets a wrap (0 → 9, 0 → 5…) keep rolling
 * in the same direction, then silently snaps back into place.
 */
function Digit({ value }: { value: number }) {
  const [pos, setPos] = useState(value + 1);
  const [top, setTop] = useState(value);
  const [animate, setAnimate] = useState(!prefersReducedMotion);
  const prev = useRef(value);

  useEffect(() => {
    const was = prev.current;
    prev.current = value;
    if (value === was) return;
    if (prefersReducedMotion) {
      setPos(value + 1);
      return;
    }
    if (value > was) {
      // Counting down wrapped around: roll into the spare top cell, then snap.
      setTop(value);
      setAnimate(true);
      setPos(0);
      const t = window.setTimeout(() => {
        setAnimate(false);
        setPos(value + 1);
      }, 720);
      return () => window.clearTimeout(t);
    }
    setAnimate(true);
    setPos(value + 1);
  }, [value]);

  // Re-enable the transition on the frame after a silent snap.
  useEffect(() => {
    if (animate || prefersReducedMotion) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  return (
    <span className="relative inline-block h-[1.1em] w-[0.6em] overflow-hidden align-top" aria-hidden="true">
      <span
        className="absolute inset-x-0 top-0 flex flex-col"
        style={{ transform: `translate3d(0, ${-pos * 1.1}em, 0)`, transition: animate ? ROLL : 'none' }}
      >
        {[top, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, i) => (
          <span key={i} className="digit-glyph flex h-[1.1em] items-center justify-center">
            {n}
          </span>
        ))}
      </span>
    </span>
  );
}

function Unit({ value, label, pad = 2 }: { value: number; label: string; pad?: number }) {
  const str = String(value).padStart(pad, '0');
  return (
    <div className="cd-unit group relative flex flex-col items-center">
      <div className="relative flex h-32 w-[4.6rem] items-center justify-center rounded-t-full border border-gold-500/50 bg-maroon-950/55 pt-4 transition-colors duration-700 group-hover:border-gold-300 sm:h-48 sm:w-32 lg:h-56 lg:w-40">
        <div className="absolute inset-[5px] rounded-t-full border border-gold-500/20" />
        <span className="flex font-display text-[2.6rem] font-light leading-none tabular-nums lining-nums sm:text-7xl lg:text-8xl">
          {Array.from(str).map((d, i) => (
            <Digit key={`${str.length}-${i}`} value={Number(d)} />
          ))}
        </span>
      </div>
      <span className="mt-3 font-caps text-[9px] tracking-[0.3em] text-gold-400 sm:text-[11px]">{label}</span>
    </div>
  );
}

/** Only this small component re-renders every second, not the whole section. */
function Timer() {
  const now = useNow(1000);
  const diff = Math.max(0, new Date(wedding.weddingDate).getTime() - now);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff / 3_600_000) % 24);
  const minutes = Math.floor((diff / 60_000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  if (diff <= 0) return <p className="cd-units font-script text-5xl text-gold-gradient sm:text-7xl">The celebration has begun!</p>;
  return (
    <div
      className="cd-units flex items-end gap-2 sm:gap-5"
      style={{ perspective: 800 }}
      role="timer"
      aria-label={`${days} days, ${hours} hours, ${minutes} minutes to go`}
    >
      <Unit value={days} label="Days" pad={days > 99 ? 3 : 2} />
      <Unit value={hours} label="Hours" />
      <Unit value={minutes} label="Minutes" />
      <Unit value={seconds} label="Seconds" />
    </div>
  );
}

/** Section 4 — a live countdown framed by temple arches and glowing diyas. */
export function Countdown() {
  const wedEvent = wedding.events.find((e) => e.id === 'wedding') ?? wedding.events[0];

  const ref = useGsap<HTMLElement>(({ el }) => {
    gsap.fromTo('.cd-mandala', { rotate: -60, scale: 0.8 }, { rotate: 60, scale: 1.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.cd-unit', { y: 80, opacity: 0, rotateY: -50, duration: 1.6, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.cd-units', start: 'top 85%', toggleActions: 'play none none none' } });
    gsap.from('.cd-diya', { y: 60, opacity: 0, duration: 1.6, stagger: 0.2, scrollTrigger: { trigger: el, start: 'top 60%', toggleActions: 'play none none none' } });
    gsap.from('.cd-foot > *', { y: 20, opacity: 0, duration: 1, stagger: 0.1, scrollTrigger: { trigger: '.cd-foot', start: 'top 90%', toggleActions: 'play none none none' } });
  });

  return (
    <section id="countdown" ref={ref} className="relative overflow-clip bg-maroon-900 text-gold-100" aria-label="Countdown to the wedding">
      <ArchEdge color="#fbf6ec" />
      <div className="silk-texture absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
        <Marigold tone="orange" className="absolute left-[4%] top-[22%] w-16 opacity-90 drop-shadow-2xl sm:w-28" data-speed="1.6" />
        <Marigold tone="yellow" className="absolute right-[6%] top-[12%] w-10 opacity-70 blur-[1.5px] sm:w-16" data-speed="-1" />
        <Marigold tone="rose" className="absolute bottom-[14%] right-[10%] w-12 opacity-80 sm:w-20" data-speed="2.4" />
        <Marigold tone="yellow" className="absolute bottom-[24%] left-[12%] hidden w-9 opacity-60 blur-[2px] sm:block" data-speed="0.7" />
      </div>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="cd-mandala h-[120vmin] w-[120vmin] shrink-0">
          <Mandala className="h-full w-full text-gold-400/[0.12]" />
        </div>
      </div>

      <div className="relative px-5 py-24 sm:py-32">
        <SectionTitle chapter="III" kicker="Eduruchupu" eyebrow="Save the date" title={wedding.countdown.title} subtitle={wedding.countdown.subtitle} />

        <div className="relative mx-auto mt-14 flex max-w-5xl items-end justify-center gap-6 sm:mt-20">
          <Diya className="cd-diya hidden w-20 text-gold-500 md:block lg:w-28" />
          <Timer />
          <Diya className="cd-diya hidden w-20 text-gold-500 md:block lg:w-28" />
        </div>

        <div className="cd-foot mt-14 flex flex-col items-center gap-6 text-center sm:mt-16">
          <p className="font-display text-xl italic text-gold-100/80 sm:text-2xl">
            {fmtWeekday(wedding.weddingDate)}, {fmtDate(wedding.weddingDate)} · {fmtTime(wedding.weddingDate)} onwards
          </p>
          <Magnetic>
            <button
              onClick={() =>
                downloadIcs({
                  title: `${wedding.couple.groom.first} & ${wedding.couple.bride.first} — ${wedEvent.tagline}`,
                  start: wedEvent.start,
                  end: wedEvent.end,
                  location: `${wedEvent.venue}, ${wedEvent.address}`,
                  description: wedEvent.description,
                })
              }
              className="btn-gold"
            >
              <CalendarPlus size={16} />
              <span>Add to Calendar</span>
            </button>
          </Magnetic>
        </div>
      </div>
      <ArchEdge color="#fbf6ec" flip className="absolute bottom-0" />
    </section>
  );
}
