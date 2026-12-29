import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application rendering error', error, info.componentStack);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="container py-5" role="alert">
          <h1 className="h3">Something went wrong</h1>
          <p className="mb-0">
            This page could not be loaded. Return to SokoLink or refresh to try
            again.
          </p>
          <a className="btn btn-primary mt-3" href="/">
            Return to SokoLink
          </a>
        </main>
      );
    }

    return this.props.children;
  }
}
