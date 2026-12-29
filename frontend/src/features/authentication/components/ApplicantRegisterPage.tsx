import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { z } from 'zod';
import { applicantRegistrationSchema } from '@/features/authentication/schemas';
import { authService } from '@/features/authentication/service';
import { normalizeKenyanPhone } from '@/utils/kenyanPhone';
import { useValidatedForm } from '@/validation/useValidatedForm';
import { Button } from '@/components/ui/Button';
import {
  CheckboxField,
  PasswordField,
  PhoneField,
  SelectField,
  TextField,
} from '@/components/forms/fields';
import { InlineAlert } from '@/components/feedback/Feedback';
import { vehicleTypes } from '@/features/logistics/data/vehicleTypes';

type ApplicantValues = z.infer<typeof applicantRegistrationSchema>;

const portalCopy: Record<
  'vendor' | 'rider',
  { title: string; description: string }
> = {
  vendor: {
    title: 'Apply to become a vendor',
    description:
      'Create or connect a SokoLink account, then submit a vendor application for review.',
  },
  rider: {
    title: 'Apply to become a rider',
    description:
      'Create or connect a SokoLink account, then complete rider verification and review.',
  },
};

export function ApplicantRegisterPage({
  portal,
}: {
  portal: 'vendor' | 'rider';
}) {
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const copy = portalCopy[portal];
  const form = useValidatedForm(applicantRegistrationSchema, {
    defaultValues: {
      existingAccount: false,
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      termsAccepted: false,
      vehicleTypeId: '',
    },
  });
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;
  const existingAccount = watch('existingAccount') ?? false;

  async function submit(values: ApplicantValues) {
    if (submitting) return;
    setSubmitting(true);
    setFormError('');
    const phone = normalizeKenyanPhone(values.phone);
    if (!phone) {
      setFormError('Enter a valid Kenyan mobile number.');
      setSubmitting(false);
      return;
    }
    const result =
      portal === 'vendor'
        ? await authService.registerVendor({
            firstName: values.firstName,
            lastName: values.lastName,
            email: values.email,
            phone,
            password: values.password ?? '',
            termsAccepted: values.termsAccepted,
            privacyAccepted: true,
            businessName: '',
            businessType: '',
            existingAccount: values.existingAccount,
          })
        : await authService.registerRider({
            firstName: values.firstName,
            lastName: values.lastName,
            email: values.email,
            phone,
            password: values.password ?? '',
            termsAccepted: values.termsAccepted,
            privacyAccepted: true,
            deliveryCategory:
              vehicleTypes.find(
                (vehicle) => vehicle.id === values.vehicleTypeId,
              )?.nameEn === 'Bicycle'
                ? 'bicycle'
                : vehicleTypes.find(
                      (vehicle) => vehicle.id === values.vehicleTypeId,
                    )?.nameEn === 'Car'
                  ? 'car'
                  : vehicleTypes.find(
                        (vehicle) => vehicle.id === values.vehicleTypeId,
                      )?.nameEn === 'Van'
                    ? 'van'
                    : vehicleTypes.find(
                          (vehicle) => vehicle.id === values.vehicleTypeId,
                        )?.nameEn === 'Pickup'
                      ? 'pickup'
                      : vehicleTypes.find(
                            (vehicle) => vehicle.id === values.vehicleTypeId,
                          )?.nameEn === 'Other approved vehicle'
                        ? 'other'
                        : 'motorcycle',
            existingAccount: values.existingAccount,
          });
    setSubmitting(false);
    if (!result.ok) setFormError(result.error.message);
  }

  return (
    <div className="auth-card auth-card--wide">
      <header className="auth-card-header">
        <p className="page-eyebrow mb-2">
          {portal.charAt(0).toUpperCase() + portal.slice(1)} application
        </p>
        <h1 className="page-title">{copy.title}</h1>
        <p className="text-secondary mb-0">{copy.description}</p>
      </header>
      <InlineAlert tone="warning">
        Applications require later identity and operational verification. No
        vendor or rider access is granted by this entry form.
      </InlineAlert>
      {formError && <InlineAlert tone="danger">{formError}</InlineAlert>}
      <form noValidate onSubmit={handleSubmit(submit)}>
        <CheckboxField
          label="I already have a SokoLink account"
          registration={register('existingAccount')}
        />
        {!existingAccount && (
          <div className="row g-3">
            <div className="col-md-6">
              <TextField
                label="First name"
                required
                registration={register('firstName')}
                error={errors.firstName?.message}
                autoComplete="given-name"
              />
            </div>
            <div className="col-md-6">
              <TextField
                label="Last name"
                required
                registration={register('lastName')}
                error={errors.lastName?.message}
                autoComplete="family-name"
              />
            </div>
          </div>
        )}
        {existingAccount && (
          <InlineAlert tone="info">
            Sign in with your existing account; do not create another identity
            using the same email.
          </InlineAlert>
        )}
        <TextField
          label="Email address"
          type="email"
          required
          registration={register('email')}
          error={errors.email?.message}
          autoComplete="email"
        />
        <PhoneField
          label="Kenyan mobile number"
          required
          registration={register('phone')}
          error={errors.phone?.message}
        />
        {portal === 'vendor' && (
          <div className="row g-3">
            <div className="col-md-6">
              <TextField label="Business or trading name" required />
            </div>
            <div className="col-md-6">
              <TextField label="Business type" required />
            </div>
          </div>
        )}
        {portal === 'rider' && (
          <SelectField
            label="Delivery or vehicle category"
            required
            options={vehicleTypes.map((vehicle) => ({
              value: vehicle.id,
              label: vehicle.nameEn,
            }))}
            registration={register('vehicleTypeId')}
            error={errors.vehicleTypeId?.message}
          />
        )}
        {!existingAccount && (
          <>
            <PasswordField
              label="Password"
              required
              registration={register('password')}
              error={errors.password?.message}
              autoComplete="new-password"
            />
            <PasswordField
              label="Confirm password"
              required
              registration={register('confirmPassword')}
              error={errors.confirmPassword?.message}
              autoComplete="new-password"
            />
          </>
        )}
        <CheckboxField
          label="I accept the applicable Terms and Conditions"
          required
          registration={register('termsAccepted')}
          error={errors.termsAccepted?.message}
        />
        <Button
          type="submit"
          className="w-100"
          isLoading={submitting || isSubmitting}
          loadingLabel="Preparing application"
        >
          Continue application
        </Button>
      </form>
      <p className="text-center mt-4 mb-0">
        Already a {portal}? <Link to={`/${portal}/login`}>Sign in</Link>
      </p>
    </div>
  );
}
