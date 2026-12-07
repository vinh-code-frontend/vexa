import type { RouteObject } from 'react-router';

declare global {
  type RouteBreadcrumbItem = {
    label: string;
    path?: string;
  };

  type RouteHandle = {
    label: string;
    showInMenu?: boolean;
    breadcrumb?: RouteBreadcrumbItem[];
  };

  type AppRouteObject = RouteObject & {
    handle?: RouteHandle;
  };
}

export {};
