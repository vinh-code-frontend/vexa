import { attributeRoutes } from './attribute.routes';
import { brandRoutes } from './brand.routes';
import { categoryRoutes } from './category.routes';
import { importRoutes } from './import.routes';
import { productRoutes } from './product.routes';

export const catalogRoutes: AppRouteObject[] = [
  ...productRoutes,
  ...brandRoutes,
  ...categoryRoutes,
  ...attributeRoutes,
  ...importRoutes,
];

export const catalogRoute: AppRouteObject = {
  path: 'catalog',
  handle: {
    label: 'Catalog',
    showInMenu: true,
  },
  children: catalogRoutes,
};
