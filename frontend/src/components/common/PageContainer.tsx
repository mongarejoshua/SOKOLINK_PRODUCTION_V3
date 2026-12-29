import type { ReactNode } from 'react';

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export function PageContainer({
  children,
  className = '',
}: PageContainerProps) {
  return (
    <div
      className={`content-container page-container py-4 py-lg-5 ${className}`}
    >
      {children}
    </div>
  );
}
