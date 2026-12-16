import type { ProgramAudience } from './programs';

export const foundingMechanics = (audience: ProgramAudience) =>
  `Founding pilots: two ${audience === 'college' ? 'college' : 'club'} programs for the fall 2027 season, agreements signed by June 30, 2027. In exchange for founding pricing, founding programs agree to case-study use, a written reference and reference call, permission to photograph the poster in place, portfolio use of finished pieces, and two introductions to peer programs.`;

export const deliveryRows = [
  ['Turnaround', 'Delivery dates are set against your banquet date at signing — the film is ready before the night, not after.'],
  ['Revisions', 'One revision round is included in every package.'],
  ['Footage', "You receive finished films licensed for your program's marketing channels in perpetuity. Raw footage is retained by K Productions."],
  ['Venue files', "We deliver to your venue's screen and audio specs and test before doors."],
  ['Photography', 'Poster and Stinger artwork uses professional photography you supply; you confirm rights to use it.'],
] as const;

export const collegeRooms = [
  ['The banquet room', 'Season Story Film, Premiere Night, poster.'],
  ['The program-identity room', 'Facility loop, poster series, Program Stinger, and Scoreboard Intimidation in the spaces visitors walk.'],
  ['The legacy room', 'Graduating-class recognition as a segment of the season film and poster series.'],
] as const;
