/**
 * ────────────────────────────────────────────────────────────────────────────
 *  WEDDING CONFIGURATION — edit everything about the invitation here.
 * ────────────────────────────────────────────────────────────────────────────
 *
 *  Photos: every image is a { src, alt } pair. `src` can be
 *    • a remote URL (the placeholders use Unsplash), or
 *    • a local file — drop your photo in /public/photos and use '/photos/name.jpg'.
 *
 *  Dates use ISO 8601 with the Indian time-zone offset (+05:30) so the
 *  countdown is correct for guests anywhere in the world.
 */

export type Photo = { src: string; alt: string };

/** Unsplash helper for the placeholder imagery (safe to delete once you use your own). */
const u = (id: string, alt: string): Photo => ({
  src: `https://images.unsplash.com/photo-${id}`,
  alt,
});

export type WeddingEvent = {
  id: string;
  name: string;
  /** Short poetic subtitle shown under the event name. */
  tagline: string;
  description: string;
  start: string; // ISO date-time
  end: string; // ISO date-time
  venue: string;
  address: string;
  /** Anything Google Maps understands: a place name, address or "lat,lng". */
  mapQuery: string;
  dressCode: string;
  photo: Photo;
  /** Visual theme of the event card. */
  theme: {
    bg: string; // card background
    accent: string; // ornaments / highlights
    text: string; // main text colour
    muted: string; // secondary text colour
  };
  motif: 'sun' | 'paisley' | 'music' | 'flame' | 'star';
};

export const wedding = {
  couple: {
    bride: {
      first: 'Srija',
      full: 'Srija',
      /** Traditional Telugu honorific printed before the bride's name (Chiranjeevi Lakshmi Sowbhagyavathi). */
      honorific: 'Chi. La. Sow.',
      parents: 'Smt. Bride’s Mother & Sri Bride’s Father',
      note: 'Daughter of',
    },
    groom: {
      first: 'Venkat Sairaj',
      full: 'Venkat Sairaj',
      /** Traditional Telugu honorific printed before the groom's name (Chiranjeevi). */
      honorific: 'Chi.',
      parents: 'Smt. Groom’s Mother & Sri Groom’s Father',
      note: 'Son of',
    },
    /** Monogram letters shown in the navigation and wax seal. */
    monogram: ['V', 'S'] as const,
    hashtag: '#VenkatWedsSrija',
  },

  /** The main ceremony (Sumuhurtham) — drives the countdown and the hero date. */
  weddingDate: '2027-02-14T19:30:00+05:30',
  city: 'Sircilla, Telangana',

  /** Opening invocation shown on the cover — the traditional Telugu wedding-card blessing. */
  invocation: '॥ శ్రీరస్తు ॥ శుభమస్తు ॥ అవిఘ్నమస్తు ॥',
  invocationTranslation: 'May there be prosperity, auspiciousness and no obstacles',

  cover: {
    preface: 'Together with their families',
    request: 'request the honour of your presence at their wedding celebration',
    buttonLabel: 'Open Invitation',
  },

  hero: {
    eyebrow: 'The Wedding Celebration of',
    intro:
      'Two hearts, one sacred fire, and a lifetime of promises. Beneath a mandap of mango leaves and jasmine, to the sound of the nadaswaram, we begin forever — and it would mean the world to have you beside us.',
    photo: u('1621621667797-e06afc217fb0', 'The couple laughing together beneath dried flowers'),
  },

  story: {
    title: 'Our Story',
    intro:
      'Every love story is beautiful, but ours is our favourite. Here are the moments that wrote us into one another.',
    chapters: [
      {
        year: '2019',
        title: 'A Chance Meeting',
        text: 'A rain-soaked monsoon evening in Hyderabad, one shared umbrella, and a conversation over Irani chai that lasted until the cafe closed its doors.',
        photo: u('1520854221256-17451cc331bf', 'Two hands reaching for each other'),
      },
      {
        year: '2021',
        title: 'Growing Together',
        text: 'Two careers, two cities and countless late-night calls. Distance only taught us how close two hearts can truly be.',
        photo: u('1532712938310-34cb3982ef74', 'A couple walking together into the hills'),
      },
      {
        year: '2025',
        title: 'The Families Meet',
        text: 'Over a festive Telangana meal, two families became one — and the elders smiled as the horoscopes matched perfectly.',
        photo: u('1604017011826-d3b4c23f8914', 'The couple embracing in an open field'),
      },
      {
        year: '2027',
        title: 'Forever Begins',
        text: 'Now, with the blessings of our families, we tie the sacred Mangalsutra and take the seven steps — and we would love for you to walk with us.',
        photo: u('1597157639073-69284dc0fdaf', 'Bride and groom’s hands adorned with mehendi and bangles'),
      },
    ],
  },

  countdown: {
    title: 'Counting the Moments',
    subtitle: 'Until the sacred Sumuhurtham at Sai Manikanta Gardens',
  },

  events: [
    {
      id: 'haldi',
      name: 'Haldi',
      tagline: 'Pellikuthuru & Pellikoduku',
      description:
        'The bride and groom are dressed in turmeric and blessed with mangala snanam — a morning of laughter, marigolds and the glow of new beginnings.',
      start: '2027-02-12T10:00:00+05:30',
      end: '2027-02-12T13:00:00+05:30',
      venue: 'Bride’s Residence',
      address: 'Sircilla, Telangana 505301',
      mapQuery: 'Sircilla, Telangana 505301',
      dressCode: 'Shades of yellow & sunshine',
      photo: u('1617627143750-d86bc21e42bb', 'Bride in a golden silk saree with temple jewellery'),
      theme: { bg: '#f6d36b', accent: '#8a4b00', text: '#3a1d00', muted: '#6b3f0a' },
      motif: 'sun',
    },
    {
      id: 'mehendi',
      name: 'Mehendi',
      tagline: 'Stories in Henna',
      description:
        'Intricate gorintaku designs, folk songs and dancing — an afternoon where every swirl hides a secret and a promise.',
      start: '2027-02-12T16:00:00+05:30',
      end: '2027-02-12T20:00:00+05:30',
      venue: 'Bride’s Residence',
      address: 'Sircilla, Telangana 505301',
      mapQuery: 'Sircilla, Telangana 505301',
      dressCode: 'Emerald, mint & floral prints',
      photo: u('1597157639073-69284dc0fdaf', 'Hands adorned with mehendi and red bangles'),
      theme: { bg: '#1f4a36', accent: '#e9c873', text: '#f7efd8', muted: '#c9d6b9' },
      motif: 'paisley',
    },
    {
      id: 'sangeet',
      name: 'Sangeet',
      tagline: 'A Night of Music & Dance',
      description:
        'The families take the stage! An evening of Telugu chartbusters, dappu beats and dancing until the stars blush.',
      start: '2027-02-13T19:00:00+05:30',
      end: '2027-02-13T23:30:00+05:30',
      venue: 'Sai Manikanta Gardens',
      address: 'Sircilla, Telangana 505301, India',
      mapQuery: 'Sai Manikanta Gardens, Sircilla, Telangana 505301',
      dressCode: 'Indo-western glamour, jewel tones',
      photo: u('1492684223066-81342ee5ff30', 'Confetti raining over a dancing crowd'),
      theme: { bg: '#2b1446', accent: '#f0c36b', text: '#f6ecff', muted: '#cdb9e3' },
      motif: 'music',
    },
    {
      id: 'wedding',
      name: 'Sumuhurtham',
      tagline: 'The Wedding Ceremony',
      description:
        'Before the sacred fire and to the sound of mangala vaadyam — Jeelakarra Bellam, Mangalya Dharana and Talambralu, as we exchange the vows of a lifetime.',
      start: '2027-02-14T19:30:00+05:30',
      end: '2027-02-14T23:30:00+05:30',
      venue: 'Sai Manikanta Gardens',
      address: 'Sircilla, Telangana 505301, India',
      mapQuery: 'Sai Manikanta Gardens, Sircilla, Telangana 505301',
      dressCode: 'Traditional — pattu sarees, pancha & kurta',
      photo: u('1587271407850-8d438ca9fdf2', 'A grand mandap glowing beneath a chandelier'),
      theme: { bg: '#5a1220', accent: '#e2c27a', text: '#fbf1d6', muted: '#e6c7b8' },
      motif: 'flame',
    },
    {
      id: 'reception',
      name: 'Reception',
      tagline: 'An Evening of Celebration',
      description:
        'Join us to bless the newlyweds — an evening of a grand Telangana feast, music and celebration with family and friends.',
      start: '2027-02-15T19:00:00+05:30',
      end: '2027-02-15T23:00:00+05:30',
      venue: 'Sai Manikanta Gardens',
      address: 'Sircilla, Telangana 505301, India',
      mapQuery: 'Sai Manikanta Gardens, Sircilla, Telangana 505301',
      dressCode: 'Indian formal',
      photo: u('1606800052052-a08af7148866', 'Two golden wedding rings resting on silk'),
      theme: { bg: '#0f1a2e', accent: '#e2c27a', text: '#f4ead2', muted: '#b9c2d6' },
      motif: 'star',
    },
  ] satisfies WeddingEvent[],

  gallery: {
    title: 'Moments in Gold',
    subtitle: 'A few frames from our journey so far',
    /** `ratio` = width / height. Keeps the layout stable while photos load. */
    photos: [
      { ...u('1621621667797-e06afc217fb0', 'The couple sharing a tender moment'), ratio: 0.8 },
      { ...u('1610030469983-98e550d6193c', 'Bride in a purple and gold silk saree'), ratio: 0.75 },
      { ...u('1604017011826-d3b4c23f8914', 'An embrace above rolling hills'), ratio: 1.3 },
      { ...u('1597157639073-69284dc0fdaf', 'Mehendi-adorned hands'), ratio: 1 },
      { ...u('1617627143750-d86bc21e42bb', 'Bride in traditional jewellery'), ratio: 0.72 },
      { ...u('1532712938310-34cb3982ef74', 'Walking together towards the horizon'), ratio: 1.4 },
      { ...u('1606800052052-a08af7148866', 'Golden rings on silk'), ratio: 1 },
      { ...u('1520854221256-17451cc331bf', 'Fingers intertwined'), ratio: 0.8 },
      { ...u('1606293926075-69a00dbfde81', 'A sacred kalash draped in red silk'), ratio: 0.85 },
      { ...u('1465495976277-4387d4b0b4c6', 'Hands resting together with flowers'), ratio: 1.25 },
    ] as (Photo & { ratio: number })[],
  },

  family: {
    title: 'With Love & Blessings',
    blessingsFrom: 'With the blessings of our elders',
    elders: 'Grandparents of the Bride · Grandparents of the Groom',
    invitationText:
      'cordially invite you, along with your family, to grace the auspicious wedding of',
    closingLine: 'Your presence is the greatest gift we could ask for.',
    brideFamily: {
      label: 'The Bride’s Family',
      members: ['Smt. Bride’s Mother & Sri Bride’s Father', 'Brothers & Sisters'],
    },
    groomFamily: {
      label: 'The Groom’s Family',
      members: ['Smt. Groom’s Mother & Sri Groom’s Father', 'Brothers & Sisters'],
    },
    compliments: 'With best compliments from relatives, friends and well-wishers',
  },

  venue: {
    title: 'The Venue',
    name: 'Sai Manikanta Gardens',
    address: 'Sai Manikanta Gardens, Sircilla, Telangana 505301, India',
    mapQuery: 'Sai Manikanta Gardens, Sircilla, Telangana 505301',
    description:
      'Open lawns dressed in marigold and jasmine, a mandap glowing under the night sky — the home of our celebrations in Sircilla, the weaving town of Telangana.',
    photos: [
      u('1587271407850-8d438ca9fdf2', 'A wedding mandap glowing with flowers and lights'),
      u('1519225421980-715cb0215aed', 'Tables decorated with flowers for the celebration'),
    ],
    travel: [
      { label: 'Nearest Airport', value: 'Rajiv Gandhi International (HYD) · approx. 3 hrs' },
      { label: 'Nearest City', value: 'Karimnagar · approx. 45 min' },
      { label: 'From Hyderabad', value: 'Via Siddipet · approx. 140 km by road' },
    ],
  },

  rsvp: {
    title: 'Will You Join Us?',
    subtitle: 'Kindly respond by 15 January 2027',
    deadline: '2027-01-15',
    maxGuests: 6,
    /**
     * Optional: a URL that accepts a JSON POST (e.g. Formspree, Google Apps Script,
     * your own API). Leave empty to store responses in the guest's browser only.
     */
    endpoint: '',
    /** Optional WhatsApp number (international format, digits only) for a one-tap reply. Empty hides the button. */
    whatsapp: '',
    photo: u('1587271407850-8d438ca9fdf2', 'A glowing wedding mandap'),
  },

  closing: {
    title: 'Thank You',
    message:
      'For your love, your prayers and your presence — thank you for being a part of our story. We cannot wait to celebrate with you.',
    blessing: 'శతమానం భవతి',
    blessingTranslation: 'May you be blessed with a hundred years together',
    signOff: 'With love,',
  },

  /**
   * Background music. Put an mp3 in /public/music and set e.g. '/music/nadaswaram.mp3'.
   * Leave empty to use the built-in mangala vaadyam: a nadaswaram-style melody in
   * Raga Mohanam over a shruti drone and a gentle thavil beat.
   */
  music: { src: '', title: 'Mangala Vaadyam — Raga Mohanam' },
};

export type Wedding = typeof wedding;
