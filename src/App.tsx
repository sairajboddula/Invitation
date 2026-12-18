import { useEffect, useLayoutEffect } from 'react';
import { Particles } from './components/effects/Particles';
import { CustomCursor } from './components/ui/CustomCursor';
import { ChapterRail, FilmOverlay, MusicControl } from './components/ui/Film';
import { Navigation } from './components/ui/Navigation';
import { ExperienceProvider, useExperience } from './context/Experience';
import { gsap, isMobile, prefersReducedMotion, ScrollTrigger } from './lib/motion';
import { Closing } from './sections/Closing';
import { Countdown } from './sections/Countdown';
import { Cover } from './sections/Cover';
import { Events } from './sections/Events';
import { Family } from './sections/Family';
import { Gallery } from './sections/Gallery';
import { Hero } from './sections/Hero';
import { Interlude } from './sections/Interlude';
import { Rsvp } from './sections/Rsvp';
import { Story } from './sections/Story';
import { Venue } from './sections/Venue';

/**
 * Layered depth: any element with `data-speed` drifts against the scroll.
 * Positive values rise faster than the page, negative values lag behind.
 */
function useDepthParallax() {
  useLayoutEffect(() => {
    if (prefersReducedMotion) return;
    const amp = isMobile() ? 60 : 120;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-speed]').forEach((el) => {
        const speed = parseFloat(el.dataset.speed || '0');
        gsap.fromTo(
          el,
          { y: speed * amp },
          { y: -speed * amp, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
        );
      });
    });
    return () => ctx.revert();
  }, []);
}

/** Petals and marigold florets that drift over the whole film once it is open. */
function AmbientPetals() {
  const { opened } = useExperience();
  if (!opened) return null;
  return <Particles mode="petals" density={isMobile() ? 5 : 4} wind florets={0.35} className="fixed inset-0 z-[30] h-full w-full" />;
}

export default function App() {
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    // Fonts change text metrics — recalculate every trigger once they are in.
    void document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);
  useDepthParallax();

  return (
    <ExperienceProvider>
      <a href="#story" className="skip-link">
        Skip to content
      </a>
      <CustomCursor />
      <Cover />
      <Navigation />
      <ChapterRail />
      <MusicControl />
      <AmbientPetals />
      <FilmOverlay />
      <main>
        <Hero />
        <Interlude from="#1c0609" to="#fbf6ec" telugu="ఒక అందమైన ప్రయాణం" quote="Some journeys are written in the stars, and blessed by the ones we love." />
        <Story />
        <Countdown />
        <Events />
        <Interlude from="#0f1a2e" to="#1c0609" telugu="జ్ఞాపకాలు" quote="Moments fade into time — but memories bloom forever." />
        <Gallery />
        <Interlude from="#1c0609" to="#f3e5c8" telugu="రెండు కుటుంబాలు, ఒకే బంధం" quote="Two families, one beautiful bond." />
        <Family />
        <Venue />
        <Rsvp />
      </main>
      <Closing />
    </ExperienceProvider>
  );
}
