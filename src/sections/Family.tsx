import { Marigold } from '../components/ornaments/Marigold';
import { CornerOrnament, Divider, Kalash } from '../components/ornaments/Ornaments';
import { Mandala } from '../components/ornaments/Mandala';
import { SplitText } from '../components/ui/SplitText';
import { wedding } from '../config/wedding';
import { fmtDate, fmtWeekday } from '../lib/format';
import { drawPaths, useGsap } from '../lib/hooks';
import { gsap } from '../lib/motion';

/** Section 7 — the traditional invitation card, worded as the families would print it. */
export function Family() {
  const { family, couple } = wedding;
  const ref = useGsap<HTMLElement>(({ el }) => {
    const card = el.querySelector('.fam-card')!;
    drawPaths(card, { duration: 2.8, stagger: 0.03, scrollTrigger: { trigger: card, start: 'top 75%', toggleActions: 'play none none none' } });
    gsap.from('.fam-line', { opacity: 0, y: 26, duration: 1.3, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: card, start: 'top 70%', toggleActions: 'play none none none' } });
    gsap.from('.fam-col', { opacity: 0, x: (i) => (i ? 60 : -60), duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.fam-cols', start: 'top 85%', toggleActions: 'play none none none' } });
    gsap.fromTo('.fam-mandala', { rotate: 0 }, { rotate: 90, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo(card, { y: 80 }, { y: -40, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  return (
    <section id="family" ref={ref} className="relative overflow-clip bg-champagne px-4 py-24 text-ink sm:px-8 sm:py-36" aria-label="Family invitation">
      <div className="paper-texture absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
        <Marigold tone="orange" className="absolute left-[3%] top-[30%] w-14 opacity-90 drop-shadow-xl sm:w-24" data-speed="1.8" />
        <Marigold tone="rose" className="absolute right-[4%] top-[18%] w-10 opacity-80 sm:w-20" data-speed="-1.2" />
        <Marigold tone="yellow" className="absolute bottom-[16%] right-[7%] w-12 opacity-80 sm:w-16" data-speed="2.2" />
        <Marigold tone="orange" className="absolute bottom-[8%] left-[8%] hidden w-10 opacity-50 blur-[2px] sm:block" data-speed="0.6" />
      </div>
      <div className="pointer-events-none absolute -left-[25vmax] -top-[25vmax] h-[60vmax] w-[60vmax]">
        <div className="fam-mandala h-full w-full">
          <Mandala className="h-full w-full text-gold-600/[0.12]" />
        </div>
      </div>
      <div className="pointer-events-none absolute -bottom-[25vmax] -right-[25vmax] h-[60vmax] w-[60vmax]">
        <div className="fam-mandala h-full w-full">
          <Mandala className="h-full w-full text-maroon-600/[0.08]" />
        </div>
      </div>

      <div className="fam-card relative mx-auto max-w-4xl bg-ivory px-6 py-16 text-center shadow-[0_40px_120px_-30px_rgba(90,18,32,.35)] sm:px-16 sm:py-24">
        {/* Frame */}
        <svg className="frame-svg pointer-events-none absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] text-gold-600 sm:inset-5 sm:h-[calc(100%-2.5rem)] sm:w-[calc(100%-2.5rem)]" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
          <rect x="0.5" y="0.5" width="99" height="99" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" strokeWidth="1" />
          <rect x="1.5" y="1.2" width="97" height="97.6" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" strokeWidth=".5" opacity=".6" />
        </svg>
        <CornerOrnament className="absolute left-3 top-3 h-16 w-16 text-gold-600 sm:left-5 sm:top-5 sm:h-28 sm:w-28" />
        <CornerOrnament className="absolute right-3 top-3 h-16 w-16 -scale-x-100 text-gold-600 sm:right-5 sm:top-5 sm:h-28 sm:w-28" />
        <CornerOrnament className="absolute bottom-3 left-3 h-16 w-16 -scale-y-100 text-gold-600 sm:bottom-5 sm:left-5 sm:h-28 sm:w-28" />
        <CornerOrnament className="absolute bottom-3 right-3 h-16 w-16 -scale-100 text-gold-600 sm:bottom-5 sm:right-5 sm:h-28 sm:w-28" />

        <Kalash className="mx-auto h-24 w-20 text-maroon-700 sm:h-32 sm:w-28" />
        <p className="fam-line mt-4 font-deva text-xl text-maroon-700 sm:text-2xl">{wedding.invocation}</p>
        <SplitText as="h2" text={family.title} className="mt-6 font-display text-4xl font-light text-maroon-800 sm:text-6xl" stagger={0.03} />
        <Divider className="mx-auto mt-5 h-6 w-56 text-gold-600" />

        <p className="fam-line mt-8 font-caps text-[10px] tracking-royal text-gold-700 sm:text-xs">{family.blessingsFrom}</p>
        <p className="fam-line mx-auto mt-3 max-w-2xl font-display text-lg italic leading-relaxed text-ink/80 sm:text-xl">{family.elders}</p>

        <div className="fam-line mx-auto mt-10 max-w-2xl">
          <p className="font-display text-xl text-ink sm:text-2xl">
            <span className="font-medium">{couple.bride.parents}</span>
            <span className="mx-2 text-gold-700">&amp;</span>
            <span className="font-medium">{couple.groom.parents}</span>
          </p>
          <p className="mt-4 font-display text-lg italic leading-relaxed text-ink/75 sm:text-xl">{family.invitationText}</p>
        </div>

        <div className="fam-line mt-8 flex flex-col items-center gap-1 sm:mt-10">
          <span className="font-caps text-xs tracking-royal text-gold-700">{couple.bride.honorific}</span>
          <span className="font-script text-6xl leading-tight text-maroon-700 sm:text-8xl">{couple.bride.first}</span>
          <span className="font-display text-base italic text-ink/70 sm:text-lg">
            {couple.bride.note} {couple.bride.parents}
          </span>
          <span className="my-2 font-caps text-sm tracking-royal text-gold-700">with</span>
          <span className="font-caps text-xs tracking-royal text-gold-700">{couple.groom.honorific}</span>
          <span className="font-script text-6xl leading-tight text-maroon-700 sm:text-8xl">{couple.groom.first}</span>
          <span className="font-display text-base italic text-ink/70 sm:text-lg">
            {couple.groom.note} {couple.groom.parents}
          </span>
        </div>

        <p className="fam-line mt-10 font-caps text-[11px] tracking-royal text-maroon-700 sm:text-sm">
          {fmtWeekday(wedding.weddingDate)} · {fmtDate(wedding.weddingDate)} · {wedding.city}
        </p>

        <div className="fam-cols mt-14 grid gap-10 border-t border-gold-600/30 pt-12 sm:grid-cols-2 sm:gap-6">
          {[family.brideFamily, family.groomFamily].map((f) => (
            <div key={f.label} className="fam-col">
              <p className="font-caps text-xs tracking-royal text-gold-700">{f.label}</p>
              <ul className="mt-4 space-y-1.5 font-display text-lg text-ink/80">
                {f.members.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="fam-line mx-auto mt-12 max-w-xl font-display text-lg italic text-ink/70">{family.compliments}</p>
        <p className="fam-line mt-4 font-script text-3xl text-maroon-700 sm:text-4xl">{family.closingLine}</p>
      </div>
    </section>
  );
}
