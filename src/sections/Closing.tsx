import { ArrowUp } from 'lucide-react';
import { Particles } from '../components/effects/Particles';
import { Mandala } from '../components/ornaments/Mandala';
import { CornerOrnament, Divider, Lotus, Toran } from '../components/ornaments/Ornaments';
import { Magnetic } from '../components/ui/Interactive';
import { SplitText } from '../components/ui/SplitText';
import { wedding } from '../config/wedding';
import { useExperience } from '../context/Experience';
import { fmtDots } from '../lib/format';
import { drawPaths, useGsap } from '../lib/hooks';
import { gsap } from '../lib/motion';

/** Section 10 — blessings, thanks and a final golden frame that closes the film. */
export function Closing() {
  const { closing, couple } = wedding;
  const { scrollTo } = useExperience();
  const ref = useGsap<HTMLElement>(({ el }) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 55%', toggleActions: 'play none none none' } });
    tl.add(() => void drawPaths(el.querySelector('.cl-frame')!, { duration: 3, stagger: 0.02 }))
      .from('.cl-toran', { yPercent: -110, duration: 1.8, ease: 'back.out(1.3)' }, 0)
      .from('.cl-fade', { opacity: 0, y: 30, duration: 1.4, stagger: 0.15, ease: 'expo.out' }, 0.4)
      .from('.cl-lotus', { scale: 0, rotate: -30, opacity: 0, duration: 1.6, ease: 'back.out(1.6)' }, 1);
    const end = gsap.timeline({ scrollTrigger: { trigger: '.cl-end', start: 'top 60%', toggleActions: 'play none none none' } });
    end.fromTo('.cl-shubham', { opacity: 0, scale: 1.25, letterSpacing: '0.2em' }, { opacity: 1, scale: 1, letterSpacing: '0em', duration: 2.6, ease: 'expo.out' })
      .from('.cl-credit', { opacity: 0, y: 20, duration: 1.2, stagger: 0.15, ease: 'expo.out' }, 1);
    gsap.fromTo('.cl-mandala', { rotate: -90, scale: 0.7 }, { rotate: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: true } });
  });

  return (
    <footer ref={ref} className="relative overflow-clip bg-maroon-950 text-gold-100" aria-label="Closing blessings">
      <div className="silk-texture absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="cl-mandala h-[140vmin] w-[140vmin] shrink-0">
          <Mandala className="spin-slower h-full w-full text-gold-400/[0.1]" />
        </div>
      </div>
      <Particles mode="petals" density={14} className="absolute inset-0 z-10 h-full w-full" />
      <Toran className="cl-toran absolute inset-x-0 top-0 z-20 h-16 w-full sm:h-24" swags={6} />

      <div className="relative z-20 flex min-h-[100svh] items-center justify-center px-5 pb-16 pt-28 sm:px-10">
        <div className="cl-frame pointer-events-none absolute inset-4 top-24 sm:inset-10 sm:top-32">
          <svg className="frame-svg absolute inset-0 h-full w-full text-gold-400" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
            <rect x="0.5" y="0.5" width="99" height="99" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
            <rect x="1.3" y="1.3" width="97.4" height="97.4" fill="none" stroke="currentColor" strokeWidth=".5" opacity=".5" vectorEffect="non-scaling-stroke" />
          </svg>
          <CornerOrnament className="absolute left-0 top-0 h-20 w-20 text-gold-400 sm:h-32 sm:w-32" />
          <CornerOrnament className="absolute right-0 top-0 h-20 w-20 -scale-x-100 text-gold-400 sm:h-32 sm:w-32" />
          <CornerOrnament className="absolute bottom-0 left-0 h-20 w-20 -scale-y-100 text-gold-400 sm:h-32 sm:w-32" />
          <CornerOrnament className="absolute bottom-0 right-0 h-20 w-20 -scale-100 text-gold-400 sm:h-32 sm:w-32" />
        </div>

        <div className="relative max-w-3xl py-14 text-center">
          <p className="cl-fade font-deva text-2xl text-gold-300 sm:text-3xl">{closing.blessing}</p>
          <p className="cl-fade mt-2 font-caps text-[10px] tracking-royal text-gold-500 sm:text-xs">{closing.blessingTranslation}</p>
          <SplitText as="h2" text={closing.title} variant="blur" stagger={0.08} className="mt-8 font-script text-7xl text-gold-gradient sm:text-9xl" charClassName="pr-[0.04em]" />
          <Divider className="mx-auto mt-4 h-6 w-60 text-gold-400" />
          <p className="cl-fade mx-auto mt-8 max-w-xl font-display text-xl italic leading-relaxed text-gold-100/80 sm:text-2xl">{closing.message}</p>
          <p className="cl-fade mt-10 font-display text-lg italic text-gold-300">{closing.signOff}</p>
          <p className="cl-fade mt-1 font-script text-5xl text-gold-gradient sm:text-7xl">
            {couple.groom.first} <span className="font-caps text-xl text-gold-400 sm:text-2xl">&amp;</span> {couple.bride.first}
          </p>
          <Lotus className="cl-lotus mx-auto mt-8 h-10 w-20 text-gold-400" />
          <p className="cl-fade mt-6 font-caps text-xs tracking-royal text-gold-300">{fmtDots(wedding.weddingDate)}</p>
          <p className="cl-fade mt-2 font-caps text-[11px] tracking-royal text-gold-500">{couple.hashtag}</p>
          <div className="cl-fade mt-10">
            <Magnetic>
              <button onClick={() => scrollTo(0)} className="btn-outline border-gold-400/60 text-gold-200" aria-label="Back to the beginning">
                <ArrowUp size={15} /> Back to the beginning
              </button>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* End card — every Telugu film closes on "Shubham" */}
      <div className="cl-end relative z-20 flex min-h-[80svh] flex-col items-center justify-center bg-gradient-to-b from-transparent via-black/70 to-black px-6 pb-16 pt-24 text-center">
        <p className="cl-shubham font-deva text-[clamp(5rem,22vw,14rem)] leading-none text-gold-gradient" lang="te">
          శుభం
        </p>
        <p className="cl-credit mt-4 font-caps text-[10px] tracking-royal text-gold-500">Shubham · The beginning of forever</p>
        <dl className="mt-14 grid max-w-xl grid-cols-1 gap-6 font-display text-gold-100/80 sm:grid-cols-3 sm:gap-10">
          {[
            ['Starring', `${couple.groom.first} & ${couple.bride.first}`],
            ['Directed by', 'Destiny'],
            ['Produced by', 'Our two families'],
          ].map(([k, v]) => (
            <div key={k} className="cl-credit">
              <dt className="font-caps text-[9px] tracking-[0.3em] text-gold-500">{k}</dt>
              <dd className="mt-1 text-lg italic">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="cl-credit mt-14 font-caps text-[9px] tracking-[0.3em] text-gold-600/80">
          {wedding.city} · {new Date(wedding.weddingDate).getFullYear()}
        </p>
      </div>
    </footer>
  );
}
