import { useState } from 'react';
import { Link } from 'react-router-dom';
import { passwordResetSchema } from '@/features/authentication/schemas';
import { authService } from '@/features/authentication/service';
import { useValidatedForm } from '@/validation/useValidatedForm';
import { PasswordField } from '@/components/forms/fields';
import { Button } from '@/components/ui/Button';
import { InlineAlert } from '@/components/feedback/Feedback';

export function ResetPasswordPage() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [updated, setUpdated] = useState(false);
  const form = useValidatedForm(passwordResetSchema, {
    defaultValues: { password: '', confirmPassword: '' },
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  async function submit(values: { password: string; confirmPassword: string }) {
    if (submitting) return;
    setSubmitting(true);
    setError('');
    setUpdated(false);
    const result = await authService.resetPassword({
      newPassword: values.password,
      recoveryToken:
        new URLSearchParams(window.location.search).get('token') ?? undefined,
    });
    setSubmitting(false);
    if (!result.ok) setError(result.error.message);
    else setUpdated(true);
  }

  return (
    <div className="auth-card">
      <header className="auth-card-header">
        <p className="page-eyebrow mb-2">Account recovery</p>
        <h1 className="page-title">Reset password</h1>
      </header>
      <InlineAlert tone="warning">
        Password changes require a valid provider-issued recovery context.
      </InlineAlert>
      {error && <InlineAlert tone="danger">{error}</InlineAlert>}
      {updated && (
        <InlineAlert tone="success">
          The authentication provider confirmed the password update.
        </InlineAlert>
      )}
      <form noValidate onSubmit={handleSubmit(submit)}>
        <PasswordField
          label="New password"
          required
          autoComplete="new-password"
          registration={register('password')}
          error={errors.password?.message}
        />
        <PasswordField
          label="Confirm new password"
          required
          autoComplete="new-password"
          registration={register('confirmPassword')}
          error={errors.confirmPassword?.message}
        />
        <Button
          type="submit"
          className="w-100"
          isLoading={submitting || isSubmitting}
          loadingLabel="Resetting"
        >
          Reset password
        </Button>
      </form>
      <p className="text-center mt-4 mb-0">
        <Link to="/customer/login">Return to sign in</Link>
      </p>
    </div>
  );
}
