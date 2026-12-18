import { Marigold } from '../components/ornaments/Marigold';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { Check, Loader2, Minus, Pencil, Plus, Send } from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';
import { Particles } from '../components/effects/Particles';
import { Mandala } from '../components/ornaments/Mandala';
import { Divider } from '../components/ornaments/Ornaments';
import { Magnetic, SmartImage } from '../components/ui/Interactive';
import { SectionTitle } from '../components/ui/SectionTitle';
import { wedding } from '../config/wedding';
import { fmtDate } from '../lib/format';
import { useGsap } from '../lib/hooks';
import { gsap } from '../lib/motion';

type Reply = {
  name: string;
  attending: 'yes' | 'no' | '';
  guests: number;
  events: string[];
  message: string;
  submittedAt?: string;
};

const STORAGE_KEY = 'wedding-rsvp';
const CHECK = { hidden: { pathLength: 0 }, shown: { pathLength: 1 } } as unknown as Variants;
const empty: Reply = { name: '', attending: '', guests: 1, events: wedding.events.map((e) => e.id), message: '' };

function loadSaved(): Reply | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Reply) : null;
  } catch {
    return null;
  }
}

/** Section 9 — RSVP. Works with or without a backend (see `rsvp.endpoint` in the config). */
export function Rsvp() {
  const { rsvp } = wedding;
  const [saved] = useState(loadSaved);
  const [form, setForm] = useState<Reply>(saved ?? empty);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>(saved ? 'done' : 'idle');
  const [errors, setErrors] = useState<{ name?: string; attending?: string }>({});
  const [burst, setBurst] = useState(0);
  const uid = useId();

  const ref = useGsap<HTMLElement>(({ el }) => {
    gsap.fromTo('.rs-bg', { yPercent: -12, scale: 1.15 }, { yPercent: 12, scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.rs-card', { y: 120, opacity: 0, rotateX: 18, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: '.rs-card', start: 'top 88%', toggleActions: 'play none none none' } });
  });

  const set = <K extends keyof Reply>(k: K, v: Reply[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (k in errors) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (form.name.trim().length < 2) errs.name = 'Please tell us your name';
    if (!form.attending) errs.attending = 'Please let us know if you can join';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus('sending');
    const payload: Reply = { ...form, name: form.name.trim(), guests: form.attending === 'yes' ? form.guests : 0, submittedAt: new Date().toISOString() };
    try {
      if (rsvp.endpoint) {
        const res = await fetch(rsvp.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        await new Promise((r) => setTimeout(r, 1100));
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch {
        /* private mode — the reply still went through */
      }
      setForm(payload);
      setStatus('done');
      setBurst((b) => b + 1);
    } catch {
      setStatus('error');
    }
  };

  const whatsappText = encodeURIComponent(
    `Namaskaram! This is ${form.name}. ${form.attending === 'yes' ? `We joyfully accept your invitation — ${form.guests} guest${form.guests > 1 ? 's' : ''}.` : 'With regret, we will not be able to attend, but send our heartfelt blessings.'}${form.message ? ` Message: ${form.message}` : ''}`,
  );

  return (
    <section id="rsvp" ref={ref} className="relative overflow-clip bg-maroon-950 px-4 py-24 text-ink sm:py-36" aria-label="RSVP">
      <div className="rs-bg absolute inset-0">
        <SmartImage src={rsvp.photo.src} alt="" className="h-full w-full" width={1800} />
      </div>
      <div className="absolute inset-0 bg-maroon-950/[0.86]" />
      <div className="silk-texture absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
        <Marigold tone="orange" className="absolute left-[5%] top-[38%] hidden w-20 opacity-90 drop-shadow-2xl sm:block" data-speed="1.5" />
        <Marigold tone="yellow" className="absolute right-[5%] top-[60%] w-12 opacity-80 sm:w-20" data-speed="2" />
        <Marigold tone="rose" className="absolute right-[12%] top-[16%] w-8 opacity-60 blur-[1.5px] sm:w-12" data-speed="-0.8" />
      </div>
      <Particles mode="petals" density={8} burst={burst} className="absolute inset-0 z-20 h-full w-full" />

      <SectionTitle chapter="VIII" kicker="Javabu" eyebrow={rsvp.subtitle} title={rsvp.title} className="relative" />

      <div className="relative z-10 mx-auto mt-14 max-w-2xl" style={{ perspective: 1200 }}>
        <div className="rs-card relative overflow-clip bg-ivory/[0.97] px-6 py-10 shadow-[0_50px_120px_-20px_rgba(0,0,0,.6)] sm:px-14 sm:py-14">
          <div className="pointer-events-none absolute inset-2 border border-gold-500/50 sm:inset-3" />
          <div className="pointer-events-none absolute inset-3.5 border border-gold-500/20 sm:inset-5" />
          <Mandala className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 text-gold-500/10" rings={5} />

          <AnimatePresence mode="wait" initial={false}>
            {status !== 'done' ? (
              <motion.form
                key="form"
                onSubmit={submit}
                noValidate
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="field">
                  <input
                    id={`${uid}-name`}
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    placeholder=" "
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? `${uid}-name-err` : undefined}
                  />
                  <label htmlFor={`${uid}-name`}>Your full name</label>
                  {errors.name && (
                    <p id={`${uid}-name-err`} className="field-error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <fieldset className="mt-9">
                  <legend className="font-caps text-[11px] tracking-[0.25em] text-gold-700">Will you be attending?</legend>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-describedby={errors.attending ? `${uid}-att-err` : undefined}>
                    {[
                      { v: 'yes', t: 'Joyfully Accept', s: 'Count me in!' },
                      { v: 'no', t: 'Regretfully Decline', s: 'Sending blessings' },
                    ].map((o) => (
                      <label key={o.v} className={`choice ${form.attending === o.v ? 'is-active' : ''}`}>
                        <input type="radio" name="attending" value={o.v} checked={form.attending === o.v} onChange={() => set('attending', o.v as Reply['attending'])} className="sr-only" />
                        <span className="choice-dot" aria-hidden="true">
                          <Check size={12} />
                        </span>
                        <span>
                          <span className="block font-display text-xl text-maroon-800">{o.t}</span>
                          <span className="block font-sans text-xs text-ink/60">{o.s}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.attending && (
                    <p id={`${uid}-att-err`} className="field-error">
                      {errors.attending}
                    </p>
                  )}
                </fieldset>

                <AnimatePresence initial={false}>
                  {form.attending === 'yes' && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                      <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <span className="font-caps text-[11px] tracking-[0.25em] text-gold-700" id={`${uid}-guests`}>
                          Number of guests
                        </span>
                        <div className="flex items-center gap-4" role="group" aria-labelledby={`${uid}-guests`}>
                          <button type="button" className="stepper" onClick={() => set('guests', Math.max(1, form.guests - 1))} aria-label="Fewer guests" disabled={form.guests <= 1}>
                            <Minus size={16} />
                          </button>
                          <span className="w-10 text-center font-display text-4xl text-maroon-800 tabular-nums" aria-live="polite">
                            {form.guests}
                          </span>
                          <button type="button" className="stepper" onClick={() => set('guests', Math.min(rsvp.maxGuests, form.guests + 1))} aria-label="More guests" disabled={form.guests >= rsvp.maxGuests}>
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>
                      <p className="mt-8 font-caps text-[11px] tracking-[0.25em] text-gold-700">Celebrations you will attend</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {wedding.events.map((ev) => {
                          const on = form.events.includes(ev.id);
                          return (
                            <button
                              type="button"
                              key={ev.id}
                              aria-pressed={on}
                              onClick={() => set('events', on ? form.events.filter((x) => x !== ev.id) : [...form.events, ev.id])}
                              className={`chip ${on ? 'is-on' : ''}`}
                            >
                              {on && <Check size={12} />} {ev.name}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="field mt-9">
                  <textarea id={`${uid}-msg`} rows={3} value={form.message} onChange={(e) => set('message', e.target.value)} placeholder=" " maxLength={600} />
                  <label htmlFor={`${uid}-msg`}>A message for the couple (optional)</label>
                </div>

                {status === 'error' && <p className="field-error mt-6 text-center">Something went wrong sending your reply. Please try again.</p>}

                <div className="mt-10 flex justify-center">
                  <Magnetic>
                    <button type="submit" className="btn-maroon" disabled={status === 'sending'}>
                      {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                      <span>{status === 'sending' ? 'Sending your blessings…' : 'Send RSVP'}</span>
                    </button>
                  </Magnetic>
                </div>
                <p className="mt-5 text-center font-sans text-xs text-ink/50">Kindly respond by {fmtDate(`${rsvp.deadline}T12:00:00+05:30`)}</p>
              </motion.form>
            ) : (
              <motion.div
                key="done"
                className="relative flex flex-col items-center py-6 text-center"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                role="status"
              >
                <div className="relative flex h-32 w-32 items-center justify-center">
                  <motion.div className="absolute inset-0 text-gold-500" initial={{ rotate: -90, scale: 0.4, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}>
                    <Mandala className="h-full w-full" rings={4} />
                  </motion.div>
                  <svg viewBox="0 0 52 52" className="relative h-14 w-14 rounded-full bg-maroon-700 p-3 text-gold-200 shadow-lg">
                    <motion.path d="M14 27 l8 8 l16 -18" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" variants={CHECK} initial="hidden" animate="shown" transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }} />
                  </svg>
                </div>
                <p className="mt-6 font-caps text-[11px] tracking-royal text-gold-700">Response received</p>
                <h3 className="mt-3 font-script text-5xl text-maroon-700 sm:text-6xl">Dhanyavaadalu, {form.name.split(' ')[0]}!</h3>
                <Divider className="mt-4 h-6 w-52 text-gold-600" />
                <p className="mt-5 max-w-md font-display text-xl leading-relaxed text-ink/80">
                  {form.attending === 'yes'
                    ? `We are overjoyed! We have saved ${form.guests} seat${form.guests > 1 ? 's' : ''} for you and cannot wait to celebrate together.`
                    : 'You will be dearly missed. Thank you for your love and blessings — they mean the world to us.'}
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  {rsvp.whatsapp && (
                    <a href={`https://wa.me/${rsvp.whatsapp}?text=${whatsappText}`} target="_blank" rel="noopener noreferrer" className="btn-maroon">
                      <Send size={15} /> Share on WhatsApp
                    </a>
                  )}
                  <button onClick={() => setStatus('idle')} className="btn-outline border-maroon-700/50 text-maroon-800">
                    <Pencil size={14} /> Edit response
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
