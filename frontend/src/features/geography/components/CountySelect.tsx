import { useId, useMemo, useState } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';
import { countiesAlphabetical } from '@/features/geography/data/counties';

interface CountySelectProps {
  value?: string;
  onChange?: (countyId: string) => void;
  registration?: UseFormRegisterReturn;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  label?: string;
}

export function CountySelect({
  value,
  onChange,
  registration,
  required,
  disabled,
  error,
  label = 'County',
}: CountySelectProps) {
  const id = useId();
  const [query, setQuery] = useState('');
  const matches = useMemo(
    () =>
      countiesAlphabetical.filter((county) =>
        `${county.code} ${county.name}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      ),
    [query],
  );
  return (
    <div className="mb-3">
      <label className="form-label" htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        className="form-control mb-2"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
        placeholder="Search 47 counties"
        aria-label={`Search ${label}`}
        disabled={disabled}
      />
      <select
        {...registration}
        id={id}
        className={`form-select${error ? ' is-invalid' : ''}`}
        value={value ?? ''}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        onChange={(event) => {
          registration?.onChange(event);
          onChange?.(event.currentTarget.value);
        }}
      >
        <option value="">Select a county</option>
        {matches.map((county) => (
          <option key={county.id} value={county.id}>
            {county.name} ({county.code})
          </option>
        ))}
      </select>
      {error && (
        <div className="invalid-feedback d-block" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}
