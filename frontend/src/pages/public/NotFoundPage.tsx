import { Link } from 'react-router-dom';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { routePaths } from '@/routes/routePaths';

export function NotFoundPage() {
  return (
    <PageContainer className="not-found-page">
      <PageHeader
        eyebrow="404"
        title="Page not found"
        description="This address does not match a SokoLink page."
      />
      <Link className="btn btn-primary" to={routePaths.home}>
        Return home
      </Link>
    </PageContainer>
  );
}
