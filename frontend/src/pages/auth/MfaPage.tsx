import { useState } from 'react';
import { Link } from 'react-router-dom';
import { verificationCodeSchema } from '@/features/authentication/schemas';
import { authService } from '@/features/authentication/service';
import { useValidatedForm } from '@/validation/useValidatedForm';
import { TextField } from '@/components/forms/fields';
import { Button } from '@/components/ui/Button';
import { InlineAlert } from '@/components/feedback/Feedback';

export function MfaPage() {
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const form = useValidatedForm(verificationCodeSchema, {
    defaultValues: { code: '' },
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  async function submit(values: { code: string }) {
    if (submitting) return;
    setSubmitting(true);
    setError('');
    const challenge = await authService.challengeMfa();
    if (challenge.ok) {
      await authService.verifyMfa(challenge.data.challengeId, values.code);
    }
    setSubmitting(false);
    setError(
      'Multi-factor authentication is unavailable until a real provider challenge is configured.',
    );
  }

  return (
    <div className="auth-card">
      <header className="auth-card-header">
        <p className="page-eyebrow mb-2">Additional verification</p>
        <h1 className="page-title">Multi-factor authentication</h1>
      </header>
      {error && <InlineAlert tone="danger">{error}</InlineAlert>}
      <form noValidate onSubmit={handleSubmit(submit)}>
        <TextField
          label="Verification code"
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
          loadingLabel="Verifying"
        >
          Verify
        </Button>
      </form>
      <p className="text-center mt-4 mb-0">
        <Link to="/admin/login">Return to administrator sign in</Link>
      </p>
    </div>
  );
}
