import { ExternalLink, Hand, MapPin, Navigation2 } from 'lucide-react';
import { useState } from 'react';
import { ArchEdge } from '../components/ornaments/ArchEdge';
import { Magnetic, SmartImage, Tilt } from '../components/ui/Interactive';
import { SectionTitle } from '../components/ui/SectionTitle';
import { wedding } from '../config/wedding';
import { mapsDirections, mapsEmbed, mapsSearch } from '../lib/format';
import { curtainReveal, useGsap } from '../lib/hooks';
import { gsap } from '../lib/motion';

/** Section 8 — the venue, with layered parallax photographs and a map that "unveils" itself. */
export function Venue() {
  const { venue } = wedding;
  const [mapActive, setMapActive] = useState(false);
  const ref = useGsap<HTMLElement>(({ el }) => {
    gsap.fromTo('.vn-back', { yPercent: 10 }, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.vn-photos', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.vn-front', { yPercent: 30 }, { yPercent: -25, ease: 'none', scrollTrigger: { trigger: '.vn-photos', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.vn-back-img', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'expo.inOut', scrollTrigger: { trigger: '.vn-photos', start: 'top 75%', toggleActions: 'play none none none' } });
    curtainReveal(el.querySelector('.vn-front')!, { delay: 0.5, scrollTrigger: { trigger: '.vn-photos', start: 'top 70%', toggleActions: 'play none none none' } });
    gsap.from('.vn-info > *', { y: 40, opacity: 0, stagger: 0.1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.vn-info', start: 'top 80%', toggleActions: 'play none none none' } });
    const map = el.querySelector('.vn-map');
    gsap.fromTo(map, { clipPath: 'circle(8% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', ease: 'power2.out', scrollTrigger: { trigger: map, start: 'top 85%', end: 'center 50%', scrub: 0.8 } });
    gsap.from('.vn-pin', { y: -160, opacity: 0, duration: 1.4, ease: 'bounce.out', scrollTrigger: { trigger: map, start: 'center 60%', toggleActions: 'play none none none' } });
  });

  return (
    <section id="venue" ref={ref} className="relative overflow-clip bg-maroon-900 text-gold-100" aria-label="Venue and location">
      <ArchEdge color="#f3e5c8" />
      <div className="silk-texture absolute inset-0 opacity-60" />
      <div className="relative px-5 pb-16 pt-20 sm:pt-28">
        <SectionTitle chapter="VII" kicker="Vedika" eyebrow="Where hearts meet" title={venue.title} />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="vn-photos relative h-[62vh] min-h-[420px] sm:h-[70vh]">
          <div className="vn-back absolute left-0 top-0 h-[82%] w-[78%]">
            <Tilt className="h-full w-full" max={5}>
              <SmartImage src={venue.photos[0].src} alt={venue.photos[0].alt} className="vn-back-img h-full w-full rounded-t-[999px] shadow-2xl" sizes="(min-width:1024px) 40vw, 80vw" width={1100} />
              <div className="pointer-events-none absolute -inset-3 rounded-t-[999px] border border-gold-400/50" />
            </Tilt>
          </div>
          <div className="vn-front absolute bottom-0 right-0 h-[48%] w-[48%] border-[6px] border-maroon-900 shadow-2xl">
            <SmartImage src={venue.photos[1].src} alt={venue.photos[1].alt} curtain className="h-full w-full" sizes="(min-width:1024px) 22vw, 45vw" width={700} />
          </div>
        </div>

        <div className="vn-info">
          <p className="font-caps text-xs tracking-royal text-gold-400">The main ceremony</p>
          <h3 className="mt-3 font-display text-5xl font-light leading-tight text-ivory sm:text-6xl">{venue.name}</h3>
          <p className="mt-6 max-w-xl font-display text-xl leading-relaxed text-gold-100/75">{venue.description}</p>
          <p className="mt-6 flex max-w-xl items-start gap-3 font-sans text-sm leading-relaxed text-gold-200">
            <MapPin size={18} className="mt-0.5 shrink-0 text-gold-400" /> {venue.address}
          </p>
          <ul className="mt-8 divide-y divide-gold-500/20 border-y border-gold-500/20">
            {venue.travel.map((t) => (
              <li key={t.label} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-caps text-[11px] tracking-[0.25em] text-gold-400">{t.label}</span>
                <span className="font-display text-lg text-ivory/90">{t.value}</span>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-4">
            <Magnetic>
              <a href={mapsDirections(venue.mapQuery)} target="_blank" rel="noopener noreferrer" className="btn-gold" data-cursor="Go">
                <Navigation2 size={16} /> Get Directions
              </a>
            </Magnetic>
            <Magnetic>
              <a href={mapsSearch(venue.mapQuery)} target="_blank" rel="noopener noreferrer" className="btn-outline border-gold-400 text-gold-100">
                <ExternalLink size={15} /> Open in Maps
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-28 sm:px-8">
        <div className="vn-map relative aspect-[4/5] overflow-hidden border border-gold-500/40 sm:aspect-[16/7]">
          <iframe
            title={`Map showing ${venue.name}`}
            src={mapsEmbed(venue.mapQuery)}
            className="map-frame absolute inset-0 h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_rgba(42,10,14,.7)]" />
          {!mapActive && (
            <button
              onClick={() => setMapActive(true)}
              className="group absolute inset-0 flex items-end justify-center pb-6"
              aria-label="Enable map interaction"
              data-cursor="Explore"
            >
              <span className="flex items-center gap-2 rounded-full bg-maroon-950/80 px-4 py-2 font-caps text-[10px] tracking-[0.25em] text-gold-200 transition group-hover:bg-maroon-800">
                <Hand size={14} /> Tap to explore the map
              </span>
            </button>
          )}
          <div className="vn-pin pointer-events-none absolute left-1/2 top-1/2 -ml-5 -mt-12 flex flex-col items-center" aria-hidden="true">
            <span className="flex h-10 w-10 items-center justify-center rounded-full rounded-bl-none -rotate-45 bg-maroon-700 shadow-xl ring-2 ring-gold-400">
              <span className="rotate-45 font-script text-lg text-gold-200">{wedding.couple.monogram[0]}</span>
            </span>
            <span className="mt-1 h-2 w-6 rounded-full bg-black/30 blur-[2px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
