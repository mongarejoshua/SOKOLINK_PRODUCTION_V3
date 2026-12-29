import { Suspense } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { RouteLoading } from '@/components/common/RouteLoading';
import { authorizationService } from '@/routes/authorization';
import { AuthorizationProvider } from '@/routes/AuthorizationProvider';
import { BrowserRouter } from 'react-router-dom';
import { AppRouteSwitch } from '@/routes/AppRouteSwitch';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AuthorizationProvider state={authorizationService.getState()}>
          <BrowserRouter>
            <Suspense fallback={<RouteLoading />}>
              <AppRouteSwitch />
            </Suspense>
            <Toaster position="top-right" />
          </BrowserRouter>
        </AuthorizationProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
