import { useLocation } from 'react-router-dom';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { getRouteHandle } from '@/routes/routeMetadata';

export function PortalDestinationPage() {
  const { pathname } = useLocation();
  const handle = getRouteHandle(pathname);

  return (
    <PageContainer>
      <PageHeader
        eyebrow={handle.portal ? `${handle.portal} portal` : undefined}
        title={handle.pageTitle}
        description={handle.description}
      />
      <section className="empty-state" role="status">
        <i
          className={`bi ${handle.icon ?? 'bi-cone-striped'} empty-state-icon`}
          aria-hidden="true"
        />
        <h2 className="h5">Not available yet</h2>
        <p className="mb-0">
          This area is planned but has no working features or data at this
          stage.
        </p>
      </section>
    </PageContainer>
  );
}
