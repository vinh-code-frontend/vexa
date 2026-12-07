import { ProductDetailPage, ProductFormPage, ProductListPage } from '@/features/product';
import i18n from '@/i18n';

export const productRoutes: AppRouteObject[] = [
  {
    path: 'product',
    handle: {
      label: i18n.t('sidebar.product'),
      showInMenu: true,
    },
    element: <ProductListPage />,
  },
  {
    path: 'product/:id',
    handle: { label: i18n.t('sidebar.product') },
    element: <ProductDetailPage />,
  },
  {
    path: 'product/:id/edit',
    handle: { label: i18n.t('sidebar.product') },
    element: <ProductFormPage mode="edit" />,
  },
  {
    path: 'product/new',
    handle: {
      label: 'New product',
      breadcrumb: [
        {
          label: i18n.t('sidebar.product'),
          path: '/catalog/product',
        },
        {
          label: 'New product',
        },
      ],
    },
    element: <ProductFormPage mode="create" />,
  },
];
