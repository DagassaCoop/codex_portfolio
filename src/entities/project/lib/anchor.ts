import { toRoman } from '@/shared/lib/roman';

import { projects } from '../model/projects';

/**
 * A project's anchor on the Projects page: Tav. II → "tav-ii". `/projects#tav-ii` opens the
 * notebook on that project (Home cards link there).
 */
export function projectAnchor(tav: number): string {
  return `tav-${toRoman(tav).toLowerCase()}`;
}

/** The project's page on the Projects page: "/projects#tav-ii" */
export function projectHref(tav: number): string {
  return `/projects#${projectAnchor(tav)}`;
}

/** The tavola number a hash points to ("#tav-ii" → 2), or null when it names no project */
export function parseProjectAnchor(hash: string): number | null {
  const anchor = decodeURIComponent(hash.replace(/^#/, '')).toLowerCase();
  return projects.find((project) => projectAnchor(project.tav) === anchor)?.tav ?? null;
}
