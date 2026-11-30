import type { ExperienceData } from './types';

/** Jobs and studies, newest first. Copy: `messages/{en,fr}.json` → `experience.<id>`. */
export const experience = [
  {
    id: 'brightit',
    kind: 'job',
    company: 'BrightIT · Soft2Bet',
    start: { year: 2025, month: 10 },
    end: { year: 2026, month: 10 },
    location: 'Toronto',
    format: 'onSite',
  },
  {
    id: 'fitofan',
    kind: 'job',
    company: 'Fitofan',
    start: { year: 2025, month: 8 },
    end: { year: 2025, month: 10 },
    location: 'Mississauga',
    format: 'onSite',
    employment: 'contract',
  },
  {
    id: 'innopharma',
    kind: 'job',
    company: 'Innopharma Technology',
    start: { year: 2022, month: 12 },
    end: { year: 2024, month: 5 },
    location: 'Ireland',
    format: 'hybrid',
  },
  {
    id: 'goracio',
    kind: 'job',
    company: 'Design Studio Goracio',
    start: { year: 2020, month: 8 },
    end: { year: 2021, month: 10 },
    location: 'Ukraine',
    format: 'onSite',
  },
  {
    id: 'distributed-lab',
    kind: 'job',
    company: 'Distributed Lab',
    start: { year: 2019, month: 2 },
    end: { year: 2019, month: 5 },
    location: 'Ukraine',
    format: 'onSite',
  },
  {
    id: 'khpi',
    kind: 'education',
    company: 'National Technical University «Kharkiv Polytechnic Institute»',
    start: { year: 2018 },
    end: { year: 2022 },
    location: 'Ukraine',
  },
] as const satisfies readonly ExperienceData[];

export type Experience = (typeof experience)[number];
export type ExperienceId = Experience['id'];
