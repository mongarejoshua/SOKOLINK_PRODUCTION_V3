import type { ReactNode } from 'react';
import type { AuthorizationState } from '@/routes/authorization';
import { authorizationContext } from '@/routes/authorizationContext';

interface AuthorizationProviderProps {
  state: AuthorizationState;
  children: ReactNode;
}

export function AuthorizationProvider({
  state,
  children,
}: AuthorizationProviderProps) {
  return (
    <authorizationContext.Provider value={state}>
      {children}
    </authorizationContext.Provider>
  );
}
