import { useMemo } from 'react';
import {
  Brain,
  BookOpen,
  Building,
  Stethoscope,
  Landmark,
  Scroll,
  Dna,
  Atom
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface GroupInfo {
  level: number;
  Icon: LucideIcon;
}

function classify(rawName: string): { parent: string; Icon: LucideIcon } {
  const lower = rawName.toLowerCase();

  if (lower.includes('psicología') || lower.includes('psico') || lower.includes('neuro'))
    return { parent: 'Psicología & Neurociencia', Icon: Brain };

  if (lower.includes('filosofía'))
    return { parent: 'Filosofía', Icon: BookOpen };

  if (lower.includes('arquitectura'))
    return { parent: 'Arquitectura', Icon: Building };

  if (lower.includes('odontología') || lower.includes('odonto'))
    return { parent: 'Odontología', Icon: Stethoscope };

  if (lower.includes('arqueología'))
    return { parent: 'Arqueología', Icon: Landmark };

  if (lower.includes('historia'))
    return { parent: 'Historia', Icon: Scroll };

  if (lower.includes('biología') || lower.includes('anatomía'))
    return { parent: 'Biología', Icon: Dna };

  if (rawName.includes('/'))
    return { parent: rawName.split('/')[0].trim(), Icon: Atom };

  return { parent: rawName.split(' ')[0].trim(), Icon: Atom };
}

export const useGroupedDisciplines = (disciplineProgress: Record<string, number>) =>
  useMemo(
    () =>
      Object.entries(disciplineProgress).reduce(
        (acc, [rawName, lvl]) => {
          const { parent, Icon } = classify(rawName);
          if (!acc[parent]) acc[parent] = { level: 0, Icon };
          acc[parent].level += lvl;
          return acc;
        },
        {} as Record<string, GroupInfo>,
      ),
    [disciplineProgress],
  );