import { useEffect, useRef, useState } from 'react';
import type { Map as LeafletMap, Marker as LeafletMarker } from 'leaflet';
import type { GeographicCoordinates } from '@/features/geography/types';
import { environment } from '@/config/environment';
import 'leaflet/dist/leaflet.css';

interface LocationPickerProps {
  coordinates?: GeographicCoordinates;
  onChange: (coordinates: GeographicCoordinates) => void;
  onClear: () => void;
}

export function LocationPicker({
  coordinates,
  onChange,
  onClear,
}: LocationPickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markerRef = useRef<LeafletMarker | null>(null);
  const onChangeRef = useRef(onChange);
  const [providerError, setProviderError] = useState('');

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    let disposed = false;
    const initialLatitude = coordinates?.latitude;
    const initialLongitude = coordinates?.longitude;
    async function initialise() {
      if (!containerRef.current) return;
      if (!environment.VITE_MAP_TILE_URL) {
        setProviderError(
          'No map tile provider is configured. Manual address and GPS selection remain available.',
        );
        return;
      }
      try {
        const leaflet = await import('leaflet');
        if (disposed || mapRef.current) return;
        const map = leaflet
          .map(containerRef.current!)
          .setView(
            [initialLatitude ?? -1.286389, initialLongitude ?? 36.817223],
            initialLatitude !== undefined && initialLongitude !== undefined
              ? 14
              : 6,
          );
        leaflet
          .tileLayer(environment.VITE_MAP_TILE_URL!, {
            attribution: environment.VITE_MAP_ATTRIBUTION,
            maxZoom: 19,
          })
          .addTo(map);
        map.on('click', (event) => {
          const next = {
            latitude: event.latlng.lat,
            longitude: event.latlng.lng,
            source: 'map' as const,
          };
          if (markerRef.current) markerRef.current.setLatLng(event.latlng);
          else
            markerRef.current = leaflet
              .marker(event.latlng, { keyboard: true })
              .addTo(map);
          onChangeRef.current(next);
        });
        mapRef.current = map;
        if (initialLatitude !== undefined && initialLongitude !== undefined) {
          markerRef.current = leaflet
            .marker([initialLatitude, initialLongitude])
            .addTo(map);
        }
      } catch {
        if (!disposed)
          setProviderError(
            'The map provider could not be loaded. Use manual address entry.',
          );
      }
    }
    void initialise();
    return () => {
      disposed = true;
      mapRef.current?.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [coordinates?.latitude, coordinates?.longitude]);

  return (
    <div>
      <div
        ref={containerRef}
        className="location-map"
        aria-label="Interactive location map"
      />
      {providerError && (
        <div className="alert alert-warning mt-2 mb-2" role="status">
          {providerError}
        </div>
      )}
      {coordinates && (
        <div className="d-flex gap-2 align-items-center mt-2">
          <span className="small">
            Selected: {coordinates.latitude.toFixed(6)},{' '}
            {coordinates.longitude.toFixed(6)}
          </span>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            onClick={onClear}
          >
            Clear selected coordinates
          </button>
        </div>
      )}
    </div>
  );
}
