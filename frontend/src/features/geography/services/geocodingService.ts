import type { GeographicCoordinates } from '@/features/geography/types';

export type GeocodingResult =
  | { status: 'unavailable'; message: string }
  | { status: 'suggestions'; suggestions: readonly string[] };

export interface GeocodingService {
  forward(address: string): Promise<GeocodingResult>;
  reverse(_coordinates: GeographicCoordinates): Promise<GeocodingResult>;
}

export const geocodingService: GeocodingService = {
  async forward() {
    return {
      status: 'unavailable',
      message:
        'No geocoding provider is configured. Manual address entry remains available.',
    };
  },
  async reverse() {
    return {
      status: 'unavailable',
      message: 'No reverse-geocoding provider is configured.',
    };
  },
};
