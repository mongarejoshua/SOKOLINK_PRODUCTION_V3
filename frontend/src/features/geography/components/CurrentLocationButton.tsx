import { useGeolocation } from '@/features/geography/hooks/useGeolocation';

export function CurrentLocationButton({
  onCoordinates,
  onClear,
}: {
  onCoordinates: (
    coordinates: NonNullable<ReturnType<typeof useGeolocation>['coordinates']>,
  ) => void;
  onClear: () => void;
}) {
  const geo = useGeolocation();
  return (
    <div className="card border-0 bg-light mb-3">
      <div className="card-body">
        <button
          type="button"
          className="btn btn-outline-success"
          onClick={() => geo.detect()}
          disabled={geo.status === 'loading'}
        >
          <i className="bi bi-crosshair me-2" aria-hidden="true" />
          {geo.status === 'loading'
            ? 'Detecting location...'
            : 'Use my current location'}
        </button>
        <p className="small text-secondary mt-2 mb-0">
          Location access is requested only after this action. Coordinates are
          not saved to browser storage.
        </p>
        {geo.status === 'loading' && (
          <div className="mt-2" role="status">
            Requesting location…
          </div>
        )}
        {geo.error && (
          <div className="alert alert-warning mt-3 mb-0" role="alert">
            {geo.error}
          </div>
        )}
        {geo.coordinates && (
          <div className="mt-3">
            <div className="small">
              <strong>Detected coordinates:</strong>{' '}
              {geo.coordinates.latitude.toFixed(6)},{' '}
              {geo.coordinates.longitude.toFixed(6)}
              {geo.coordinates.accuracyMetres !== undefined &&
                ` (±${Math.round(geo.coordinates.accuracyMetres)} m)`}
            </div>
            <button
              type="button"
              className="btn btn-sm btn-success mt-2"
              onClick={() => onCoordinates(geo.coordinates!)}
            >
              Confirm coordinates
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary ms-2 mt-2"
              onClick={() => {
                geo.clear();
                onClear();
              }}
            >
              Clear
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
