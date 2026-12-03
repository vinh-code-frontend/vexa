import {
  AppstoreOutlined,
  DashboardOutlined,
  FileExcelOutlined,
  FolderOutlined,
  SettingOutlined,
  ShoppingCartOutlined,
  TagOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { Navigate, type RouteObject } from 'react-router';

import { BrandDetailPage, BrandPage, EditBrandPage } from '@/features/brand';
import { CategoryPage, CategoryFormPage } from '@/features/category';
import { ProductDetailPage, ProductFormPage, ProductListPage } from '@/features/product';
import { UserPage } from '@/features/user';
import i18n from '@/i18n';

export type AdminNavItem = {
  path: string;
  label: string;
  element: React.ReactNode;
  icon?: React.ElementType;
  sidebar?: boolean;
  group?: 'Catalog' | 'Inventory';
};

export const productNavItems: AdminNavItem[] = [
  {
    path: 'product',
    label: i18n.t('sidebar.product'),
    icon: AppstoreOutlined,
    element: <ProductListPage />,
    sidebar: true,
    group: 'Catalog',
  },
  {
    path: 'product/:id',
    label: i18n.t('sidebar.product'),
    icon: AppstoreOutlined,
    element: <ProductFormPage mode="create" />,
  },
  {
    path: 'product/:id/edit',
    label: i18n.t('sidebar.product'),
    icon: AppstoreOutlined,
    element: <ProductFormPage mode="edit" />,
  },
  {
    path: 'product/new',
    label: i18n.t('sidebar.product'),
    icon: AppstoreOutlined,
    element: <ProductDetailPage />,
  },
];

// Single source of truth: sidebar menu and router children are both derived from this list.
export const adminNavItems: AdminNavItem[] = [
  {
    path: 'dashboard',
    label: i18n.t('sidebar.dashboard'),
    icon: DashboardOutlined,
    element: <h2>Dashboard</h2>,
    sidebar: true,
  },
  ...productNavItems,
  {
    path: 'brand',
    label: i18n.t('sidebar.brand'),
    icon: TagOutlined,
    element: <BrandPage />,
    sidebar: true,
    group: 'Catalog',
  },
  {
    path: 'brand/:id',
    label: i18n.t('sidebar.brand'),
    element: <BrandDetailPage />,
  },
  {
    path: 'brand/:id/edit',
    label: i18n.t('sidebar.brand'),
    element: <EditBrandPage />,
  },
  {
    path: 'category',
    label: i18n.t('sidebar.category'),
    icon: FolderOutlined,
    sidebar: true,
    element: <CategoryPage />,
    group: 'Catalog',
  },
  {
    path: 'category/:id',
    label: i18n.t('sidebar.category'),
    element: <CategoryFormPage mode="create" />,
  },
  {
    path: 'category/:id/edit',
    label: i18n.t('sidebar.category'),
    element: <CategoryFormPage mode="edit" />,
  },
  {
    path: 'import',
    label: 'Imports',
    icon: FileExcelOutlined,
    element: <h1>Import</h1>,
    sidebar: true,
    group: 'Catalog',
  },
  {
    path: 'user',
    label: i18n.t('sidebar.user'),
    icon: TeamOutlined,
    element: <UserPage />,
    sidebar: true,
    group: 'Inventory',
  },
  {
    path: 'order',
    label: i18n.t('sidebar.order'),
    icon: ShoppingCartOutlined,
    sidebar: true,
    element: <h2>Orders</h2>,
    group: 'Inventory',
  },
  {
    path: 'setting',
    label: i18n.t('sidebar.setting'),
    icon: SettingOutlined,
    sidebar: true,
    element: <h2>Settings</h2>,
    group: 'Inventory',
  },
] as const;

export const adminRoutes: RouteObject[] = [
  {
    index: true,
    element: <Navigate to={adminNavItems[0].path} replace />,
  },
  ...adminNavItems.map(({ path, element }) => ({ path, element })),
];
