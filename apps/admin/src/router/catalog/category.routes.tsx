import { CategoryFormPage, CategoryPage } from '@/features/category';
import i18n from '@/i18n';

export const categoryRoutes: AppRouteObject[] = [
  {
    path: 'category',
    handle: {
      label: i18n.t('sidebar.category'),
      showInMenu: true,
    },
    element: <CategoryPage />,
  },
  {
    path: 'category/:id',
    handle: { label: i18n.t('sidebar.category') },
    element: <CategoryFormPage mode="create" />,
  },
  {
    path: 'category/:id/edit',
    handle: { label: i18n.t('sidebar.category') },
    element: <CategoryFormPage mode="edit" />,
  },
];
