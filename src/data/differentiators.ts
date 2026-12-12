import { products, type FilmExample } from './films';
import { originalMusic, type OfferId } from './offers';

type Artwork = NonNullable<FilmExample['artwork']>;

type Proof =
  | { kind: 'film'; example: FilmExample; label: string }
  | { kind: 'poster' }
  | { kind: 'link'; href: string; label: string };

interface Differentiator {
  name: string;
  setup: string;
  payoff: string;
  description: string;
  offer?: OfferId;
  artwork?: Artwork;
  proof: Proof;
  credit?: string;
}

const season = products['season-story'].examples[0];
const banquetIntro = products['heroes-opening'].examples[0];
const coach = products['spotlight-story'].examples.find(({ role }) => role === 'Coach')!;
const seasonEnd = products['season-end'].examples[0];

export const differentiators: Differentiator[] = [
  {
    name: 'Season Films',
    setup: 'Not a slideshow.',
    payoff: 'A movie.',
    description: 'We film from your sideline and shape your season’s turning points into a movie with original music.',
    offer: 'season-story',
    artwork: season.artwork,
    proof: { kind: 'film', example: season, label: 'Watch Tonight We Fight' },
  },
  {
    name: 'Program Stinger',
    setup: 'Make a statement',
    payoff: 'on the first play.',
    description: 'Fill your team or program logo with your athletes to open films, screenings, and facility displays.',
    offer: 'program-stinger',
    artwork: banquetIntro.artwork,
    proof: { kind: 'film', example: banquetIntro, label: 'Watch the Mansfield logo opening' },
    credit: '2026 banquet intro · Third-party music.',
  },
  {
    name: 'Season Poster',
    setup: 'Not a collage.',
    payoff: 'The movie poster.',
    description: 'We use the professional photography you supply to create movie poster artwork starring your players and coaches.',
    offer: 'poster',
    proof: { kind: 'poster' },
  },
  {
    name: 'Spotlight Stories',
    setup: 'Not a reel.',
    payoff: 'Just the real.',
    description: 'A new interview lets a player or coach tell the story in their own words, with highlights in a supporting role.',
    offer: 'spotlight-story',
    artwork: coach.artwork,
    proof: { kind: 'film', example: coach, label: 'Watch Aaron’s Spotlight Story' },
  },
  {
    name: 'Personally There',
    setup: 'Anyone can cut clips.',
    payoff: 'We were there.',
    description: 'When you book coverage, we learn your roster, interview the people behind the season, and run the premiere if it’s part of the project.',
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
    setup: 'We ran out of songs.',
    payoff: 'So we made our own.',
    description: `${originalMusic} We can also compose a new piece for your season as part of the project scope.`,
    artwork: seasonEnd.artwork,
    proof: { kind: 'film', example: seasonEnd, label: 'Hear the original score in Season End' },
  },
];
