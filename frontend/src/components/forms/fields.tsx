import { useId, useState, type InputHTMLAttributes } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';

interface FieldBaseProps {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  id?: string;
  registration?: UseFormRegisterReturn;
}

type TextInputType =
  'text' | 'email' | 'tel' | 'number' | 'date' | 'url' | 'search';

export interface TextFieldProps
  extends
    FieldBaseProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'id' | 'required'> {
  type?: TextInputType;
  leadingAdornment?: string;
  trailingAdornment?: string;
}

function FieldMessages({
  hint,
  error,
  hintId,
  errorId,
}: {
  hint?: string;
  error?: string;
  hintId: string;
  errorId: string;
}) {
  return (
    <>
      {hint && !error && (
        <div className="form-text" id={hintId}>
          {hint}
        </div>
      )}
      {error && (
        <div className="invalid-feedback d-block" id={errorId} role="alert">
          {error}
        </div>
      )}
    </>
  );
}

export function TextField({
  label,
  hint,
  error,
  required,
  disabled,
  readOnly,
  id,
  registration,
  className = '',
  type = 'text',
  leadingAdornment,
  trailingAdornment,
  ...inputProps
}: TextFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;

  return (
    <div className="mb-3">
      <label className="form-label" htmlFor={fieldId}>
        {label}
        {required && (
          <>
            <span aria-hidden="true"> *</span>
            <span className="visually-hidden"> (required)</span>
          </>
        )}
      </label>
      {leadingAdornment || trailingAdornment ? (
        <div className="input-group">
          {leadingAdornment && (
            <span className="input-group-text">{leadingAdornment}</span>
          )}
          <input
            {...registration}
            {...inputProps}
            id={fieldId}
            type={type}
            required={required}
            disabled={disabled}
            readOnly={readOnly}
            aria-invalid={Boolean(error)}
            aria-describedby={
              [hint && !error ? hintId : undefined, error ? errorId : undefined]
                .filter(Boolean)
                .join(' ') || undefined
            }
            className={`form-control${error ? ' is-invalid' : ''}${className ? ` ${className}` : ''}`}
          />
          {trailingAdornment && (
            <span className="input-group-text">{trailingAdornment}</span>
          )}
        </div>
      ) : (
        <input
          {...registration}
          {...inputProps}
          id={fieldId}
          type={type}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={Boolean(error)}
          aria-describedby={
            [hint && !error ? hintId : undefined, error ? errorId : undefined]
              .filter(Boolean)
              .join(' ') || undefined
          }
          className={`form-control${error ? ' is-invalid' : ''}${className ? ` ${className}` : ''}`}
        />
      )}
      <FieldMessages
        hint={hint}
        error={error}
        hintId={hintId}
        errorId={errorId}
      />
    </div>
  );
}

export function PhoneField(props: TextFieldProps) {
  return (
    <TextField
      {...props}
      type="tel"
      inputMode="tel"
      autoComplete={props.autoComplete ?? 'tel'}
    />
  );
}

export function CurrencyField({
  currency = 'KES',
  ...props
}: TextFieldProps & { currency?: string }) {
  return (
    <TextField
      {...props}
      type="number"
      inputMode="decimal"
      step={props.step ?? '0.01'}
      leadingAdornment={currency}
    />
  );
}

export function PasswordField({
  showRequirements = true,
  requirements = [
    {
      id: 'length',
      label: 'At least 8 characters',
      test: (value) => value.length >= 8,
    },
    {
      id: 'lowercase',
      label: 'A lowercase letter',
      test: (value) => /[a-z]/.test(value),
    },
    {
      id: 'uppercase',
      label: 'An uppercase letter',
      test: (value) => /[A-Z]/.test(value),
    },
    { id: 'number', label: 'A number', test: (value) => /\d/.test(value) },
  ],
  ...props
}: TextFieldProps & {
  showRequirements?: boolean;
  requirements?: readonly {
    id: string;
    label: string;
    test: (value: string) => boolean;
  }[];
}) {
  const {
    label,
    hint,
    error,
    required,
    disabled,
    readOnly,
    id,
    registration,
    className = '',
    onChange,
    autoComplete,
    ...inputProps
  } = props;
  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState('');
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const describedBy = hint ? `${fieldId}-hint` : undefined;

  return (
    <div className="mb-3">
      <label className="form-label" htmlFor={fieldId}>
        {label}
        {required && (
          <>
            <span aria-hidden="true"> *</span>
            <span className="visually-hidden"> (required)</span>
          </>
        )}
      </label>
      <div className="input-group">
        <input
          {...registration}
          {...inputProps}
          id={fieldId}
          type={visible ? 'text' : 'password'}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          autoComplete={autoComplete ?? 'new-password'}
          aria-invalid={Boolean(error)}
          aria-describedby={
            [describedBy, error ? `${fieldId}-error` : undefined]
              .filter(Boolean)
              .join(' ') || undefined
          }
          className={`form-control${error ? ' is-invalid' : ''}${className ? ` ${className}` : ''}`}
          onChange={(event) => {
            setValue(event.currentTarget.value);
            onChange?.(event);
            registration?.onChange(event);
          }}
        />
        <button
          className="btn btn-outline-secondary"
          type="button"
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-controls={fieldId}
          aria-pressed={visible}
          disabled={disabled}
          onClick={() => setVisible((previous) => !previous)}
        >
          <i
            className={`bi ${visible ? 'bi-eye-slash' : 'bi-eye'}`}
            aria-hidden="true"
          />
        </button>
      </div>
      <FieldMessages
        hint={hint}
        error={error}
        hintId={`${fieldId}-hint`}
        errorId={`${fieldId}-error`}
      />
      {showRequirements && requirements.length > 0 && (
        <ul
          className="password-requirements small mt-2 mb-0"
          aria-label="Password requirements"
        >
          {requirements.map((requirement) => (
            <li
              key={requirement.id}
              className={
                value && requirement.test(value)
                  ? 'text-success'
                  : 'text-secondary'
              }
            >
              <span>
                {value && requirement.test(value) ? 'Met: ' : 'Not yet: '}
              </span>
              {requirement.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export function SelectField({
  label,
  options,
  hint,
  error,
  required,
  registration,
  id,
  disabled,
  placeholder,
  readOnly,
}: FieldBaseProps & {
  options: readonly SelectOption[];
  placeholder?: string;
}) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  return (
    <div className="mb-3">
      <label className="form-label" htmlFor={fieldId}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
        {required && <span className="visually-hidden"> (required)</span>}
      </label>
      <select
        {...registration}
        id={fieldId}
        required={required}
        disabled={disabled || readOnly}
        aria-readonly={readOnly || undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={
          [hint && !error ? hintId : undefined, error ? errorId : undefined]
            .filter(Boolean)
            .join(' ') || undefined
        }
        className={`form-select${error ? ' is-invalid' : ''}`}
      >
        {placeholder !== undefined && (
          <option value="" disabled={required}>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
      <FieldMessages
        hint={hint}
        error={error}
        hintId={hintId}
        errorId={errorId}
      />
    </div>
  );
}

export function SearchableSelectField({
  label,
  options,
  value,
  onChange,
  hint,
  error,
  required,
  disabled,
  readOnly,
  placeholder = 'Choose an option',
  registration,
}: FieldBaseProps & {
  options: readonly SelectOption[];
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
}) {
  const generatedId = useId();
  const fieldId = generatedId;
  const listId = `${fieldId}-options`;
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [internalValue, setInternalValue] = useState('');
  const selectedValue = value ?? internalValue;
  const selected = options.find((option) => option.value === selectedValue);
  const matchingOptions = options.filter((option) =>
    option.label.toLocaleLowerCase().includes(query.toLocaleLowerCase()),
  );
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;

  function getNextEnabledIndex(currentIndex: number, step: number) {
    if (matchingOptions.length === 0) return -1;
    const startIndex = currentIndex < 0 ? (step > 0 ? -1 : 0) : currentIndex;
    for (let offset = 1; offset <= matchingOptions.length; offset += 1) {
      const index =
        (startIndex + step * offset + matchingOptions.length) %
        matchingOptions.length;
      if (!matchingOptions[index]?.disabled) return index;
    }
    return -1;
  }

  function choose(option: SelectOption | undefined) {
    if (!option || option.disabled) return;
    onChange?.(option.value);
    if (value === undefined) setInternalValue(option.value);
    registration?.onChange({
      target: { name: registration.name, value: option.value },
      type: 'change',
    });
    setQuery(option.label);
    setOpen(false);
  }

  return (
    <div className="mb-3 position-relative">
      <label className="form-label" htmlFor={fieldId}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
        {required && <span className="visually-hidden"> (required)</span>}
      </label>
      <input
        ref={registration?.ref}
        id={fieldId}
        name={registration?.name}
        className={`form-control${error ? ' is-invalid' : ''}`}
        role="combobox"
        autoComplete="off"
        value={open ? query : (selected?.label ?? query)}
        placeholder={placeholder}
        disabled={disabled || readOnly}
        aria-readonly={readOnly || undefined}
        required={required}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={
          open && matchingOptions[activeIndex]
            ? `${listId}-${activeIndex}`
            : undefined
        }
        aria-describedby={
          [hint && !error ? hintId : undefined, error ? errorId : undefined]
            .filter(Boolean)
            .join(' ') || undefined
        }
        onFocus={() => {
          setQuery('');
          setActiveIndex(-1);
          setOpen(true);
        }}
        onBlur={(event) => {
          registration?.onBlur(event);
          window.setTimeout(() => setOpen(false), 100);
        }}
        onChange={(event) => {
          setQuery(event.currentTarget.value);
          setActiveIndex(-1);
          setOpen(true);
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' && matchingOptions.length) {
            event.preventDefault();
            setActiveIndex((index) => getNextEnabledIndex(index, 1));
          } else if (event.key === 'ArrowUp' && matchingOptions.length) {
            event.preventDefault();
            setActiveIndex((index) => getNextEnabledIndex(index, -1));
          } else if (event.key === 'Enter' && open) {
            event.preventDefault();
            choose(matchingOptions[activeIndex]);
          } else if (event.key === 'Escape') {
            setOpen(false);
          }
        }}
      />
      {open && (
        <ul
          className="list-group sl-select-options"
          id={listId}
          role="listbox"
          aria-label={`${label} options`}
        >
          {matchingOptions.length ? (
            matchingOptions.map((option, index) => (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                className="list-group-item p-0"
                role="option"
                aria-selected={activeIndex === index}
                aria-disabled={option.disabled || undefined}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  if (!option.disabled) choose(option);
                }}
              >
                <span className="d-block p-2">{option.label}</span>
              </li>
            ))
          ) : (
            <li className="list-group-item text-secondary" role="status">
              No options found.
            </li>
          )}
        </ul>
      )}
      <FieldMessages
        hint={hint}
        error={error}
        hintId={hintId}
        errorId={errorId}
      />
    </div>
  );
}

export function TextareaField({
  label,
  hint,
  error,
  required,
  registration,
  id,
  disabled,
  readOnly,
  rows = 4,
  maxLength,
}: FieldBaseProps & { rows?: number; maxLength?: number }) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  return (
    <div className="mb-3">
      <label className="form-label" htmlFor={fieldId}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
        {required && <span className="visually-hidden"> (required)</span>}
      </label>
      <textarea
        {...registration}
        id={fieldId}
        rows={rows}
        maxLength={maxLength}
        required={required}
        disabled={disabled}
        aria-readonly={readOnly || undefined}
        readOnly={readOnly}
        aria-invalid={Boolean(error)}
        aria-describedby={
          [hint && !error ? hintId : undefined, error ? errorId : undefined]
            .filter(Boolean)
            .join(' ') || undefined
        }
        className={`form-control${error ? ' is-invalid' : ''}`}
      />
      <FieldMessages
        hint={hint}
        error={error}
        hintId={hintId}
        errorId={errorId}
      />
    </div>
  );
}

export function CheckboxField({
  label,
  hint,
  error,
  required,
  registration,
  id,
  disabled,
  readOnly,
}: FieldBaseProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  return (
    <div className="form-check mb-3">
      <input
        {...registration}
        id={fieldId}
        type="checkbox"
        required={required}
        disabled={disabled || readOnly}
        aria-readonly={readOnly || undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined
        }
        className={`form-check-input${error ? ' is-invalid' : ''}`}
      />
      <label className="form-check-label" htmlFor={fieldId}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
        {required && <span className="visually-hidden"> (required)</span>}
      </label>
      <FieldMessages
        hint={hint}
        error={error}
        hintId={`${fieldId}-hint`}
        errorId={`${fieldId}-error`}
      />
    </div>
  );
}

export function SwitchField({
  label,
  hint,
  error,
  required,
  registration,
  id,
  disabled,
  readOnly,
}: FieldBaseProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  return (
    <div className="form-check form-switch mb-3">
      <input
        {...registration}
        id={fieldId}
        type="checkbox"
        required={required}
        disabled={disabled || readOnly}
        aria-readonly={readOnly || undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined
        }
        className={`form-check-input${error ? ' is-invalid' : ''}`}
      />
      <label className="form-check-label" htmlFor={fieldId}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
        {required && <span className="visually-hidden"> (required)</span>}
      </label>
      <FieldMessages
        hint={hint}
        error={error}
        hintId={`${fieldId}-hint`}
        errorId={`${fieldId}-error`}
      />
    </div>
  );
}

export function RadioGroupField({
  label,
  options,
  name,
  value,
  onChange,
  disabled,
  registration,
  required,
  readOnly,
}: {
  label: string;
  name: string;
  value?: string;
  options: readonly SelectOption[];
  disabled?: boolean;
  onChange?: (value: string) => void;
  registration?: UseFormRegisterReturn;
  required?: boolean;
  readOnly?: boolean;
}) {
  const id = useId();
  return (
    <fieldset
      className="mb-3"
      disabled={disabled || readOnly}
      aria-required={required}
      aria-readonly={readOnly || undefined}
    >
      <legend className="form-label">{label}</legend>
      {required && <span className="visually-hidden">Selection required</span>}
      {options.map((option) => {
        const optionId = `${id}-${option.value}`;
        return (
          <div className="form-check" key={option.value}>
            <input
              className="form-check-input"
              type="radio"
              id={optionId}
              name={name}
              value={option.value}
              checked={value === undefined ? undefined : value === option.value}
              disabled={option.disabled}
              onChange={(event) => {
                onChange?.(option.value);
                registration?.onChange(event);
              }}
              onBlur={registration?.onBlur}
              ref={option === options[0] ? registration?.ref : undefined}
            />
            <label className="form-check-label" htmlFor={optionId}>
              {option.label}
            </label>
          </div>
        );
      })}
    </fieldset>
  );
}

export type FormRegistration = UseFormRegisterReturn;
