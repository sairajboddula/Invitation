import Lenis from 'lenis';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createAudioEngine } from '../audio/ambient';
import { wedding } from '../config/wedding';
import { withBase } from '../lib/format';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/motion';

type Experience = {
  opened: boolean;
  open: (withSound: boolean) => void;
  musicOn: boolean;
  toggleMusic: () => void;
  chime: () => void;
  scrollTo: (target: string | number, offset?: number) => void;
  lockScroll: (locked: boolean) => void;
};

const Ctx = createContext<Experience | null>(null);

/** Mutable, render-free scroll state read inside animation loops. */
export const scrollState = { velocity: 0 };

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const audio = useMemo(() => createAudioEngine(wedding.music.src ? withBase(wedding.music.src) : undefined), []);

  // Smooth scrolling, driven by GSAP's ticker so ScrollTrigger and Lenis share one clock.
  useEffect(() => {
    ScrollTrigger.clearScrollMemory('manual');
    window.scrollTo(0, 0);
    if (prefersReducedMotion) return;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, touchMultiplier: 1.4 });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    // Shared scroll velocity — petals drift with the guest's scrolling.
    lenis.on('scroll', (l: Lenis) => (scrollState.velocity = l.velocity));
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenis.scrollTo(0, { immediate: true, force: true });
    lenis.stop();
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause the music while the tab is hidden, and resume when the guest returns.
  useEffect(() => {
    let resume = false;
    const onVis = () => {
      if (document.hidden && audio.playing) {
        resume = true;
        audio.stop();
      } else if (!document.hidden && resume) {
        resume = false;
        void audio.start();
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [audio]);

  const lockScroll = useCallback((locked: boolean) => {
    document.documentElement.classList.toggle('scroll-locked', locked);
    if (locked) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, []);

  // Keep the page locked behind the cover until the invitation is opened.
  useEffect(() => {
    lockScroll(!opened);
    if (opened) {
      const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
      return () => window.clearTimeout(id);
    }
  }, [opened, lockScroll]);

  const open = useCallback(
    (withSound: boolean) => {
      setOpened(true);
      if (withSound) {
        void audio.start().then(() => setMusicOn(audio.playing));
      }
    },
    [audio],
  );

  const toggleMusic = useCallback(() => {
    if (audio.playing) {
      audio.stop();
      setMusicOn(false);
    } else {
      void audio.start().then(() => setMusicOn(audio.playing));
    }
  }, [audio]);

  const scrollTo = useCallback((target: string | number, offset = 0) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target as string, { offset, duration: 2.2, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
    } else {
      const el = typeof target === 'string' ? document.querySelector(target) : null;
      const y = typeof target === 'number' ? target : el ? el.getBoundingClientRect().top + window.scrollY + offset : 0;
      window.scrollTo({ top: y, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }, []);

  const value = useMemo(
    () => ({ opened, open, musicOn, toggleMusic, chime: audio.chime, scrollTo, lockScroll }),
    [opened, open, musicOn, toggleMusic, audio, scrollTo, lockScroll],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useExperience() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useExperience must be used within ExperienceProvider');
  return c;
}
