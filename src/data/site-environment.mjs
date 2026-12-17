const environment = process.env.SITE_ENV || 'production';

if (environment !== 'production' && environment !== 'staging') {
  throw new Error('SITE_ENV must be production, staging, or unset.');
}

export const isStaging = environment === 'staging';
export const siteUrl = isStaging ? 'https://staging.kproductions.net' : 'https://kproductions.net';
