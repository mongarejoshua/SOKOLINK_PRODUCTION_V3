import { createContext } from 'react';
import {
  authorizationService,
  type AuthorizationState,
} from '@/routes/authorization';

export const authorizationContext = createContext<AuthorizationState>(
  authorizationService.getState(),
);
