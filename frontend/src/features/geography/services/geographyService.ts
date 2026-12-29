import { counties } from '@/features/geography/data/counties';
import { getTownsByCounty } from '@/features/geography/data/towns';
import type {
  County,
  Town,
  ServiceAvailability,
} from '@/features/geography/types';

export const geographyService = {
  getCountries: () => [{ id: 'ke', code: 'KE', name: 'Kenya', active: true }],
  getCounties: (): readonly County[] => counties,
  getTowns: (countyId: string): readonly Town[] => getTownsByCounty(countyId),
  getAvailability: async (): Promise<ServiceAvailability> => 'unknown',
};
