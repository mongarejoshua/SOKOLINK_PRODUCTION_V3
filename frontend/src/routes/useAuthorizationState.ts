import { useContext } from 'react';
import { authorizationContext } from '@/routes/authorizationContext';

export function useAuthorizationState() {
  return useContext(authorizationContext);
}
