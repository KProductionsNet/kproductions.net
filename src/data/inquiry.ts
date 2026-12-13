import type { ProgramAudience } from './programs';

const tallyUrl = 'https://tally.so/r/2jaDKM';
const audienceTags = { clubs: 'club', college: 'college' } satisfies Record<ProgramAudience, string>;

export function getInquiryUrl(audience?: ProgramAudience) {
  const url = new URL(tallyUrl);
  url.searchParams.set('audience', audience ? audienceTags[audience] : 'general');
  return url.href;
}

export const inquiryPrompts = [
  'Your organization, role, and sport or team.',
  'The season, event, or target date, and where the work will be seen.',
  'Any films or artwork you have in mind, and whether you have footage/photos, need new filming, or are unsure.',
] as const;
