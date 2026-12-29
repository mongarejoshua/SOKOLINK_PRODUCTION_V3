import { useState } from 'react';
import { AddressForm } from '@/features/geography/components/AddressForm';
import { CurrentLocationButton } from '@/features/geography/components/CurrentLocationButton';
import { LocationPicker } from '@/features/geography/components/LocationPicker';
import type {
  Address,
  GeographicCoordinates,
} from '@/features/geography/types';
import { useLocationStore } from '@/stores/locationStore';
import { InlineAlert } from '@/components/feedback/Feedback';

export function LocationPage() {
  const selection = useLocationStore((state) => state.selection);
  const setSelection = useLocationStore((state) => state.setSelection);
  const setCoordinates = useLocationStore((state) => state.setCoordinates);
  const clear = useLocationStore((state) => state.clear);
  const [address, setAddress] = useState<Partial<Address>>(
    selection
      ? {
          countryId: selection.countryId,
          countyId: selection.countyId,
          townId: selection.townId,
          neighbourhoodId: selection.neighbourhoodId,
          manualNeighbourhood: selection.manualNeighbourhood,
        }
      : { countryId: 'ke' },
  );

  function saveAddress(next: Partial<Address>) {
    setAddress(next);
  }

  function confirm() {
    if (!address.countyId || !address.townId) return;
    setSelection({
      countryId: address.countryId ?? 'ke',
      countyId: address.countyId,
      townId: address.townId,
      neighbourhoodId: address.neighbourhoodId,
      manualNeighbourhood: address.manualNeighbourhood,
      coordinates: selection?.coordinates,
    });
  }

  return (
    <section className="container py-4 py-lg-5">
      <div className="row g-4">
        <div className="col-lg-8">
          <p className="page-eyebrow mb-2">Browsing location</p>
          <h1 className="section-heading mb-3">
            Select or change your location
          </h1>
          <p className="text-secondary">
            Choose a Kenyan county and location for browsing. This selection
            does not confirm delivery availability.
          </p>
          <AddressForm
            value={address}
            onChange={saveAddress}
            purpose="delivery"
          />
          <button
            type="button"
            className="btn btn-success"
            onClick={confirm}
            disabled={!address.countyId || !address.townId}
          >
            Use this location
          </button>
          {selection && (
            <InlineAlert tone="success">
              Location selected for this session. It is not saved to browser
              storage.
            </InlineAlert>
          )}
        </div>
        <div className="col-lg-4">
          <h2 className="h5">Current coordinates</h2>
          <CurrentLocationButton
            onCoordinates={(coordinates) => setCoordinates(coordinates)}
            onClear={() => setCoordinates(undefined)}
          />
          <LocationPicker
            coordinates={selection?.coordinates}
            onChange={(coordinates: GeographicCoordinates) =>
              setCoordinates(coordinates)
            }
            onClear={() => setCoordinates(undefined)}
          />
        </div>
      </div>
      {selection?.coordinates && (
        <button
          type="button"
          className="btn btn-link text-danger px-0 mt-3"
          onClick={clear}
        >
          Clear current location selection
        </button>
      )}
    </section>
  );
}
