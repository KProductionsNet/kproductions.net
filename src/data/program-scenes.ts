import { offers } from './offers';

export const programScenes = {
  'family-viewing': {
    image: '/media/club-families-at-home.webp',
    smallImage: '/media/club-families-at-home-small.webp',
    subject: 'your',
    label: 'For your families',
    title: 'Give families a season to hold on to.',
    description: [
      'A ',
      { text: 'season film', href: offers['season-story'].proofHref },
      ' to rewatch at home, a ',
      { text: 'Spotlight Story', href: offers['spotlight-story'].proofHref },
      ' to share, and a ',
      { text: 'poster', href: offers.poster.proofHref },
      ' to keep. Give families a way to remember what made the season theirs when registration opens again.',
    ],
    alt: 'An illustrative scene of a parent and player watching a soccer season film at home.',
    display: {
      artwork: {
        src: '/media/mansfield-family-hug.webp',
        alt: 'A parent hugs a soccer player on the field.',
        width: 960,
        height: 540,
      },
      left: 40.25,
      top: 8.5,
      width: 49.1,
      height: 45.7,
    },
  },
  'family-discovery': {
    image: '/media/club-families-discovery.webp',
    smallImage: '/media/club-families-discovery-small.webp',
    subject: 'future',
    label: 'For future families',
    title: 'Show families what it feels like to join.',
    description: [
      'Give families a first look at your club before tryouts. Open your website or socials with a ',
      { text: 'Program Stinger', href: offers['program-stinger'].proofHref },
      ', then let a ',
      { text: 'Spotlight Story', href: offers['spotlight-story'].proofHref },
      ' or short season cut introduce your coaches and players.',
    ],
    alt: 'An illustrative scene of a parent browsing a youth soccer club’s website on a phone beside a field.',
    display: {
      artwork: {
        src: '/media/mansfield-emma-interview.webp',
        alt: 'Emma laughs in front of a soccer net during her Spotlight Story interview.',
        width: 640,
        height: 360,
      },
      left: 52.4,
      top: 20.4,
      width: 19.9,
      height: 26.95,
    },
  },
  banquet: {
    image: '/media/college-banquet-room.webp',
    smallImage: '/media/college-banquet-room-small.webp',
    subject: 'your',
    label: 'For your athletes',
    title: 'Give the season a moment together.',
    description: [
      'If you are holding a banquet or awards night, premiere the ',
      { text: 'film', href: offers['season-story'].proofHref },
      ' there. Put the ',
      { text: 'poster', href: offers.poster.proofHref },
      ' where your athletes see the people and moments that make the program theirs.',
    ],
    alt: 'An illustrative college team banquet with athletes and a coach watching a season film beside a team poster.',
    film: {
      artwork: {
        src: '/media/mansfield-team-break.webp',
        alt: 'Mansfield soccer players cheer together in a team huddle.',
        width: 960,
        height: 540,
      },
      left: 16.15,
      top: 11.69,
      width: 47.07,
      height: 42.19,
    },
    poster: { left: 68.24, top: 9.25, width: 17.16, height: 44.95 },
  },
  facility: {
    image: '/media/college-facility-visit.webp?v=starters-break',
    smallImage: '/media/college-facility-visit-small.webp?v=starters-break',
    subject: 'future',
    label: 'For future athletes',
    title: 'Help them picture being part of it.',
    description: 'Let prospects and families encounter your program’s stories on a facility tour, on your website, and through the work your staff shares. Show the culture they could join.',
    alt: 'An illustrative athletics hallway tour: a guide, prospective athletes, and a parent walk past trophies, plaques, team photos, a season film, and a poster.',
  },
} as const;

export type ProgramSceneKey = keyof typeof programScenes;
