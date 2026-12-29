import { useId, useState } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';
import { neighbourhoods } from '@/features/geography/data/neighbourhoods';

interface NeighbourhoodSelectProps {
  townId?: string;
  value?: string;
  onChange?: (neighbourhoodId: string) => void;
  registration?: UseFormRegisterReturn;
  disabled?: boolean;
  error?: string;
  onManualEntryChange?: (value: string) => void;
}

export function NeighbourhoodSelect({
  townId,
  value,
  onChange,
  registration,
  disabled,
  error,
  onManualEntryChange,
}: NeighbourhoodSelectProps) {
  const id = useId();
  const [manual, setManual] = useState(value === 'manual');
  const matches = townId
    ? neighbourhoods.filter((item) => item.townId === townId)
    : [];
  return (
    <div className="mb-3">
      <label className="form-label" htmlFor={id}>
        Estate or neighbourhood
      </label>
      <select
        {...registration}
        id={id}
        className={`form-select${error ? ' is-invalid' : ''}`}
        value={value ?? ''}
        disabled={disabled || !townId}
        aria-invalid={Boolean(error)}
        onChange={(event) => {
          const next = event.currentTarget.value;
          setManual(next === 'manual');
          registration?.onChange(event);
          onChange?.(next);
        }}
      >
        <option value="">Select an estate or neighbourhood</option>
        {matches.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
        <option value="manual">
          Enter your estate, village or area manually
        </option>
      </select>
      {!townId && (
        <div className="form-text">
          Select a town or enter it manually first.
        </div>
      )}
      {manual && (
        <input
          className="form-control mt-2"
          type="text"
          aria-label="Manual estate, village or neighbourhood"
          placeholder="Enter your estate, village or area"
          onChange={(event) => onManualEntryChange?.(event.currentTarget.value)}
        />
      )}
      {matches.length === 0 && townId && !manual && (
        <div className="form-text">
          No verified neighbourhood is listed for this location.
        </div>
      )}
      {error && (
        <div className="invalid-feedback d-block" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}
