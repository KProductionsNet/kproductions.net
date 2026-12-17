import type { ProgramAudience } from './programs';
import { isStaging } from './site-environment.mjs';

const tallyUrl = 'https://tally.so/r/2jaDKM';

export const businessPhone = { display: '508.964.0881', href: 'tel:+15089640881' } as const;
const audienceTags = { clubs: 'club', college: 'college' } satisfies Record<ProgramAudience, string>;

export type InquiryInterest =
  | 'season-story' | 'program-stinger' | 'season-poster' | 'spotlight' | 'spotlight-story'
  | 'season-end' | 'senior-tribute' | 'scoreboard' | 'pregame-hype'
  | 'banquet-cut' | '15-minute-call' | 'founding-pilot' | 'comprehensive' | 'stinger-package';

export function getInquiryUrl(audience?: ProgramAudience, interest?: InquiryInterest) {
  const url = new URL(tallyUrl);
  url.searchParams.set('audience', audience ? audienceTags[audience] : 'general');
  if (interest) url.searchParams.set('interest', interest);
  if (isStaging) url.searchParams.set('env', 'staging');
  return url.href;
}

export const inquiryPrompts = [
  'Your organization, role, and sport or team.',
  'The season, event, or target date, and where the work will be seen.',
  'Any films or artwork you have in mind, and whether you have footage/photos, need new filming, or are unsure.',
] as const;
