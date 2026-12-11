/** Site-wide facts. Content mirrors the STOICUM app (src/data in the app repo) — do not invent new names here. */
export const SITE = {
  name: 'STOICUM',
  url: 'https://stoicum.net',
  title: 'STOICUM — Master Yourself',
  description:
    'A guided journey through Stoic philosophy, daily reflection, and timeless wisdom to help you live with clarity, discipline, and purpose.',
  slogan: 'The greatest empire you will ever rule is yourself.',
  brandLine: '90 days to build the foundation. A lifetime to master yourself.',
  emails: { support: 'support@stoicum.net', privacy: 'privacy@stoicum.net' },
  social: {
    instagram: 'https://www.instagram.com/stoicum.ai/',
    tiktok: 'https://www.tiktok.com/@stoicum.ai',
    handle: '@stoicum.ai',
  },
  /** Live on the App Store since 11 December 2026. */
  appStoreUrl: 'https://apps.apple.com/app/id6844432538',
  webAppUrl: null as string | null, // app.stoicum.net (phase 2)
};

/** The nine chapters of the 90-day Journey — exactly as in the app (src/data/chapters.ts). */
export const CHAPTERS = [
  { n: 'I', title: 'Self-Awareness', theme: 'Observe your thoughts. Separate what is yours from what is not.', days: '1–10', img: 'ch1' },
  { n: 'II', title: 'Discipline', theme: 'Habits, consistency, will — and the power of small steps.', days: '11–20', img: 'ch2' },
  { n: 'III', title: 'Emotional Mastery', theme: 'Understand anger, fear and anxiety before they steer you.', days: '21–30', img: 'ch3' },
  { n: 'IV', title: 'Solitude', theme: 'Build a steady, healthy relationship with yourself.', days: '31–40', img: 'ch4' },
  { n: 'V', title: 'Courage', theme: 'Act well in uncertainty. Meet the fear of failure.', days: '41–50', img: 'ch5' },
  { n: 'VI', title: 'Letting Go', theme: 'The past, regret, change and acceptance.', days: '51–60', img: 'ch6' },
  { n: 'VII', title: 'Resilience', theme: 'Turn difficulty into training.', days: '61–70', img: 'ch7' },
  { n: 'VIII', title: 'Purpose', theme: 'Values, responsibility and a life that means something.', days: '71–80', img: 'ch8' },
  { n: 'IX', title: 'Self-Mastery', theme: 'Make what you learned a way of living.', days: '81–90', img: 'ch9' },
] as const;

/** The four AI mentors — names, titles, taglines and focus areas from the app (src/data/mentors.ts). */
export const MENTORS = [
  {
    id: 'stoic-mentor',
    name: 'Stoic Mentor',
    title: 'The Guide',
    tagline: 'Timeless wisdom for everyday life.',
    focus: ['Clarity', 'Calm', 'Character'],
    approach: 'A space for honest reflection, guided by ancient wisdom.',
    free: true,
  },
  {
    id: 'marcus-aurelius',
    name: 'Marcus Aurelius',
    title: 'The Emperor',
    tagline: 'Discipline. Duty. Inner peace.',
    focus: ['Discipline', 'Duty', 'Inner peace'],
    approach: 'Sober counsel on duty, discipline and calm under pressure, in the spirit of the Meditations.',
    free: false,
  },
  {
    id: 'seneca',
    name: 'Seneca',
    title: 'The Philosopher',
    tagline: 'Time. Emotion. Meaning.',
    focus: ['Time', 'Emotion', 'Meaning'],
    approach: 'Warm, honest reflection on time, fear, anger and what makes a life full.',
    free: false,
  },
  {
    id: 'epictetus',
    name: 'Epictetus',
    title: 'The Teacher',
    tagline: 'Freedom. Acceptance. Resilience.',
    focus: ['Freedom', 'Acceptance', 'Resilience'],
    approach: 'Direct training in what is up to you — and the freedom of letting the rest go.',
    free: false,
  },
] as const;

/** A few narrated lessons (titles and durations from the app's content and audio manifest). */
export const AUDIO_SAMPLES = [
  { day: 8, title: 'The View From Above', sec: 180, img: 'lesson-08' },
  { day: 22, title: 'The Anatomy of Anger', sec: 210, img: 'lesson-22' },
  { day: 43, title: 'Rehearse the Worst', sec: 204, img: 'lesson-43' },
  { day: 64, title: 'Rest Is Not Retreat', sec: 201, img: 'lesson-64' },
  { day: 90, title: 'Not Yet Socrates', sec: 278, img: 'lesson-90' },
] as const;

export const fmtDuration = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
