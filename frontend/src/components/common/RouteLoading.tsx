interface RouteLoadingProps {
  label?: string;
}

export function RouteLoading({ label = 'Loading page' }: RouteLoadingProps) {
  return (
    <div
      className="route-loading container py-5"
      role="status"
      aria-live="polite"
    >
      <span className="spinner-border spinner-border-sm" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
