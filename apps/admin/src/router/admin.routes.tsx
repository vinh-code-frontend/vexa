import { Navigate } from 'react-router';

import { UserPage } from '@/features/user';
import i18n from '@/i18n';
import { catalogRoute } from './catalog';

export const adminNavItems: AppRouteObject[] = [
  {
    path: 'dashboard',
    handle: {
      label: i18n.t('sidebar.dashboard'),
      showInMenu: true,
    },
    element: <h2>Dashboard</h2>,
  },
  catalogRoute,
  {
    path: 'user',
    handle: {
      label: i18n.t('sidebar.user'),
      showInMenu: true,
    },
    element: <UserPage />,
  },
  {
    path: 'order',
    handle: {
      label: i18n.t('sidebar.order'),
      showInMenu: true,
    },
    element: <h2>Orders</h2>,
  },
  {
    path: 'setting',
    handle: {
      label: i18n.t('sidebar.setting'),
      showInMenu: true,
    },
    element: <h2>Settings</h2>,
  },
] as const;

export const adminRoutes: AppRouteObject[] = [
  {
    index: true,
    element: <Navigate to={adminNavItems[0].path || ''} replace />,
  },
  ...adminNavItems,
];
