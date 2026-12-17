export type CharacterPoseId =
  | 'wave'
  | 'wink'
  | 'coffee'
  | 'think'
  | 'laptop'
  | 'reading'
  | 'notes'
  | 'celebrate'
  | 'present'
  | 'focus'
  | 'coding'
  | 'idea'
  | 'casual'
  | 'tablet'
  | 'heart'
  | 'aboutGreen';

export interface CharacterAsset {
  id: CharacterPoseId;
  src: string;
  label: string;
  mood: string;
  alt: string;
  accentColor: string;
  recommendedSection: string;
  isPrimaryReference?: boolean;
}

/**
 * Reserved Character Asset System for Bhavya Sai Sri's 15-pose transparent PNG library
 * extracted into /public/assets/characters/ with consistent character identity.
 */
export const CHARACTER_ASSETS: Record<CharacterPoseId, CharacterAsset> = {
  wave: {
    id: 'wave',
    src: '/assets/characters/01-wave-smile.png',
    label: 'Wave & Smile',
    mood: 'Welcoming',
    alt: 'Illustrated character of Bhavya Sai Sri waving and smiling warmly in a coral-pink blazer',
    accentColor: '#F472B6',
    recommendedSection: 'Hero',
    isPrimaryReference: true,
  },
  wink: {
    id: 'wink',
    src: '/assets/characters/02-wink.png',
    label: 'Playful Wink',
    mood: 'Confident',
    alt: 'Illustrated character of Bhavya Sai Sri winking with sparkles in a golden-yellow blazer',
    accentColor: '#FBBF24',
    recommendedSection: 'Interactive Switcher',
  },
  coffee: {
    id: 'coffee',
    src: '/assets/characters/03-coffee-break.png',
    label: 'Coffee Break',
    mood: 'Refreshed',
    alt: 'Illustrated character of Bhavya Sai Sri enjoying a warm mug of coffee',
    accentColor: '#C4B5FD',
    recommendedSection: 'About',
  },
  think: {
    id: 'think',
    src: '/assets/characters/04-think-plan.png',
    label: 'Think & Plan',
    mood: 'Analytical',
    alt: 'Illustrated character of Bhavya Sai Sri thinking with a glowing idea bubble',
    accentColor: '#F472B6',
    recommendedSection: 'Projects',
  },
  laptop: {
    id: 'laptop',
    src: '/assets/characters/05-work-laptop.png',
    label: 'Building on Laptop',
    mood: 'Productive',
    alt: 'Illustrated character of Bhavya Sai Sri working on a sleek laptop',
    accentColor: '#A78BFA',
    recommendedSection: 'Experience',
  },
  reading: {
    id: 'reading',
    src: '/assets/characters/06-reading.png',
    label: 'Deep Research',
    mood: 'Curious',
    alt: 'Illustrated character of Bhavya Sai Sri reading a purple hardcover book',
    accentColor: '#A78BFA',
    recommendedSection: 'About',
  },
  notes: {
    id: 'notes',
    src: '/assets/characters/07-take-notes.png',
    label: 'Taking Notes',
    mood: 'Focused',
    alt: 'Illustrated character of Bhavya Sai Sri writing architecture notes in a notebook',
    accentColor: '#C4B5FD',
    recommendedSection: 'Education',
  },
  celebrate: {
    id: 'celebrate',
    src: '/assets/characters/08-celebrate-success.png',
    label: 'Celebrate Launch',
    mood: 'Milestones',
    alt: 'Illustrated character of Bhavya Sai Sri celebrating a successful deployment',
    accentColor: '#EC4899',
    recommendedSection: 'Experience',
  },
  present: {
    id: 'present',
    src: '/assets/characters/09-present-explain.png',
    label: 'Present & Explain',
    mood: 'Communicative',
    alt: 'Illustrated character of Bhavya Sai Sri presenting analytics and system insights',
    accentColor: '#C4B5FD',
    recommendedSection: 'Projects',
    isPrimaryReference: true,
  },
  focus: {
    id: 'focus',
    src: '/assets/characters/10-headphones-focus.png',
    label: 'Flow State',
    mood: 'Deep Focus',
    alt: 'Illustrated character of Bhavya Sai Sri wearing white headphones in deep coding focus',
    accentColor: '#F472B6',
    recommendedSection: 'Education',
  },
  coding: {
    id: 'coding',
    src: '/assets/characters/11-coding-screen.png',
    label: 'With Coding Screen',
    mood: 'Engineering',
    alt: 'Illustrated character of Bhavya Sai Sri coding with a glowing holographic code panel',
    accentColor: '#A78BFA',
    recommendedSection: 'Skills',
    isPrimaryReference: true,
  },
  idea: {
    id: 'idea',
    src: '/assets/characters/12-idea-aha.png',
    label: 'Aha! Moment',
    mood: 'Innovative',
    alt: 'Illustrated character of Bhavya Sai Sri pointing upward with a bright lightbulb insight',
    accentColor: '#FBBF24',
    recommendedSection: 'Skills',
  },
  casual: {
    id: 'casual',
    src: '/assets/characters/13-casual-smile.png',
    label: 'Study Stack',
    mood: 'Approachable',
    alt: 'Illustrated character of Bhavya Sai Sri smiling warmly resting on stacked books in a lavender hoodie',
    accentColor: '#C4B5FD',
    recommendedSection: 'About',
  },
  tablet: {
    id: 'tablet',
    src: '/assets/characters/14-holding-tablet.png',
    label: 'System Design',
    mood: 'Architecting',
    alt: 'Illustrated character of Bhavya Sai Sri sketching system diagrams on a tablet with a stylus',
    accentColor: '#A78BFA',
    recommendedSection: 'Projects',
  },
  heart: {
    id: 'heart',
    src: '/assets/characters/15-heart-thank-you.png',
    label: 'Thank You',
    mood: 'Appreciative',
    alt: 'Illustrated character of Bhavya Sai Sri making a heart gesture with a warm wink',
    accentColor: '#EC4899',
    recommendedSection: 'Contact',
    isPrimaryReference: true,
  },
  aboutGreen: {
    id: 'aboutGreen',
    src: '/assets/characters/16-wave-green-suit.png',
    label: 'Warm Greeting (Green Suit)',
    mood: 'Approachable',
    alt: 'Illustrated character of Bhavya Sai Sri smiling and waving warmly in an emerald green blazer',
    accentColor: '#34D399',
    recommendedSection: 'About',
  },
};

export const CHARACTER_POSE_LIST: CharacterAsset[] = Object.values(CHARACTER_ASSETS);

export const HERO_FEATURED_POSES: CharacterPoseId[] = [
  'wave',
  'coding',
  'idea',
  'present',
  'focus',
  'heart',
];

export function getCharacterAsset(id: CharacterPoseId): CharacterAsset {
  return CHARACTER_ASSETS[id] ?? CHARACTER_ASSETS.wave;
}
