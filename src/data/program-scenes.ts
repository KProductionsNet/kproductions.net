export const programScenes = {
  banquet: {
    image: '/media/college-banquet-room.webp',
    smallImage: '/media/college-banquet-room-small.webp',
    subject: 'your',
    label: 'For your athletes',
    title: 'Give the season a moment together.',
    description: 'Premiere the film at your banquet or awards night. Put the poster where your athletes see the people and moments that make the program theirs.',
    alt: 'An illustrative college team banquet with athletes and a coach watching a season film beside a team poster.',
    film: { left: 16.15, top: 11.69, width: 47.07, height: 42.19 },
    poster: { left: 68.24, top: 9.25, width: 17.16, height: 44.95 },
  },
  facility: {
    image: '/media/college-facility-visit.webp',
    smallImage: '/media/college-facility-visit-small.webp',
    subject: 'future',
    label: 'For future athletes',
    title: 'Help them picture being part of it.',
    description: 'Let prospects and families encounter your program’s stories on a facility tour, on your website, and through the work your staff shares. Show the culture they could join.',
    alt: 'An illustrative athletics hallway tour: a guide, prospective athletes, and a parent walk past trophies, plaques, team photos, a season film, and a poster.',
    film: { left: 32.48, top: 24.55, width: 23.21, height: 27.52 },
    poster: { left: 16.33, top: 22.10, width: 10.95, height: 30.61 },
    filmQuad: [[544,231],[930,262],[929,486],[543,490]],
    posterQuad: [[274,208],[456,221],[456,493],[273,496]],
  },
} as const;

export type ProgramSceneKey = keyof typeof programScenes;
