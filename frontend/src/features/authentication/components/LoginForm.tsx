import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { PortalId } from '@/config/appConfig';
import { authService } from '@/features/authentication/service';
import { loginSchema } from '@/features/authentication/schemas';
import { isDestinationAllowedForPortal } from '@/features/authentication/redirect';
import { useValidatedForm } from '@/validation/useValidatedForm';
import { Button } from '@/components/ui/Button';
import { PasswordField, TextField } from '@/components/forms/fields';
import { InlineAlert } from '@/components/feedback/Feedback';

const portalCopy: Record<PortalId, { title: string; description: string }> = {
  customer: {
    title: 'Welcome back to SokoLink',
    description: 'Sign in to continue shopping or manage your account.',
  },
  vendor: {
    title: 'Manage your business',
    description: 'Sign in to review approved vendor access.',
  },
  rider: {
    title: 'Access your delivery account',
    description: 'Sign in to continue with your rider services.',
  },
  admin: {
    title: 'Administrator sign in',
    description: 'Use an approved administrator account.',
  },
};

export function LoginForm({ portal }: { portal: PortalId }) {
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const copy = portalCopy[portal];
  const form = useValidatedForm(loginSchema, {
    defaultValues: { identifier: '', password: '', rememberMe: false },
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  async function submit(values: {
    identifier: string;
    password: string;
    rememberMe: boolean;
  }) {
    if (submitting) return;
    setSubmitting(true);
    setFormError('');
    const returnTo =
      typeof location.state === 'object' &&
      location.state !== null &&
      'from' in location.state &&
      typeof location.state.from === 'string'
        ? location.state.from
        : null;
    const result = await authService.login({ ...values, portal });
    setSubmitting(false);
    if (!result.ok) {
      setFormError(result.error.message);
      return;
    }
    if (returnTo && isDestinationAllowedForPortal(returnTo, portal)) {
      navigate(returnTo, { replace: true });
      return;
    }
    navigate(portal === 'customer' ? '/customer' : `/${portal}`, {
      replace: true,
    });
  }

  return (
    <div className="auth-card">
      <header className="auth-card-header">
        <p className="page-eyebrow mb-2">
          {portal.charAt(0).toUpperCase() + portal.slice(1)} portal
        </p>
        <h1 className="page-title">{copy.title}</h1>
        <p className="text-secondary mb-0">{copy.description}</p>
      </header>
      {portal === 'admin' && (
        <InlineAlert tone="warning">
          Administrator access requires approved credentials and mandatory
          backend MFA. A password alone is not authorization.
        </InlineAlert>
      )}
      {formError && <InlineAlert tone="danger">{formError}</InlineAlert>}
      <form noValidate onSubmit={handleSubmit(submit)}>
        <TextField
          label={
            portal === 'admin'
              ? 'Administrator email address'
              : 'Email or Kenyan mobile number'
          }
          type="text"
          required
          autoComplete={portal === 'admin' ? 'username' : 'email'}
          registration={register('identifier')}
          error={errors.identifier?.message}
        />
        <PasswordField
          label="Password"
          required
          showRequirements={false}
          autoComplete="current-password"
          registration={register('password')}
          error={errors.password?.message}
        />
        {portal !== 'admin' && (
          <div className="form-check mb-3">
            <input
              className="form-check-input"
              type="checkbox"
              id={`${portal}-remember`}
              {...register('rememberMe')}
            />
            <label className="form-check-label" htmlFor={`${portal}-remember`}>
              Remember me
            </label>
          </div>
        )}
        <Link className="d-block mb-3" to="/auth/forgot-password">
          Forgot password?
        </Link>
        <Button
          type="submit"
          variant="primary"
          className="w-100"
          isLoading={submitting || isSubmitting}
          loadingLabel="Signing in"
        >
          Sign in
        </Button>
      </form>
      {portal !== 'admin' && (
        <p className="text-center mt-4 mb-0">
          {portal === 'customer' ? 'New to SokoLink?' : 'Want to apply?'}{' '}
          <Link to={`/${portal}/register`}>
            {portal === 'customer'
              ? 'Create a customer account'
              : portal === 'vendor'
                ? 'Apply to become a vendor'
                : 'Apply to become a rider'}
          </Link>
        </p>
      )}
    </div>
  );
}
