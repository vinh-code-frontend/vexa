import { BrandDetailPage, BrandPage, EditBrandPage } from '@/features/brand';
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
    path: 'brand/:id/edit',
    handle: { label: i18n.t('sidebar.brand') },
    element: <EditBrandPage />,
  },
];
