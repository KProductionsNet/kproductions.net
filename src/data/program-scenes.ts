export const programScenes = {
  banquet: {
    image: '/media/college-banquet-room.webp',
    smallImage: '/media/college-banquet-room-small.webp',
    subject: 'your',
    label: 'For your athletes',
    title: 'Give the season a moment together.',
    description: 'If you are holding a banquet or awards night, premiere the film there. Put the poster where your athletes see the people and moments that make the program theirs.',
    alt: 'An illustrative college team banquet with athletes and a coach watching a season film beside a team poster.',
    film: { left: 16.15, top: 11.69, width: 47.07, height: 42.19 },
    poster: { left: 68.24, top: 9.25, width: 17.16, height: 44.95 },
  },
  facility: {
    image: '/media/college-facility-visit.webp?v=artwork',
    smallImage: '/media/college-facility-visit-small.webp?v=artwork',
    subject: 'future',
    label: 'For future athletes',
    title: 'Help them picture being part of it.',
    description: 'Let prospects and families encounter your program’s stories on a facility tour, on your website, and through the work your staff shares. Show the culture they could join.',
    alt: 'An illustrative athletics hallway tour: a guide, prospective athletes, and a parent walk past trophies, plaques, team photos, a season film, and a poster.',
  },
} as const;

export type ProgramSceneKey = keyof typeof programScenes;
