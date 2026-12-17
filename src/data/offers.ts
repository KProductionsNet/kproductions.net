import type { ProgramAudience } from './programs';
import type { InquiryInterest } from './inquiry';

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
  tierClarity?: string;
  foundingAmount?: number;
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', maximumFractionDigits: 0,
});

export const dollars = (amount: number) => currency.format(amount);
export const formatRate = ({ amount, starting }: Rate) =>
  starting ? `From ${dollars(amount)}` : dollars(amount);

export const originalMusic = 'Original K Productions music included, cleared for agreed channels.';
export const originalMusicBenefit = 'Your film gets an original K Productions score, cleared for the channels we agree and included in the film price. We can scope a new composition for your season.';
export const posterSource = 'You supply professional photography from the season and confirm you hold the rights to use it in poster artwork.';
export const posterDelivery = 'Poster artwork is delivered as a print-ready digital file. You print it locally, at your size, with your vendor — no markup, no shipping.';
export const venueSource = 'The venue provides the screen and seating.';
const programWideStinger = 'A program-wide Stinger represents every sport in your logo with a balanced selection of supplied photos and footage.';
const stingerSource = 'Supply photos and video for standalone work. Season Film coverage can provide video for a bundled Stinger. Your program supplies professional photography in either case.';
const seasonScreening = 'Premiere Night production if your program plans a banquet or screening';
const packageScreeningRequirements = 'For a screening, the venue provides the screen and seating.';
const stingerPackageDescription = 'No season commitment. Built from your archive. The identity layer for your whole program.';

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
    requirements: `${programWideStinger} ${stingerSource}`,
    proofHref: '/films/#program-stinger',
    tierClarity: "One team or sport — from $950. Your logo filled with one team's season. Program-wide — from $1,450. Every sport in the logo: source gathered and curated across the whole program, balanced so every team sees itself in the identity.",
  },
  'stinger-refresh': {
    name: 'Stinger season refresh',
    rates: [{ amount: 450, label: 'One team or sport' }, { amount: 650, label: 'Program-wide' }],
    requirements: 'An update to an existing Stinger using available seasonal footage and your supplied professional photography. Additional filming is quoted separately.',
  },
  'poster': {
    name: 'Movie Poster artwork',
    rates: [{ amount: 650, starting: true }, { amount: 150, label: 'Each extra size or version' }],
    requirements: `${posterDelivery} ${posterSource}`,
    proofHref: '/posters/',
  },
  'season-end': {
    name: 'Season End',
    film: true,
    rates: [{ amount: 1450, starting: true, label: 'Edit from supplied footage' }, { amount: 950, label: 'Season package add-on' }],
    requirements: 'Uses supplied footage or footage from your package.',
    proofHref: '/films/#season-end',
  },
  'senior-tribute': {
    name: 'Senior Tribute',
    film: true,
    rates: [{ amount: 1250, starting: true }],
    requirements: 'Uses supplied childhood and family photos alongside season footage.',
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
    foundingAmount: 295,
    requirements: 'A highlight reel built from Season Film footage.',
    proofHref: '/films/#spotlight',
  },
  'spotlight-story': {
    name: 'Player Spotlight Story',
    film: true,
    rates: [{ amount: 850 }],
    foundingAmount: 450,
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

export function formatOfferRate(offer: Offer, rate: Rate): string {
  const listRate = formatRate(rate);
  return offer.foundingAmount === undefined
    ? listRate
    : `${dollars(offer.foundingAmount)} founding · ${listRate} list`;
}

export const foundingSpotlightNote = "Founding pricing for club and college programs, limited to three Spotlight Stories and three Spotlights per team, claimed before the season's first filmed game. In exchange for founding pricing, founding families and programs agree to a short testimonial and portfolio use of the finished film. List pricing applies when founding spots fill.";

export const menuOffers: readonly OfferId[] = [
  'season-story', 'program-stinger', 'stinger-refresh', 'poster',
  'season-end', 'scoreboard-intimidation', 'pregame-hype', 'spotlight', 'spotlight-story',
  'coach-spotlight-story', 'premiere-night', 'facility-loop', 'web-social',
];

// Keith confirms availability while quoting. Switch an audience to false to end its advertised rates.
export const foundingOffer = {
  available: { clubs: true, college: true } satisfies Record<ProgramAudience, boolean>,
};

interface SeasonPackage {
  id: string;
  inquiryInterest: InquiryInterest;
  name: string;
  listRate: Rate;
  foundingAmount?: number;
  description: Record<ProgramAudience, string>;
  includes: readonly string[];
  audienceIncluded?: Record<ProgramAudience, string>;
  requirements?: string;
  film?: boolean;
  value?: string;
  additional?: string;
}

export const packages: readonly SeasonPackage[] = [
  {
    id: 'banquet-cut',
    inquiryInterest: 'banquet-cut',
    name: 'Banquet Cut',
    listRate: { amount: 1850 },
    description: { clubs: 'Season Story edit from your supplied footage + poster artwork.', college: 'Season Story edit from your supplied footage + poster artwork.' },
    includes: ['Season Story edit from your supplied footage', 'Poster artwork', 'Delivery date guaranteed against your awards night', 'One revision round'],
    film: true,
  },
  {
    id: 'program-identity',
    inquiryInterest: 'stinger-package',
    name: 'Program Stinger Package',
    listRate: { amount: 2450 },
    description: {
      clubs: stingerPackageDescription,
      college: stingerPackageDescription,
    },
    includes: [
      'Program-wide Stinger with every sport represented in the logo, or teams across a single-sport program',
      'Facility loop version and social opener',
      'Poster artwork for one featured program',
    ],
    requirements: `Your program supplies its existing video archive. We curate a balanced selection across the program from those materials.`,
    film: true,
  },
  {
    id: 'founding-pilot',
    inquiryInterest: 'founding-pilot',
    name: 'Founding Pilot',
    listRate: { amount: 3950 },
    foundingAmount: 3450,
    value: 'About $5,300 of à la carte value.',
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
    requirements: packageScreeningRequirements,
    film: true,
  },
  {
    id: 'comprehensive-season',
    inquiryInterest: 'comprehensive',
    name: 'Comprehensive Season',
    listRate: { amount: 7950 },
    foundingAmount: 5950,
    description: {
      clubs: 'Tell the season across team films, coach and player stories, and club channels.',
      college: 'Tell the season at the banquet and through the spaces and channels your program uses.',
    },
    includes: [
      'Six to seven events and select training filmed',
      'Season Story Film and Season End',
      'Team Stinger',
      'Movie Poster artwork',
      'One Coach Spotlight Story and one Player Spotlight Story',
      seasonScreening,
    ],
    audienceIncluded: {
      clubs: 'Facility loop and web/social set',
      college: 'Facility loop and web/social set',
    },
    additional: 'Pregame Hype shorts and additional Spotlight Stories available à la carte.',
    requirements: `The Stinger uses those photos and footage from this season’s filming. An institution-wide Stinger is a separate commission. ${packageScreeningRequirements}`,
    film: true,
  },
];
