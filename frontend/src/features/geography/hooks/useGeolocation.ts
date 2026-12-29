import { useCallback, useState } from 'react';
import type { GeographicCoordinates } from '@/features/geography/types';

export type GeolocationStatus =
  | 'idle'
  | 'loading'
  | 'success'
  | 'denied'
  | 'unavailable'
  | 'timeout'
  | 'unsupported'
  | 'insecure';

export function useGeolocation() {
  const [status, setStatus] = useState<GeolocationStatus>('idle');
  const [coordinates, setCoordinates] = useState<GeographicCoordinates>();
  const [error, setError] = useState('');

  const clear = useCallback(() => {
    setCoordinates(undefined);
    setError('');
    setStatus('idle');
  }, []);

  const detect = useCallback(() => {
    setError('');
    if (!window.isSecureContext) {
      setStatus('insecure');
      setError('Location access requires a secure HTTPS or localhost context.');
      return;
    }
    if (!('geolocation' in navigator)) {
      setStatus('unsupported');
      setError('This browser does not support location detection.');
      return;
    }
    setStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinates({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracyMetres: position.coords.accuracy,
          timestamp: position.timestamp,
          source: 'geolocation',
        });
        setStatus('success');
      },
      (reason) => {
        if (reason.code === 1) {
          setStatus('denied');
          setError(
            'Location permission was denied. You can enter a location manually.',
          );
        } else if (reason.code === 3) {
          setStatus('timeout');
          setError(
            'Location detection timed out. Retry or enter a location manually.',
          );
        } else {
          setStatus('unavailable');
          setError(
            'Location services are unavailable. Enter a location manually.',
          );
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }, []);

  return { status, coordinates, error, detect, clear };
}
