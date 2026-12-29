import { useId, type ReactNode } from 'react';

export type FeedbackTone = 'success' | 'danger' | 'warning' | 'info';

const toneIcons: Record<FeedbackTone, string> = {
  success: 'bi-check-circle',
  danger: 'bi-exclamation-triangle',
  warning: 'bi-exclamation-circle',
  info: 'bi-info-circle',
};

export function InlineAlert({
  tone,
  title,
  children,
  onDismiss,
}: {
  tone: FeedbackTone;
  title?: string;
  children: ReactNode;
  onDismiss?: () => void;
}) {
  return (
    <div
      className={`alert alert-${tone === 'danger' ? 'danger' : tone} d-flex gap-3 align-items-start`}
      role={tone === 'danger' ? 'alert' : 'status'}
    >
      <i className={`bi ${toneIcons[tone]} mt-1`} aria-hidden="true" />
      <div className="flex-grow-1">
        {title && <div className="fw-semibold">{title}</div>}
        {children}
      </div>
      {onDismiss && (
        <button
          type="button"
          className="btn-close"
          aria-label="Dismiss message"
          onClick={onDismiss}
        />
      )}
    </div>
  );
}

export function LoadingSpinner({
  label = 'Loading',
  size = 'md',
}: {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  return (
    <span className="d-inline-flex align-items-center gap-2" role="status">
      <span
        className={`spinner-border${size === 'sm' ? ' spinner-border-sm' : ''}${size === 'lg' ? ' sl-spinner-lg' : ''}`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}

export function SkeletonCard() {
  return (
    <div
      className="card sl-skeleton-card"
      role="status"
      aria-label="Loading card"
    >
      <div className="card-body" aria-hidden="true">
        <span className="placeholder col-5 mb-3" />
        <span className="placeholder col-9 mb-2" />
        <span className="placeholder col-7" />
      </div>
    </div>
  );
}

export function SkeletonForm({ fields = 3 }: { fields?: number }) {
  return (
    <div className="sl-skeleton-form" role="status" aria-label="Loading form">
      <div aria-hidden="true">
        {Array.from({ length: Math.max(0, fields) }, (_, index) => (
          <div className="mb-3" key={index}>
            <span className="placeholder col-3 mb-2" />
            <span className="placeholder col-12 sl-skeleton-control" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  icon = 'bi-inbox',
  action,
}: {
  title: string;
  description: string;
  icon?: string;
  action?: ReactNode;
}) {
  const titleId = useId();
  return (
    <section className="empty-state" aria-labelledby={titleId}>
      <i className={`bi ${icon} empty-state-icon`} aria-hidden="true" />
      <h2 className="h5" id={titleId}>
        {title}
      </h2>
      <p className="text-secondary mb-0">{description}</p>
      {action && <div className="mt-3">{action}</div>}
    </section>
  );
}

export function ErrorState({
  title = 'Something went wrong',
  description,
  onRetry,
}: {
  title?: string;
  description: string;
  onRetry?: () => void;
}) {
  return (
    <section className="alert alert-danger" role="alert">
      <h2 className="h5">{title}</h2>
      <p>{description}</p>
      {onRetry && (
        <button
          type="button"
          className="btn btn-outline-danger"
          onClick={onRetry}
        >
          Retry
        </button>
      )}
    </section>
  );
}
