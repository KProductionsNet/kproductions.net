export interface FilmExample {
  id: string;
  title: string;
  videoId: string;
  year?: number;
  start?: number;
  playback?: 'embed' | 'youtube';
  orientation?: 'landscape' | 'portrait';
  role?: 'Athlete' | 'Coach';
  artwork?: { src: string; alt: string; width: number; height: number };
  credits?: { production?: string; music?: string };
}

export interface FilmProduct {
  name: string;
  description: string;
  examples: FilmExample[];
  showAdditionalExamples?: boolean;
}

export const products: Record<string, FilmProduct> = {
  'season-story': {
    name: 'Season Story',
    description: 'The dramatic centerpiece of the season, following the people and turning points that shaped it.',
    examples: [
      {
        id: 'tonight-we-fight',
        title: 'Tonight We Fight',
        videoId: 'c1LJZbMLc2o',
        year: 2025,
        artwork: { src: '/media/tonight-we-fight.webp', alt: 'Mansfield teammates celebrate with high fives on the soccer field.', width: 1200, height: 675 },
        credits: { production: 'Produced & Edited by Keith Fredericks', music: '“Tonight We Fight” — Original Composition by Keith Fredericks' },
      },
    ],
  },
  'program-stinger': {
    name: 'Program Stinger',
    description: 'Your athletes fill your logo in a short opener for films, screenings, facility displays, and social posts. Commission one for a team or sport, or create a shared opener for your whole program.',
    examples: [
      {
        id: 'mansfield-logo-opening',
        title: 'Mansfield Program Stinger',
        videoId: 'u_dLzxP_3EI',
        year: 2026,
        artwork: { src: '/media/program-stinger.webp', alt: 'A cinematic MHS logo filled with scenes from the team’s season.', width: 1200, height: 675 },
      },
    ],
  },
  'season-end': {
    name: 'Season End',
    description: 'An upbeat closing-credits celebration of the big plays, sideline moments, and people who made the season.',
    examples: [
      {
        id: 'spotlight-season-end',
        title: 'Dancing Through the Spotlight',
        videoId: 'OVKTOO2fTSQ',
        year: 2026,
        artwork: { src: '/media/season-end.webp', alt: 'Mansfield teammates watch together, smiling on the sideline.', width: 1200, height: 675 },
        credits: { production: 'Produced & Edited by Keith Fredericks', music: '“Spotlight” — Original Composition by Keith Fredericks' },
      },
      {
        id: 'centuries',
        title: 'Centuries',
        videoId: '-0JLaNhZ9Jg',
        playback: 'youtube',
        year: 2025,
        credits: { production: 'Produced & Edited by Keith Fredericks', music: '“Centuries” by Fall Out Boy' },
      },
      {
        id: 'legend',
        title: 'Legend',
        videoId: '8lSdy9shgLs',
        playback: 'youtube',
        year: 2024,        
        start: 1011,
        credits: { production: 'Produced & Edited by Keith Fredericks', music: '“Legend” by The Score' },
      },
    ],
  },
  'senior-tribute': {
    name: 'Senior Tribute',
    description: 'Childhood photos, family memories, and the final moments of a high school career. Honor the graduating seniors and the people who have been there since the beginning.',
    examples: [
      {
        id: 'where-we-begin',
        title: 'Where We Begin',
        videoId: 'mvT5fLxQdz0',
        year: 2026,
        artwork: { src: '/media/senior-tribute.webp', alt: 'Childhood soccer photos appear in the senior tribute film.', width: 1200, height: 675 },
        credits: { production: 'Produced & Edited by Keith Fredericks', music: '“Where We Begin” — Original Composition by Keith Fredericks' },
      },
      {
        id: 'best-day',
        title: 'Best Day',
        videoId: 'BhKXtKYNg1Q',
        playback: 'youtube',
        year: 2025,
        credits: { production: 'Produced & Edited by Keith Fredericks', music: '“Best Day” by Taylor Swift' },
      },
      {
        id: 'never-grow-up',
        title: 'Never Grow Up',
        videoId: '8lSdy9shgLs',
        playback: 'youtube',
        year: 2024,           
        start: 721,
        credits: { production: 'Produced & Edited by Keith Fredericks', music: '“Never Grow Up” by Taylor Swift' },
      },
    ],
  },
  'scoreboard-intimidation': {
    name: 'Scoreboard Intimidation',
    description: 'Set the tone before the rosters are read. A cinematic game-day opener that brings your athletes, team identity, and home-field energy to the scoreboard.',
    examples: [
      {
        id: 'mansfield-game-day-opener',
        title: 'Scoreboard Intimidation — the game-day opener',
        videoId: 'dBtkULflfVo',
        year: 2026,
        artwork: { src: '/media/scoreboard-intimidation.webp', alt: 'Mansfield teammates celebrate on a stadium screen beneath Pregame Hype lettering, with cinematic flame effects.', width: 1200, height: 675 },
        credits: { production: 'Produced & Edited by Keith Fredericks', music: 'Original K Productions music' },
      },
    ],
  },
  'pregame-hype': {
    name: 'Pregame Hype',
    description: 'Rally players, families, and fans around the next big game. A short, shareable reminder that the season is still being written.',
    examples: [
      {
        id: 'were-not-done',
        title: 'We’re Not Done',
        videoId: 'ZH15J1YO1u4',
        year: 2025,
        orientation: 'portrait',
        artwork: { src: '/media/pregame-hype.webp', alt: 'Hornets versus Hawks pregame film artwork.', width: 600, height: 1067 },
        credits: { production: 'Produced & Edited by Keith Fredericks', music: '“Tonight We Fight” — Original Composition by Keith Fredericks' },
      },
    ],
  },
  spotlight: {
    name: 'Spotlight',
    showAdditionalExamples: true,
    description: 'A highlight reel that puts one player’s best moments from Season Film coverage in the spotlight.',
    examples: [
      {
        id: 'sarah-jones',
        role: 'Athlete',
        title: 'Sarah Jones',
        videoId: '4jKW63dn3Wc',
        orientation: 'portrait',
        artwork: { src: '/media/sarah-jones.webp', alt: 'Sarah Jones Spotlight film preview.', width: 405, height: 720 },
      },
      {
        id: 'hailey',
        role: 'Athlete',
        title: 'Hailey Nieratko',
        videoId: 'zZsoXJaSsgA',
        artwork: { src: '/media/hailey-nieratko.webp', alt: 'Hailey Nieratko Spotlight artwork featuring her Mansfield soccer player card.', width: 1280, height: 720 },
      },
    ],
  },
  'spotlight-story': {
    name: 'Spotlight Story',
    showAdditionalExamples: true,
    description: 'An athlete or coach tells their own story in a newly recorded interview. Season footage and available archive footage support the story.',
    examples: [
      {
        id: 'kalissa-spotlight-story',
        role: 'Athlete',
        title: 'Kalissa',
        videoId: 'cfuOZRXh_Ms',
        artwork: { src: '/media/kalissa-spotlight-story.webp', alt: 'Kalissa in her Spotlight Story thumbnail, with soccer scenes and Spotlight Story lettering.', width: 1200, height: 675 },
      },
      {
        id: 'haley-spotlight-story',
        role: 'Athlete',
        title: 'Haley',
        videoId: 'cWEqDhZoh8s',
        artwork: { src: '/media/haley-spotlight-story.webp', alt: 'Haley holding a soccer ball in her goalkeeper kit, with Spotlight Story lettering.', width: 1200, height: 675 },
      },
      {
        id: 'emma-spotlight-story',
        role: 'Athlete',
        title: 'Emma',
        videoId: '4cb6c98CFqo',
        artwork: { src: '/media/emma-spotlight-story.webp', alt: 'Emma smiling in her Spotlight Story thumbnail, with soccer scenes and Spotlight Story lettering.', width: 1200, height: 675 },
      },
      {
        id: 'aaron-spotlight-story',
        role: 'Coach',
        title: 'Aaron',
        videoId: '8gHvH0LHzjo',
        artwork: { src: '/media/aaron-spotlight-story.webp', alt: 'Aaron in his Mansfield Hornets top, with Spotlight Story lettering and soccer scenes.', width: 1200, height: 675 },
      },
    ],
  },
};

export const productGroups = [
  {
    id: 'celebrating-the-season',
    name: 'Celebrating the season',
    description: 'The opening, the journey, the goodbye. Films that bring the team and their families together.',
    productIds: ['season-story', 'program-stinger', 'season-end', 'senior-tribute'],
  },
  {
    id: 'game-day',
    name: 'Building game-day energy',
    description: 'Make the next game feel like the occasion it is, from the first social post to the home-field screen.',
    productIds: ['scoreboard-intimidation', 'pregame-hype'],
  },
  {
    id: 'spotlights',
    name: 'Individual Spotlights',
    description: 'For the athletes who put in the work and the coaches who help them find their way.',
    productIds: ['spotlight', 'spotlight-story'],
  },
] as const;

export const homepageProductIds = ['season-story', 'season-end'];
export const spotlightProductIds = ['spotlight', 'spotlight-story'] as const;
export const featuredFilm = products['season-story'].examples[0];

// Keep older examples and the catalog UI available without emitting their links.
export const showAdditionalExamples = false;

// Retired Season Story entries: retained for reference, never rendered by the site.
export const archivedSeasonStories: FilmExample[] = [
      {
        id: 'born-for-this',
        title: 'Born for This',
        videoId: 'SalfAixZg50',
        playback: 'youtube',
        year: 2026,
        artwork: { src: '/media/season-story.webp', alt: 'A Mansfield player races toward the ball on the soccer field.', width: 1200, height: 675 },
        credits: { production: 'Produced & Edited by Keith Fredericks', music: '“Born for This” by The Score' },
      },
      {
        id: 'unstoppable',
        title: 'Unstoppable',
        videoId: '8lSdy9shgLs',
        playback: 'youtube',
        year: 2024,
        start: 526,
        credits: { production: 'Produced & Edited by Keith Fredericks', music: '“Unstoppable” by The Score' },
      },
];
