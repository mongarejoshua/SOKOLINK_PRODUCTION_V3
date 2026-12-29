import { useEffect } from 'react';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { getAttributesForCategory } from '@/features/categories/data/attributes';

export function DynamicAttributeFields({
  categoryId,
  register,
  errors,
  resetAttributeValues,
}: {
  categoryId?: string;
  register: UseFormRegister<Record<string, unknown>>;
  errors: FieldErrors<Record<string, unknown>>;
  resetAttributeValues: () => void;
}) {
  useEffect(() => {
    resetAttributeValues();
  }, [categoryId, resetAttributeValues]);

  if (!categoryId) return null;
  const matches = getAttributesForCategory(categoryId);
  if (matches.length === 0)
    return (
      <p className="text-secondary">
        No category-specific attributes are defined.
      </p>
    );
  return (
    <div>
      {matches.map((attribute) => {
        const error = errors[attribute.key]?.message;
        return (
          <div className="mb-3" key={attribute.id}>
            <label
              className="form-label"
              htmlFor={`attribute-${attribute.key}`}
            >
              {attribute.labelEn}
              {attribute.required && <span aria-hidden="true"> *</span>}
            </label>
            {attribute.type === 'boolean' ? (
              <select
                id={`attribute-${attribute.key}`}
                className={`form-select${error ? ' is-invalid' : ''}`}
                {...register(attribute.key, { required: attribute.required })}
              >
                <option value="">Select</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            ) : attribute.type === 'single-selection' ? (
              <select
                id={`attribute-${attribute.key}`}
                className={`form-select${error ? ' is-invalid' : ''}`}
                {...register(attribute.key, { required: attribute.required })}
              >
                <option value="">Select</option>
                {(
                  attribute.options ?? [
                    { value: 'new', labelEn: 'New', labelSw: 'Mpya' },
                    { value: 'used', labelEn: 'Used', labelSw: 'Imetumika' },
                  ]
                ).map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.labelEn}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={`attribute-${attribute.key}`}
                className={`form-control${error ? ' is-invalid' : ''}`}
                type={
                  attribute.type === 'number' ||
                  attribute.type === 'decimal' ||
                  attribute.type === 'measurement'
                    ? 'number'
                    : attribute.type === 'date'
                      ? 'date'
                      : 'text'
                }
                {...register(attribute.key, { required: attribute.required })}
              />
            )}
            {error && (
              <div className="invalid-feedback d-block" role="alert">
                {String(error)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
