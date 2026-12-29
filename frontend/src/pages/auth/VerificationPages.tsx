import { useState } from 'react';
import { Link } from 'react-router-dom';
import { verificationCodeSchema } from '@/features/authentication/schemas';
import { authService } from '@/features/authentication/service';
import { useValidatedForm } from '@/validation/useValidatedForm';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/forms/fields';
import { InlineAlert } from '@/components/feedback/Feedback';

export function VerifyEmailPage() {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function resend() {
    if (submitting) return;
    setSubmitting(true);
    setMessage('');
    setError('');
    const result = await authService.sendEmailVerification({
      destination: '',
      portal: 'customer',
    });
    setSubmitting(false);
    if (!result.ok) setError(result.error.message);
    else setMessage('The provider confirmed the verification request.');
  }

  return (
    <div className="auth-card">
      <header className="auth-card-header">
        <p className="page-eyebrow mb-2">Account verification</p>
        <h1 className="page-title">Verify email</h1>
      </header>
      {error && <InlineAlert tone="danger">{error}</InlineAlert>}
      {message && <InlineAlert tone="success">{message}</InlineAlert>}
      <p>
        Complete verification only through the link or instructions returned by
        the real authentication provider.
      </p>
      <Button
        variant="outline"
        className="w-100"
        onClick={resend}
        isLoading={submitting}
        loadingLabel="Resending"
      >
        Resend verification
      </Button>
      <p className="text-center mt-4 mb-0">
        <Link to="/customer/login">Return to sign in</Link>
      </p>
    </div>
  );
}

export function VerifyPhonePage() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const form = useValidatedForm(verificationCodeSchema, {
    defaultValues: { code: '' },
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  async function submit() {
    if (submitting) return;
    setSubmitting(true);
    setError('');
    await authService.sendPhoneVerification({
      destination: '',
      portal: 'customer',
    });
    setSubmitting(false);
    setError(
      'Phone verification is unavailable until a real provider is configured.',
    );
  }

  return (
    <div className="auth-card">
      <header className="auth-card-header">
        <p className="page-eyebrow mb-2">Account verification</p>
        <h1 className="page-title">Verify phone</h1>
      </header>
      {error && <InlineAlert tone="danger">{error}</InlineAlert>}
      <p>Phone verification codes are not generated or checked locally.</p>
      <form noValidate onSubmit={handleSubmit(submit)}>
        <TextField
          label="One-time verification code"
          required
          inputMode="numeric"
          autoComplete="one-time-code"
          registration={register('code')}
          error={errors.code?.message}
        />
        <Button
          type="submit"
          className="w-100"
          isLoading={submitting || isSubmitting}
          loadingLabel="Checking"
        >
          Verify code
        </Button>
      </form>
      <p className="text-center mt-4 mb-0">
        <Link to="/customer/login">Return to sign in</Link>
      </p>
    </div>
  );
}
