import { CalendarPlus, Clock, Flame, MapPin, Music2, Shirt, Sparkles, Star, Sun } from 'lucide-react';
import { Mandala } from '../components/ornaments/Mandala';
import { PAISLEY } from '../components/ornaments/Ornaments';
import { Magnetic, SmartImage, Tilt } from '../components/ui/Interactive';
import { SectionTitle } from '../components/ui/SectionTitle';
import { wedding, type WeddingEvent } from '../config/wedding';
import { downloadIcs, fmtDate, fmtTime, fmtWeekday, mapsSearch } from '../lib/format';
import { curtainReveal, useGsap } from '../lib/hooks';
import { gsap } from '../lib/motion';

const MOTIF_ICONS = {
  sun: [Sun, Sparkles],
  paisley: [Sparkles, Star],
  music: [Music2, Sparkles],
  flame: [Flame, Sparkles],
  star: [Star, Sparkles],
} as const;

function Motif({ ev }: { ev: WeddingEvent }) {
  const [A, B] = MOTIF_ICONS[ev.motif];
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true" style={{ color: ev.theme.accent }}>
      <A className="float-slow absolute right-[8%] top-[14%] opacity-50" size={42} strokeWidth={1} />
      <B className="float-slower absolute left-[46%] top-[10%] opacity-40" size={22} strokeWidth={1} />
      <A className="float-slower absolute bottom-[12%] left-[6%] opacity-30" size={28} strokeWidth={1} />
      <B className="float-slow absolute bottom-[20%] right-[40%] hidden opacity-40 md:block" size={18} strokeWidth={1} />
      {ev.motif === 'paisley' && (
        <svg className="float-slow absolute bottom-[8%] right-[6%] h-24 w-24 opacity-40" viewBox="-30 -55 60 85">
          <path d={PAISLEY} fill="none" stroke="currentColor" strokeWidth="1" />
          <path d={PAISLEY} transform="scale(.6)" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      )}
    </div>
  );
}

function EventCard({ ev, index, total }: { ev: WeddingEvent; index: number; total: number }) {
  const t = ev.theme;
  return (
    <article
      className="ev-card relative w-full bg-maroon-950 md:sticky md:top-0 md:h-[100svh]"
      style={{ color: t.text }}
      aria-labelledby={`ev-${ev.id}`}
    >
      <div className="ev-inner relative flex h-full w-full origin-top flex-col overflow-clip md:flex-row md:items-center" style={{ backgroundColor: t.bg }}>
        <div className="silk-texture absolute inset-0 opacity-40 mix-blend-overlay" />
        <div className="pointer-events-none absolute -right-[30vmin] top-1/2 h-[110vmin] w-[110vmin] -translate-y-1/2 opacity-[0.16] md:right-auto md:left-[18%]" style={{ color: t.accent }}>
          <div className="ev-mandala h-full w-full">
            <Mandala className="h-full w-full" />
          </div>
        </div>
        <Motif ev={ev} />

        {/* Photograph in an arch */}
        <div className="relative z-10 flex w-full justify-center px-8 pt-20 md:w-1/2 md:px-0 md:pt-0">
          <Tilt className="relative w-[78%] max-w-[22rem] md:w-[54%] md:max-w-[26rem]" max={6}>
            <div className="ev-frame absolute -inset-3 rounded-t-full border" style={{ borderColor: `${t.accent}99` }} />
            <div className="ev-frame absolute -inset-6 rounded-t-full border opacity-50" style={{ borderColor: `${t.accent}55` }} />
            <div className="ev-photo overflow-hidden rounded-t-full shadow-2xl">
              <div className="ev-photo-inner scale-[1.12]">
                <SmartImage src={ev.photo.src} alt={ev.photo.alt} curtain className="aspect-[3/4] w-full" sizes="(min-width:768px) 30vw, 80vw" width={900} />
              </div>
            </div>
            <div className="sheen pointer-events-none absolute inset-0 rounded-t-full" />
          </Tilt>
        </div>

        {/* Details */}
        <div className="ev-text relative z-10 w-full px-7 pb-20 pt-10 sm:px-12 md:w-1/2 md:py-0 md:pl-0 md:pr-[7vw]">
          <p className="font-caps text-[11px] tracking-royal" style={{ color: t.muted }}>
            {String(index + 1).padStart(2, '0')} <span className="opacity-50">/ {String(total).padStart(2, '0')}</span>
          </p>
          <h3 id={`ev-${ev.id}`} className="ev-name mt-2 font-script text-[4.2rem] leading-[1.05] sm:text-8xl lg:text-[8.5rem]" style={{ color: t.accent }}>
            {ev.name}
          </h3>
          <p className="font-caps text-sm tracking-[0.3em] sm:text-base">{ev.tagline}</p>
          <p className="mt-5 max-w-lg font-display text-xl leading-relaxed" style={{ color: t.muted }}>
            {ev.description}
          </p>

          <dl className="mt-7 grid max-w-lg grid-cols-1 gap-x-8 gap-y-4 border-t pt-6 font-sans text-sm sm:grid-cols-2" style={{ borderColor: `${t.accent}55` }}>
            <div className="flex gap-3">
              <Clock size={18} className="mt-0.5 shrink-0" style={{ color: t.accent }} />
              <div>
                <dt className="sr-only">Date and time</dt>
                <dd className="font-medium">
                  {fmtWeekday(ev.start)}, {fmtDate(ev.start, { year: undefined })}
                </dd>
                <dd style={{ color: t.muted }}>
                  {fmtTime(ev.start)} – {fmtTime(ev.end)}
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0" style={{ color: t.accent }} />
              <div>
                <dt className="sr-only">Venue</dt>
                <dd className="font-medium">{ev.venue}</dd>
                <dd style={{ color: t.muted }}>{ev.address}</dd>
              </div>
            </div>
            <div className="flex gap-3 sm:col-span-2">
              <Shirt size={18} className="mt-0.5 shrink-0" style={{ color: t.accent }} />
              <div>
                <dt className="sr-only">Dress code</dt>
                <dd>
                  <span style={{ color: t.muted }}>Dress code · </span>
                  {ev.dressCode}
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <a
                href={mapsSearch(ev.mapQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                style={{ borderColor: t.accent, color: t.text }}
                data-cursor="Map"
              >
                <MapPin size={15} /> View Location
              </a>
            </Magnetic>
            <Magnetic>
              <button
                onClick={() =>
                  downloadIcs({ title: `${ev.name} — ${wedding.couple.groom.first} & ${wedding.couple.bride.first}`, start: ev.start, end: ev.end, location: `${ev.venue}, ${ev.address}`, description: ev.description })
                }
                className="btn-outline"
                style={{ borderColor: `${t.accent}88`, color: t.text }}
              >
                <CalendarPlus size={15} /> Save
              </button>
            </Magnetic>
          </div>
        </div>
        <div className="ev-dim pointer-events-none absolute inset-0 z-20 bg-black opacity-0" />
      </div>
    </article>
  );
}

/**
 * Section 5 — the five celebrations. Each event is a full-screen chapter
 * that stacks over the previous one like pages of a royal album.
 */
export function Events() {
  const ref = useGsap<HTMLElement>(({ el }) => {
    const cards = gsap.utils.toArray<HTMLElement>('.ev-card', el);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (next) {
          gsap.to(card.querySelector('.ev-inner'), { scale: 0.88, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true } });
          gsap.to(card.querySelector('.ev-dim'), { opacity: 0.55, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true } });
        }
        gsap.fromTo(card.querySelector('.ev-mandala'), { rotate: -45 }, { rotate: 45, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
    cards.forEach((card) => {
      const st = { trigger: card, start: 'top 65%', toggleActions: 'play none none none' };
      curtainReveal(card.querySelector('.ev-photo')!, { scrollTrigger: st });
      const tl = gsap.timeline({ scrollTrigger: st });
      tl.from(card.querySelectorAll('.ev-frame'), { scale: 0.85, opacity: 0, duration: 1.6, stagger: 0.12, ease: 'expo.out' }, 0)
        .from(card.querySelector('.ev-name'), { yPercent: 60, opacity: 0, rotate: -3, duration: 1.6, ease: 'expo.out' }, 0.25)
        .from(card.querySelectorAll('.ev-text > *:not(.ev-name)'), { y: 40, opacity: 0, duration: 1.2, stagger: 0.07, ease: 'expo.out' }, 0.35);
      // Inner photo drifts inside its arch for depth.
      gsap.fromTo(card.querySelector('.ev-photo-inner'), { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });

  return (
    <section id="events" ref={ref} className="relative bg-ivory" aria-label="Wedding events">
      <div className="paper-texture relative px-5 pb-20 pt-24 text-ink sm:pb-28 sm:pt-32">
        <SectionTitle tone="light" chapter="IV" kicker="Vedukalu" eyebrow="Five days · Five celebrations" title="The Celebrations" subtitle="From the golden glow of Haldi to a starlit reception — every ritual, a story of its own." />
      </div>
      {wedding.events.map((ev, i) => (
        <EventCard key={ev.id} ev={ev} index={i} total={wedding.events.length} />
      ))}
    </section>
  );
}
