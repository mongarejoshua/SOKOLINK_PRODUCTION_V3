import { useId, useMemo, useState } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';
import { getTownsByCounty } from '@/features/geography/data/towns';

interface TownSelectProps {
  countyId?: string;
  value?: string;
  onChange?: (townId: string) => void;
  registration?: UseFormRegisterReturn;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  allowManualEntry?: boolean;
  onManualEntryChange?: (value: string) => void;
}

export function TownSelect({
  countyId,
  value,
  onChange,
  registration,
  required,
  disabled,
  error,
  allowManualEntry,
  onManualEntryChange,
}: TownSelectProps) {
  const id = useId();
  const [query, setQuery] = useState('');
  const towns = useMemo(
    () =>
      countyId
        ? getTownsByCounty(countyId).filter((town) =>
            town.name.toLowerCase().includes(query.trim().toLowerCase()),
          )
        : [],
    [countyId, query],
  );
  return (
    <div className="mb-3">
      <label className="form-label" htmlFor={id}>
        Town or service centre{required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        className="form-control mb-2"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
        placeholder="Search locations"
        aria-label="Search towns or service centres"
        disabled={disabled || !countyId}
      />
      <select
        {...registration}
        id={id}
        className={`form-select${error ? ' is-invalid' : ''}`}
        value={value ?? ''}
        disabled={disabled || !countyId}
        required={required}
        aria-invalid={Boolean(error)}
        onChange={(event) => {
          registration?.onChange(event);
          onChange?.(event.currentTarget.value);
        }}
      >
        <option value="">Select a town or service centre</option>
        {towns.map((town) => (
          <option key={town.id} value={town.id}>
            {town.name}
          </option>
        ))}
        {allowManualEntry && (
          <option value="manual">Enter a location manually</option>
        )}
      </select>
      {!countyId && <div className="form-text">Select a county first.</div>}
      {allowManualEntry && value === 'manual' && (
        <input
          className="form-control mt-2"
          type="text"
          aria-label="Manual town or service centre"
          placeholder="Enter your town or service area"
          onChange={(event) => onManualEntryChange?.(event.currentTarget.value)}
        />
      )}
      {error && (
        <div className="invalid-feedback d-block" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}
