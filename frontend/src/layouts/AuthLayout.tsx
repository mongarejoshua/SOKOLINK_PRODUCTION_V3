import { Outlet } from 'react-router-dom';
import { PageContainer } from '@/components/common/PageContainer';

export function AuthLayout() {
  return (
    <div className="auth-layout">
      <PageContainer className="auth-page-container">
        <Outlet />
      </PageContainer>
    </div>
  );
}
