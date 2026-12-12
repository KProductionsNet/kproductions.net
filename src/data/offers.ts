import type { ProgramAudience } from './programs';

interface Rate {
  amount: number;
  starting?: boolean;
  label?: string;
}

interface Offer {
  name: string;
  rates: readonly Rate[];
  requirements: string;
  film?: boolean;
  proofHref?: string;
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', maximumFractionDigits: 0,
});

export const dollars = (amount: number) => currency.format(amount);
export const formatRate = ({ amount, starting }: Rate) =>
  starting ? `From ${dollars(amount)}` : dollars(amount);

export const originalMusic = 'Original K Productions music included.';
export const posterSource = 'Your program supplies professional season photography.';
export const venueSource = 'The venue provides the screen and seating.';
const stingerSource = 'Supply photos and video for standalone work. Season Film coverage can provide video for a bundled Stinger. Your program supplies professional photography in either case.';
const seasonScreening = 'Premiere Night production if your program plans a banquet or screening';
const packageScreeningRequirements = 'For a screening, the venue provides the screen and seating.';

export const offers = {
  'season-story': {
    name: 'Season Story Film',
    film: true,
    rates: [
      { amount: 2950, starting: true, label: 'Three events filmed on site' },
      { amount: 1950, starting: true, label: 'Edit from supplied footage' },
      { amount: 450, label: 'Each additional event' },
    ],
    requirements: 'A 3–4 minute flagship film. We film your events or edit the usable footage your program supplies.',
    proofHref: '/films/#season-story',
  },
  'program-stinger': {
    name: 'Program Stinger',
    film: true,
    rates: [
      { amount: 950, starting: true, label: 'One team or sport' },
      { amount: 1450, starting: true, label: 'Program-wide' },
    ],
    requirements: stingerSource,
  },
  'stinger-refresh': {
    name: 'Stinger season refresh',
    rates: [{ amount: 450, label: 'One team or sport' }, { amount: 650, label: 'Program-wide' }],
    requirements: 'An update to an existing Stinger using available seasonal footage and your supplied professional photography. Additional filming is quoted separately.',
  },
  'poster': {
    name: 'Movie Poster artwork',
    rates: [{ amount: 650, starting: true }, { amount: 150, label: 'Each extra size or version' }],
    requirements: `${posterSource} We deliver print-ready artwork. Optional printing is priced at cost plus a service charge. Framing and installation are quoted separately.`,
    proofHref: '/#posters',
  },
  'heroes-opening': {
    name: 'Heroes’ Opening',
    film: true,
    rates: [{ amount: 850, starting: true }],
    requirements: 'A cinematic team introduction for the banquet, built from supplied or captured season footage.',
    proofHref: '/films/#heroes-opening',
  },
  'season-end': {
    name: 'Season End',
    film: true,
    rates: [{ amount: 1450, starting: true, label: 'Edit from supplied footage' }, { amount: 950, label: 'Season package add-on' }],
    requirements: 'A closing film with season highlights and credits. Uses supplied footage or footage from your package.',
    proofHref: '/films/#season-end',
  },
  'senior-tribute': {
    name: 'Senior Tribute',
    film: true,
    rates: [{ amount: 1250, starting: true }],
    requirements: 'A high school offering that uses supplied childhood and family photos alongside season footage.',
    proofHref: '/films/#senior-tribute',
  },
  'scoreboard-intimidation': {
    name: 'Scoreboard Intimidation',
    film: true,
    rates: [{ amount: 750, starting: true }],
    requirements: 'A game-day screen opener built from supplied or captured footage.',
    proofHref: '/films/#scoreboard-intimidation',
  },
  'pregame-hype': {
    name: 'Pregame Hype',
    film: true,
    rates: [{ amount: 450, label: 'One short' }, { amount: 1150, label: 'Set of three' }],
    requirements: 'A short game-day film built from supplied or captured footage.',
    proofHref: '/films/#pregame-hype',
  },
  'spotlight': {
    name: 'Player Spotlight',
    film: true,
    rates: [{ amount: 650 }],
    requirements: 'A highlight reel built from Season Film footage.',
    proofHref: '/films/#spotlight',
  },
  'spotlight-story': {
    name: 'Player Spotlight Story',
    film: true,
    rates: [{ amount: 850 }],
    requirements: 'A newly recorded player interview leads the story. Season Film footage and available archive footage support it.',
    proofHref: '/films/#spotlight-story',
  },
  'coach-spotlight-story': {
    name: 'Coach Spotlight Story',
    film: true,
    rates: [{ amount: 950 }],
    requirements: 'A newly recorded coach interview with supporting footage.',
    proofHref: '/films/#spotlight-story',
  },
  'premiere-night': {
    name: 'Premiere Night',
    rates: [{ amount: 750, starting: true, label: 'Booked separately' }],
    requirements: `Available for a banquet or other planned screening. Both season packages include this service when you have an event. We agree the program flow, screening, and backup equipment in advance. ${venueSource}`,
    proofHref: '/premieres/',
  },
  'facility-loop': {
    name: 'Facility-screen loop',
    rates: [{ amount: 450 }],
    requirements: 'A silent or captioned adaptation of a finished film for a facility display.',
  },
  'web-social': {
    name: 'Web and social cut set',
    rates: [{ amount: 350 }],
    requirements: 'Vertical and captioned versions adapted from a finished film.',
  },
} satisfies Record<string, Offer>;

export type OfferId = keyof typeof offers;

export function getOffer(id: OfferId): Offer {
  return offers[id];
}

export const collegeSpotlights = 'The athletics program commissions and funds all college Spotlight and Spotlight Story work. We quote these films with your program scope.';
export const clubSpotlightGroupRate: Rate = { amount: 550, label: 'Each for five or more club Player Spotlights' };

export const menuOffers: readonly OfferId[] = [
  'season-story', 'program-stinger', 'stinger-refresh', 'poster', 'heroes-opening',
  'season-end', 'scoreboard-intimidation', 'pregame-hype', 'spotlight', 'spotlight-story',
  'coach-spotlight-story', 'premiere-night', 'facility-loop', 'web-social',
];

const programFundedOffers = new Set<OfferId>(['spotlight', 'spotlight-story', 'coach-spotlight-story']);
export function showMenuRates(id: OfferId, audience: ProgramAudience) {
  return audience === 'clubs' || !programFundedOffers.has(id);
}

// Keith confirms availability while quoting. Switch an audience to false to end its advertised rates.
export const foundingOffer = {
  available: { clubs: true, college: true } satisfies Record<ProgramAudience, boolean>,
};

interface SeasonPackage {
  id: string;
  name: string;
  listRate: Rate;
  foundingAmount?: number;
  description: Record<ProgramAudience, string>;
  includes: readonly string[];
  audienceIncluded?: Record<ProgramAudience, string>;
  requirements: string;
  film?: boolean;
}

export const packages: readonly SeasonPackage[] = [
  {
    id: 'program-identity',
    name: 'Program Identity',
    listRate: { amount: 2450, starting: true },
    description: {
      clubs: 'Give teams across your club a shared identity on screen.',
      college: 'Give your athletics department a shared opener across sports.',
    },
    includes: [
      'Program-wide Stinger across teams or sports',
      'Facility loop version and social opener',
      'One first-season Stinger refresh',
      'Poster artwork for one featured program',
    ],
    requirements: `Your program supplies the video archive. ${posterSource}`,
    film: true,
  },
  {
    id: 'founding-pilot',
    name: 'Founding Pilot',
    listRate: { amount: 3950 },
    foundingAmount: 3450,
    description: {
      clubs: 'Start with one team and tell the story of one season.',
      college: 'Build a season story for one team with your athletics staff.',
    },
    includes: [
      'Three events filmed on site',
      'Season Story Film',
      'Team or sport Stinger from pilot footage',
      'Movie Poster artwork',
      seasonScreening,
    ],
    requirements: `${posterSource} ${packageScreeningRequirements}`,
    film: true,
  },
  {
    id: 'comprehensive-season',
    name: 'Comprehensive Season',
    listRate: { amount: 6950 },
    foundingAmount: 5950,
    description: {
      clubs: 'Tell the season across team films, coach and player stories, and club channels.',
      college: 'Tell the season at the banquet and through the spaces and channels your program uses.',
    },
    includes: [
      'Six to seven events and select training filmed',
      'Season Story Film and Season End',
      'One team or sport Stinger, either a new piece or a refresh of your existing Stinger',
      'Movie Poster artwork',
      'Three Pregame Hype shorts',
      'One Coach Spotlight Story and two Player Spotlight Stories, each built around a new interview',
      seasonScreening,
    ],
    audienceIncluded: {
      clubs: 'Social cut set',
      college: 'Facility loop and web/social cut set',
    },
    requirements: `${posterSource} The Stinger uses those photos and footage from this season’s filming. An institution-wide Stinger is a separate commission. ${packageScreeningRequirements}`,
    film: true,
  },
];
