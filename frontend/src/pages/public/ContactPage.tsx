import { useState } from 'react';
import { z } from 'zod';
import { useValidatedForm } from '@/validation/useValidatedForm';
import { TextField } from '@/components/forms/fields';
import { Button } from '@/components/ui/Button';
import { InlineAlert } from '@/components/feedback/Feedback';

const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name.').max(100),
  email: z.string().trim().email('Enter a valid email address.'),
  telephone: z.string().trim().max(30).optional(),
  category: z.string().trim().min(1, 'Select an inquiry category.'),
  subject: z.string().trim().min(3, 'Enter a subject.').max(150),
  message: z.string().trim().min(10, 'Enter at least 10 characters.').max(2000),
  privacyAccepted: z
    .boolean()
    .refine((value) => value, 'Acknowledge the privacy notice.'),
});

export function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const form = useValidatedForm(contactSchema, {
    defaultValues: {
      fullName: '',
      email: '',
      telephone: '',
      category: '',
      subject: '',
      message: '',
      privacyAccepted: false,
    },
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  async function submit() {
    if (submitting) return;
    setSubmitting(true);
    setSubmitted(false);
    await Promise.resolve();
    setSubmitting(false);
  }

  return (
    <div className="container public-page">
      <header className="public-page-header">
        <p className="page-eyebrow mb-2">Contact SokoLink</p>
        <h1 className="display-heading mb-3">How can we help?</h1>
        <p className="lead text-secondary mb-0">
          This form identifies what you need help with. It is not submitted
          until a verified support service is configured.
        </p>
      </header>
      <div className="contact-grid">
        <aside className="public-information-card">
          <h2 className="h5">Support status</h2>
          <p>
            No verified support email, telephone number or submission endpoint
            is currently configured in this frontend.
          </p>
          <p className="mb-0">
            Do not send passwords, payment PINs or verification codes.
          </p>
        </aside>
        <div>
          <InlineAlert tone="warning">
            Contact submission is currently unavailable. No message will leave
            this browser.
          </InlineAlert>
          {submitted && (
            <InlineAlert tone="success">
              This placeholder state should not appear without a real service.
            </InlineAlert>
          )}
          <form noValidate onSubmit={handleSubmit(submit)}>
            <div className="row g-3">
              <div className="col-md-6">
                <TextField
                  label="Full name"
                  required
                  registration={register('fullName')}
                  error={errors.fullName?.message}
                  autoComplete="name"
                />
              </div>
              <div className="col-md-6">
                <TextField
                  label="Email address"
                  type="email"
                  required
                  registration={register('email')}
                  error={errors.email?.message}
                  autoComplete="email"
                />
              </div>
              <div className="col-md-6">
                <TextField
                  label="Telephone (optional)"
                  type="tel"
                  registration={register('telephone')}
                  error={errors.telephone?.message}
                  autoComplete="tel"
                />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="contact-category">
                  Inquiry category *
                </label>
                <select
                  id="contact-category"
                  className={`form-select${errors.category ? ' is-invalid' : ''}`}
                  {...register('category')}
                >
                  <option value="">Select a category</option>
                  {[
                    'General inquiry',
                    'Account assistance',
                    'Order support',
                    'Payment assistance',
                    'Delivery assistance',
                    'Vendor inquiry',
                    'Rider inquiry',
                    'Partnership',
                    'Technical issue',
                    'Complaint',
                    'Other',
                  ].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
                {errors.category && (
                  <div className="invalid-feedback d-block">
                    {errors.category.message}
                  </div>
                )}
              </div>
              <div className="col-12">
                <TextField
                  label="Subject"
                  required
                  registration={register('subject')}
                  error={errors.subject?.message}
                />
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="contact-message">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  className={`form-control${errors.message ? ' is-invalid' : ''}`}
                  rows={6}
                  maxLength={2000}
                  {...register('message')}
                />
                {errors.message && (
                  <div className="invalid-feedback d-block">
                    {errors.message.message}
                  </div>
                )}
              </div>
              <div className="col-12">
                <div className="form-check">
                  <input
                    id="contact-privacy"
                    className="form-check-input"
                    type="checkbox"
                    {...register('privacyAccepted')}
                  />
                  <label className="form-check-label" htmlFor="contact-privacy">
                    I acknowledge the privacy notice.
                  </label>
                </div>
                {errors.privacyAccepted && (
                  <div className="invalid-feedback d-block">
                    {errors.privacyAccepted.message}
                  </div>
                )}
              </div>
            </div>
            <Button
              type="button"
              className="mt-3"
              disabled
              isLoading={submitting || isSubmitting}
              loadingLabel="Submitting"
            >
              Submission unavailable
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
