const tz = 'Asia/Kolkata';

export const fmtDate = (iso: string, opts: Intl.DateTimeFormatOptions = {}) =>
  new Intl.DateTimeFormat('en-IN', { timeZone: tz, day: 'numeric', month: 'long', year: 'numeric', ...opts }).format(
    new Date(iso),
  );

export const fmtWeekday = (iso: string) =>
  new Intl.DateTimeFormat('en-IN', { timeZone: tz, weekday: 'long' }).format(new Date(iso));

export const fmtTime = (iso: string) =>
  new Intl.DateTimeFormat('en-IN', { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true })
    .format(new Date(iso))
    .toUpperCase();

/** "14 · 02 · 2027" */
export const fmtDots = (iso: string) => {
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: tz, day: '2-digit', month: '2-digit', year: 'numeric' })
    .formatToParts(new Date(iso))
    .reduce<Record<string, string>>((a, x) => ((a[x.type] = x.value), a), {});
  return `${p.day} · ${p.month} · ${p.year}`;
};

export const mapsSearch = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const mapsDirections = (q: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
export const mapsEmbed = (q: string) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`;

/**
 * Resolves a site-relative path such as '/photos/us.jpg' against the deploy
 * base (e.g. '/Invitation/' on GitHub Pages). Full URLs pass through unchanged.
 */
export const withBase = (src: string) =>
  src.startsWith('/') && !src.startsWith('//') ? `${import.meta.env.BASE_URL}${src.slice(1)}` : src;

/** Builds a responsive URL for Unsplash images; local/other URLs are resolved against the base path. */
export const imgUrl = (src: string, w: number, q = 72) =>
  src.includes('images.unsplash.com') ? `${src}?auto=format&fit=crop&w=${w}&q=${q}` : withBase(src);

export const imgSrcSet = (src: string, widths = [480, 800, 1200, 1800]) =>
  src.includes('images.unsplash.com') ? widths.map((w) => `${imgUrl(src, w)} ${w}w`).join(', ') : undefined;

/** Generates an .ics calendar file for an event and triggers a download. */
export function downloadIcs(o: { title: string; start: string; end: string; location: string; description: string }) {
  const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const esc = (s: string) => s.replace(/[,;\\]/g, (m) => '\\' + m).replace(/\n/g, '\\n');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Subha Vivaham//Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${stamp(o.start)}-${Math.random().toString(36).slice(2)}@invitation`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART:${stamp(o.start)}`,
    `DTEND:${stamp(o.end)}`,
    `SUMMARY:${esc(o.title)}`,
    `LOCATION:${esc(o.location)}`,
    `DESCRIPTION:${esc(o.description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${o.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
