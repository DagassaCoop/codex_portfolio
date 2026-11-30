import { experience } from '@/entities/experience';
import { Trace } from '@/shared/ui/trace';

import { ExperienceEntry } from './components/experience-entry';

type TimelineProps = {
  className?: string;
};

/**
 * The timeline (kit Trace, Home page design, section 1.4): "Your team?" on top as the open next
 * step, then jobs and studies, newest first. On phones the years move above the entries.
 */
export function Timeline({ className }: TimelineProps) {
  return (
    <Trace layout="adaptive" className={className}>
      {experience.map((entry) => (
        <ExperienceEntry key={entry.id} entry={entry} />
      ))}
    </Trace>
  );
}
