import { experience, type Experience, type ExperienceId } from '@/entities/experience';

export type CountryCode = 'UA' | 'IE' | 'CA';

/**
 * A place on My Path (About page design, Fig. 2): language-independent data. Its copy lives in
 * `messages` under `aboutPage.path.cities.<key>` (`name`, `span`, `summary`) and
 * `aboutPage.path.countries.<country>`; the jobs and studies come from `entities/experience`.
 */
type CityData = {
  key: string;
  country: CountryCode;
  /** As written on the file (not translated) */
  coords: string;
  /** Jobs held there, newest first: each is a section of the city's file */
  roles: readonly ExperienceId[];
  /** Other entries there ("Also in Ukraine"): studies, an internship */
  also: readonly ExperienceId[];
  /** The distance of the move here from the previous place, as written on the map (decor) */
  km?: string;
};

/** The places, in the order of the path (the route on the map, the files' Prev / Next) */
export const cities = [
  {
    key: 'kharkiv',
    country: 'UA',
    coords: '49.99° N · 36.23° E',
    roles: ['goracio'],
    also: ['distributed-lab', 'khpi'],
  },
  {
    key: 'dublin',
    country: 'IE',
    coords: '53.35° N · 6.26° W',
    roles: ['innopharma'],
    also: [],
    km: '2 910',
  },
  {
    key: 'toronto',
    country: 'CA',
    coords: '43.65° N · 79.38° W',
    roles: ['brightit', 'fitofan'],
    also: [],
    km: '5 250',
  },
] as const satisfies readonly CityData[];

export type City = (typeof cities)[number];
export type CityKey = City['key'];

const byId = new Map<string, Experience>(experience.map((entry) => [entry.id, entry]));

/** An experience entry by id (the ids in `cities` are typed, so it is always there) */
export function entryOf(id: ExperienceId): Experience {
  return byId.get(id)!;
}

/** Every entry of the city, roles first */
export function entriesOf(city: City): Experience[] {
  return [...city.roles, ...city.also].map(entryOf);
}

/** The first and last year spent in the city: Kharkiv → 2018, 2022 */
export function yearsOf(city: City): { first: number; last: number } {
  const entries = entriesOf(city);
  return {
    first: Math.min(...entries.map((entry) => entry.start.year)),
    last: Math.max(...entries.map((entry) => entry.end.year)),
  };
}

/** The moves, in path order: the year of arrival (the first year there) and the distance */
export function moves(): { year: number; km: string }[] {
  return cities.slice(1).map((city) => ({
    year: yearsOf(city).first,
    km: 'km' in city ? city.km : '',
  }));
}

/** The first and last year of the whole path: 2018, 2026 */
export function pathYears(): { first: number; last: number } {
  const spans = cities.map(yearsOf);
  return {
    first: Math.min(...spans.map((span) => span.first)),
    last: Math.max(...spans.map((span) => span.last)),
  };
}
