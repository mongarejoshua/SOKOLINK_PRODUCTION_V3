import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { z } from 'zod';
import { customerRegistrationSchema } from '@/features/authentication/schemas';
import { authService } from '@/features/authentication/service';
import { normalizeKenyanPhone } from '@/utils/kenyanPhone';
import { useValidatedForm } from '@/validation/useValidatedForm';
import { Button } from '@/components/ui/Button';
import {
  CheckboxField,
  PasswordField,
  PhoneField,
  TextField,
} from '@/components/forms/fields';
import { InlineAlert } from '@/components/feedback/Feedback';

export function CustomerRegisterPage() {
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [providerResult, setProviderResult] = useState('');
  const form = useValidatedForm(customerRegistrationSchema, {
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      termsAccepted: false,
      privacyAccepted: false,
      marketingConsent: false,
    },
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  async function submit(values: z.infer<typeof customerRegistrationSchema>) {
    if (submitting) return;
    setSubmitting(true);
    setFormError('');
    setProviderResult('');
    const phone = normalizeKenyanPhone(values.phone);
    if (!phone) {
      setFormError('Enter a valid Kenyan mobile number.');
      setSubmitting(false);
      return;
    }
    const result = await authService.registerCustomer({ ...values, phone });
    setSubmitting(false);
    setProviderResult(
      result.ok
        ? 'Your provider confirmed account creation. Check its verification instructions.'
        : '',
    );
    if (!result.ok) setFormError(result.error.message);
  }

  return (
    <div className="auth-card auth-card--wide">
      <header className="auth-card-header">
        <p className="page-eyebrow mb-2">Customer portal</p>
        <h1 className="page-title">Create customer account</h1>
        <p className="text-secondary mb-0">
          Create a single SokoLink identity. Customer accounts do not require
          administrator approval.
        </p>
      </header>
      <InlineAlert tone="warning">
        Terms and Privacy documents are pending publication. Registration is not
        represented as legally complete until those documents are available.
      </InlineAlert>
      {formError && <InlineAlert tone="danger">{formError}</InlineAlert>}
      {providerResult && (
        <InlineAlert tone="success">{providerResult}</InlineAlert>
      )}
      <form noValidate onSubmit={handleSubmit(submit)}>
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
        <CheckboxField
          label="I accept the Terms and Conditions"
          required
          registration={register('termsAccepted')}
          error={errors.termsAccepted?.message}
        />
        <CheckboxField
          label="I acknowledge the Privacy Policy"
          required
          registration={register('privacyAccepted')}
          error={errors.privacyAccepted?.message}
        />
        <CheckboxField
          label="Send me optional marketing updates"
          registration={register('marketingConsent')}
        />
        <Button
          type="submit"
          className="w-100"
          isLoading={submitting || isSubmitting}
          loadingLabel="Submitting"
        >
          Create customer account
        </Button>
      </form>
      <p className="text-center mt-4 mb-0">
        Already have an account? <Link to="/customer/login">Sign in</Link>
      </p>
    </div>
  );
}
