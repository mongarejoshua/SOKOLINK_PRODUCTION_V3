import type { Neighbourhood } from '@/features/geography/types';

const neighbourhoodRows: readonly (readonly [string, string, string])[] = [
  ['nairobi-cbd-neighbourhood-cbd', 'Nairobi CBD', 'Nairobi CBD'],
  ['nairobi-westlands-area-westlands', 'Westlands', 'Westlands'],
  ['nairobi-eastleigh-area-eastleigh', 'Eastleigh', 'Eastleigh'],
  ['nairobi-embakasi-area-embakasi', 'Embakasi', 'Embakasi'],
  ['nairobi-kasarani-area-kasarani', 'Kasarani', 'Kasarani'],
  ['nairobi-langata-area-langata', "Lang'ata", "Lang'ata"],
  ['nairobi-karen-area-karen', 'Karen', 'Karen'],
  ['nairobi-south-b-area-south-b', 'South B', 'South B'],
  ['nairobi-south-c-area-south-c', 'South C', 'South C'],
];

export const neighbourhoods: readonly Neighbourhood[] = neighbourhoodRows.map(
  ([id, name, townName]) => ({
    id,
    name,
    townId: `town-ke-047-${townName
      .normalize('NFKD')
      .replace(/[^\w\s'-]/g, '')
      .trim()
      .toLowerCase()
      .replace(/['\s]+/g, '-')}`,
    kind: 'neighbourhood' as const,
    active: true,
    verified: true,
  }),
);
