export type CycleStatus = 'past' | 'active' | 'upcoming';

export interface Cycle {
  id: string;
  label: string;
  period: string;
  months: string[];
  year: number;
  status: CycleStatus;
}

export const cycles: Cycle[] = [
  {
    id: 'automne-hiver-2025',
    label: 'Automne-Hiver 2025',
    period: 'septembre à décembre 2025',
    months: ['septembre', 'octobre', 'novembre', 'décembre'],
    year: 2025,
    status: 'past',
  },
  {
    id: 'printemps-ete-2026',
    label: 'Printemps-Été 2026',
    period: 'janvier à mai 2026',
    months: ['janvier', 'février', 'mars', 'avril', 'mai'],
    year: 2026,
    status: 'past',
  },
  {
    id: 'automne-hiver-2026',
    label: 'Automne-Hiver 2026',
    period: 'septembre à décembre 2026',
    months: ['septembre', 'octobre', 'novembre', 'décembre'],
    year: 2026,
    status: 'active',
  },
  {
    id: 'printemps-ete-2027',
    label: 'Printemps-Été 2027',
    period: 'janvier à mai 2027',
    months: ['janvier', 'février', 'mars', 'avril', 'mai'],
    year: 2027,
    status: 'upcoming',
  },
];

export const activeCycle = cycles.find((c) => c.status === 'active')!;
export const upcomingCycle = cycles.find((c) => c.status === 'upcoming');
