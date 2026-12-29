import { useState } from 'react';
import { CountySelect } from './CountySelect';
import { TownSelect } from './TownSelect';
import { NeighbourhoodSelect } from './NeighbourhoodSelect';
import type { Address } from '@/features/geography/types';
import { normalizeKenyanPhone } from '@/utils/kenyanPhone';

interface AddressFormProps {
  value?: Partial<Address>;
  onChange: (value: Partial<Address>) => void;
  purpose?: 'delivery' | 'business' | 'rider';
}

export function AddressForm({
  value = {},
  onChange,
  purpose = 'delivery',
}: AddressFormProps) {
  const [phoneError, setPhoneError] = useState('');
  function update(patch: Partial<Address>) {
    onChange({ ...value, ...patch });
  }
  return (
    <fieldset>
      <legend className="form-label">Address details</legend>
      <CountySelect
        value={value.countyId}
        required={purpose === 'delivery'}
        onChange={(countyId) =>
          update({
            countyId,
            townId: '',
            neighbourhoodId: undefined,
            manualNeighbourhood: undefined,
          })
        }
      />
      <TownSelect
        countyId={value.countyId}
        value={value.townId}
        required={purpose === 'delivery'}
        allowManualEntry
        onChange={(townId) =>
          update({
            townId,
            neighbourhoodId: undefined,
            manualNeighbourhood: undefined,
          })
        }
        onManualEntryChange={(manualTown) =>
          update({ townId: 'manual', manualNeighbourhood: manualTown })
        }
      />
      {value.townId !== 'manual' && (
        <NeighbourhoodSelect
          townId={value.townId}
          value={value.neighbourhoodId}
          onChange={(neighbourhoodId) =>
            update({
              neighbourhoodId:
                neighbourhoodId === 'manual' ? undefined : neighbourhoodId,
            })
          }
          onManualEntryChange={(manualNeighbourhood) =>
            update({ neighbourhoodId: 'manual', manualNeighbourhood })
          }
        />
      )}
      {value.townId === 'manual' && (
        <input
          className="form-control mb-3"
          type="text"
          aria-label="Manual estate, village or neighbourhood"
          placeholder="Estate, village or area (optional)"
          value={value.manualNeighbourhood ?? ''}
          onChange={(event) =>
            update({ manualNeighbourhood: event.currentTarget.value })
          }
        />
      )}
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label" htmlFor="address-street">
            Street or road
          </label>
          <input
            id="address-street"
            className="form-control"
            value={value.street ?? ''}
            onChange={(event) => update({ street: event.currentTarget.value })}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label" htmlFor="address-building">
            Building name
          </label>
          <input
            id="address-building"
            className="form-control"
            value={value.buildingName ?? ''}
            onChange={(event) =>
              update({ buildingName: event.currentTarget.value })
            }
          />
        </div>
        <div className="col-md-6">
          <label className="form-label" htmlFor="address-house">
            House or apartment number
          </label>
          <input
            id="address-house"
            className="form-control"
            value={value.houseNumber ?? ''}
            onChange={(event) =>
              update({ houseNumber: event.currentTarget.value })
            }
          />
        </div>
        <div className="col-md-6">
          <label className="form-label" htmlFor="address-landmark">
            Nearby landmark
          </label>
          <input
            id="address-landmark"
            className="form-control"
            value={value.landmark ?? ''}
            onChange={(event) =>
              update({ landmark: event.currentTarget.value })
            }
          />
        </div>
        {purpose === 'delivery' && (
          <>
            <div className="col-md-6">
              <label className="form-label" htmlFor="address-recipient">
                Recipient name
              </label>
              <input
                id="address-recipient"
                className="form-control"
                value={value.recipientName ?? ''}
                onChange={(event) =>
                  update({ recipientName: event.currentTarget.value })
                }
              />
            </div>
            <div className="col-md-6">
              <label className="form-label" htmlFor="address-phone">
                Recipient telephone
              </label>
              <input
                id="address-phone"
                type="tel"
                className={`form-control${phoneError ? ' is-invalid' : ''}`}
                value={value.recipientTelephone ?? ''}
                onChange={(event) => {
                  const raw = event.currentTarget.value;
                  update({ recipientTelephone: raw });
                  setPhoneError(
                    raw && !normalizeKenyanPhone(raw)
                      ? 'Enter a valid Kenyan mobile number.'
                      : '',
                  );
                }}
              />
              {phoneError && (
                <div className="invalid-feedback d-block">{phoneError}</div>
              )}
            </div>
          </>
        )}
        <div className="col-12">
          <label className="form-label" htmlFor="address-instructions">
            Delivery instructions
          </label>
          <textarea
            id="address-instructions"
            className="form-control"
            rows={3}
            value={value.deliveryInstructions ?? ''}
            onChange={(event) =>
              update({ deliveryInstructions: event.currentTarget.value })
            }
          />
        </div>
        <div className="col-md-6">
          <label className="form-label" htmlFor="address-label">
            Address label
          </label>
          <select
            id="address-label"
            className="form-select"
            value={value.label ?? ''}
            onChange={(event) =>
              update({ label: event.currentTarget.value as Address['label'] })
            }
          >
            <option value="">Not specified</option>
            <option value="Home">Home</option>
            <option value="Work">Work</option>
            <option value="Business">Business</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
    </fieldset>
  );
}
