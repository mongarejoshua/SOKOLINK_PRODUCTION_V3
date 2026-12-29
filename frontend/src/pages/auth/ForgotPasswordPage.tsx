import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { authService } from '@/features/authentication/service';
import { passwordRecoverySchema } from '@/features/authentication/schemas';
import { useValidatedForm } from '@/validation/useValidatedForm';
import { TextField } from '@/components/forms/fields';
import { Button } from '@/components/ui/Button';
import { InlineAlert } from '@/components/feedback/Feedback';

export function ForgotPasswordPage() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const location = useLocation();
  const form = useValidatedForm(passwordRecoverySchema, {
    defaultValues: { email: '' },
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  async function submit(values: { email: string }) {
    if (submitting) return;
    setSubmitting(true);
    setError('');
    setSubmitted(false);
    const portalState = location.state as {
      portal?: 'customer' | 'vendor' | 'rider' | 'admin';
    } | null;
    const result = await authService.recoverPassword({
      email: values.email,
      portal: portalState?.portal ?? 'customer',
    });
    setSubmitting(false);
    if (!result.ok) setError(result.error.message);
    else setSubmitted(true);
  }

  return (
    <div className="auth-card">
      <header className="auth-card-header">
        <p className="page-eyebrow mb-2">Account recovery</p>
        <h1 className="page-title">Forgot password</h1>
        <p className="text-secondary mb-0">
          Enter the email address associated with your account.
        </p>
      </header>
      {error && <InlineAlert tone="danger">{error}</InlineAlert>}
      {submitted && (
        <InlineAlert tone="success">
          If a real provider accepts this request, follow only the instructions
          returned through that provider.
        </InlineAlert>
      )}
      <form noValidate onSubmit={handleSubmit(submit)}>
        <TextField
          label="Email address"
          type="email"
          required
          autoComplete="email"
          registration={register('email')}
          error={errors.email?.message}
        />
        <Button
          type="submit"
          className="w-100"
          isLoading={submitting || isSubmitting}
          loadingLabel="Submitting"
        >
          Send recovery instructions
        </Button>
      </form>
      <p className="text-center mt-4 mb-0">
        <Link to="/customer/login">Return to customer sign in</Link>
      </p>
    </div>
  );
}
