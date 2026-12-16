import type { CarouselCopy } from './carousel-copy';
import { products, type FilmExample } from './films';
import { offers, originalMusicBenefit, type OfferId } from './offers';

type Artwork = NonNullable<FilmExample['artwork']>;

type Proof =
  | { kind: 'film'; example: FilmExample; label: string }
  | { kind: 'poster' }
  | { kind: 'link'; href: string; label: string };

interface Differentiator {
  name: string;
  setup: string;
  payoff: string;
  description: CarouselCopy;
  offer?: OfferId;
  artwork?: Artwork;
  proof: Proof;
}

const season = products['season-story'].examples[0];
const stingerExample = products['program-stinger'].examples[0];
const coach = products['spotlight-story'].examples.find(({ role }) => role === 'Coach')!;
const seasonEnd = products['season-end'].examples[0];

export const differentiatorLines = {
  'season-story': { setup: 'Not a slideshow.', payoff: 'A movie.' },
  'program-stinger': { setup: 'Make a statement', payoff: 'on the first play.' },
  poster: { setup: 'Not a collage.', payoff: 'The movie poster.' },
  'spotlight-story': { setup: 'Not a reel.', payoff: 'Just the real.' },
  presence: { setup: 'Anyone can cut clips.', payoff: 'We were there.' },
  music: { setup: 'We ran out of songs.', payoff: 'So we made our own.' },
} as const;

export const differentiators: Differentiator[] = [
  {
    name: 'Season Films',
    ...differentiatorLines['season-story'],
    description: [
      'We film from your sideline and shape your season’s turning points into a ',
      { text: 'movie', href: offers['season-story'].proofHref },
      ' with original music.',
    ],
    offer: 'season-story',
    artwork: {
      src: '/media/mansfield-goalie-breathing.webp',
      alt: 'A Mansfield goalkeeper leans forward behind the net to catch her breath.',
      width: 1200,
      height: 675,
    },
    proof: { kind: 'film', example: season, label: 'Watch Tonight We Fight' },
  },
  {
    name: 'Program Stinger',
    ...differentiatorLines['program-stinger'],
    description: 'A short logo opener for films and screens. Feature one team or sport, or represent every sport with a balanced selection of photos and footage.',
    offer: 'program-stinger',
    artwork: stingerExample.artwork,
    proof: { kind: 'film', example: stingerExample, label: 'Watch the Mansfield Program Stinger' },
  },
  {
    name: 'Season Poster',
    ...differentiatorLines.poster,
    description: [
      'We use the professional photography you supply to create ',
      { text: 'movie poster artwork', href: offers.poster.proofHref },
      ' starring your players and coaches. You supply professional photography from the season and confirm you hold the rights to use it in poster artwork.',
    ],
    offer: 'poster',
    proof: { kind: 'poster' },
  },
  {
    name: 'Spotlight Stories',
    ...differentiatorLines['spotlight-story'],
    description: 'A new interview lets a player or coach tell the story in their own words, with highlights in a supporting role.',
    offer: 'spotlight-story',
    artwork: {
      src: '/media/mansfield-aaron-interview.webp',
      alt: 'Coach Aaron wipes his eyes with his sleeve during his Spotlight Story interview.',
      width: 1200,
      height: 675,
    },
    proof: { kind: 'film', example: coach, label: 'Watch Aaron’s Spotlight Story' },
  },
  {
    name: 'Personally There',
    ...differentiatorLines.presence,
    description: [
      'When you book coverage, we learn your roster, interview the people behind the season, and run the ',
      { text: 'premiere', href: offers['premiere-night'].proofHref },
      ' if it’s part of the project.',
    ],
    artwork: {
      src: '/media/senior-tribute-reactions.webp',
      alt: 'Mansfield athletes and families watch the Senior Tribute at their banquet.',
      width: 1280,
      height: 720,
    },
    proof: { kind: 'link', href: '/premieres/mansfield-2026/', label: 'Go inside the Mansfield premiere' },
  },
  {
    name: 'Original Music',
    ...differentiatorLines.music,
    description: originalMusicBenefit,
    artwork: seasonEnd.artwork,
    proof: { kind: 'film', example: seasonEnd, label: 'Hear the original score in Season End' },
  },
];
