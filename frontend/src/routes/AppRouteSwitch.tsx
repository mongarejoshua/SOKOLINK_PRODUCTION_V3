import { useRoutes } from 'react-router-dom';
import { appRoutes } from '@/routes/router';

export function AppRouteSwitch() {
  return useRoutes(appRoutes);
}
