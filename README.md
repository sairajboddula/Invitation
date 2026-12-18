# Venkat Sairaj & Srija — wedding invitation website

A cinematic Indian wedding invitation built with React, TypeScript, Tailwind CSS, GSAP and ScrollTrigger, Framer Motion and Lenis.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Deploy (GitHub Pages)

Every push to `main` builds and publishes the site with GitHub Actions (`.github/workflows/deploy.yml`) to:

**https://sairajboddula.github.io/Invitation/**

One-time setup: in the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.

Production builds use the base path `/Invitation/`. If you host it somewhere else (a custom domain, Netlify, and so on), build with `BASE_PATH=/ npm run build`.

## Make it yours

You don't need to touch any component. Everything lives in **`src/config/wedding.ts`**:

| What | Where in the config |
| --- | --- |
| Names, parents, monogram, hashtag | `couple` |
| Main ceremony date (drives the countdown) | `weddingDate` (ISO with `+05:30`) |
| Cover wording and invocation | `cover`, `invocation` |
| Hero message and photo | `hero` |
| Love story chapters | `story.chapters` |
| Haldi, Mehendi, Sangeet, Wedding, Reception | `events` (date, time, venue, map query, dress code, colours, motif) |
| Gallery photos | `gallery.photos` (`ratio` = width ÷ height) |
| Family invitation wording | `family` |
| Venue, travel notes, map | `venue` |
| RSVP deadline, max guests, backend, WhatsApp | `rsvp` |
| Closing blessing | `closing` |
| Background music | `music.src` |

### Photos
Put your photos in `public/photos/` and point to them:

```ts
photo: { src: '/photos/haldi.jpg', alt: 'Haldi ceremony' }
```

Unsplash links are only placeholders. If a photo ever fails to load, an ornamental panel replaces it, so guests never see a broken image.

### Music
Drop an mp3 into `public/music/` and set `music.src: '/music/shehnai.mp3'`. If you leave it empty, a gentle *mangala vaadyam* is synthesised in the browser: a nadaswaram-style melody in Raga Mohanam over a shruti drone and a soft thavil beat in Adi talam. Sound only starts after the guest taps the wax seal.

### RSVP
- If `rsvp.endpoint` is empty, the reply is saved in the guest's browser, and guests can also send it to you on WhatsApp (`rsvp.whatsapp`).
- To collect replies centrally, set `rsvp.endpoint` to any URL that accepts a JSON `POST`, such as Formspree, Google Apps Script or your own API. The payload is `{ name, attending, guests, events, message, submittedAt }`.

## Structure

```
src/
  config/wedding.ts        ← all content
  context/Experience.tsx   ← Lenis smooth scroll, open state, music
  audio/ambient.ts         ← generative music + temple-bell chime
  sections/                ← Cover, Hero, Story, Countdown, Events, Gallery,
                             Family, Venue, Rsvp, Closing
  components/ornaments/    ← procedural SVG mandala, toran, filigree, kalash, diya
  components/effects/      ← canvas petals & gold dust
  components/ui/           ← SplitText, Magnetic, Tilt, SmartImage, cursor, nav
```

## The film, chapter by chapter
- **Act I · Loader:** a gold mandala is drawn ring by ring while photos and fonts load (with a 000→100 counter).
- **Act II · The card:** carved gatefold doors, a toran of marigolds, and a silk ribbon tied with a wax seal.
- **Act III · Breaking the seal:** the wax cracks in two, the ribbon is pulled away, letterbox bars sweep in, light rays bloom and the doors swing open.
- **Interludes:** gradient intertitles melt one chapter's colour into the next while a gold thread draws out from a turning medallion. Edit their quotes in `src/App.tsx`.
- **Chapter rail (desktop):** a Roman numeral plus the chapter name, with a gold progress thread.
- **Ambient petals:** roses and marigold florets drift over the whole site and respond to scroll speed.
- **Image reveals:** a gilded curtain rises over each photo, then lifts as the image settles.
- **Ending:** a Telugu-cinema "శుభం" end card with credits.
- **Music control:** a floating button, always visible, with a first-time hint. Music pauses while the tab is hidden.

## Motion and accessibility
- Each section has its own motion: palace doors swing open, the hero arch expands, the story scrolls horizontally, event cards stack, the gallery reveals behind masks, and the map unveils in a circle.
- Phones get layouts built for small screens: a vertical story timeline, events without pinning, and fewer particles.
- `prefers-reduced-motion` turns off smooth scrolling, particles, pinning and reveals, so all content shows straight away.
- The site supports keyboard navigation, focus rings, alt text, screen-reader labels on split text, Escape to close dialogs, and arrow keys in the gallery.
