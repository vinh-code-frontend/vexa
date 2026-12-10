import { BrandDetailPage, BrandPage, BrandFormPage } from '@/features/brand';
import i18n from '@/i18n';

export const brandRoutes: AppRouteObject[] = [
  {
    path: 'brand',
    handle: {
      label: i18n.t('sidebar.brand'),
      showInMenu: true,
    },
    element: <BrandPage />,
  },
  {
    path: 'brand/:id',
    handle: { label: i18n.t('sidebar.brand') },
    element: <BrandDetailPage />,
  },
  {
    path: 'brand/create',
    handle: { label: i18n.t('sidebar.brand') },
    element: <BrandFormPage mode="create" />,
  },
  {
    path: 'brand/:id',
    handle: { label: i18n.t('sidebar.brand') },
    element: <BrandDetailPage />,
  },
  {
    path: 'brand/:id/edit',
    handle: { label: i18n.t('sidebar.brand') },
    element: <BrandFormPage mode="edit" />,
  },
];
