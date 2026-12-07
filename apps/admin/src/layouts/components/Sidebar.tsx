import {
  AppstoreOutlined,
  BoxPlotOutlined,
  DatabaseOutlined,
  SettingOutlined,
  ShoppingCartOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { Menu, Tag, theme, type MenuProps } from 'antd';
import clsx from 'clsx';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';

import Logo from '@/assets/vexa-logo.png';
import { adminNavItems } from '@/router/admin.routes';
import { catalogRoutes } from '@/router/catalog';

const getRouteLabel = (path: string) =>
  [...adminNavItems, ...catalogRoutes].find((route) => route.path === path)?.handle?.label ?? path;

const catalogItems: MenuProps['items'] = catalogRoutes
  .filter((route) => route.path && route.handle?.showInMenu)
  .map((route) => ({
    key: `catalog/${route.path}`,
    label: route.handle?.label,
  }));

const menuItems: MenuProps['items'] = [
  {
    key: 'dashboard',
    icon: <AppstoreOutlined style={{ fontSize: 16 }} />,
    label: getRouteLabel('dashboard'),
  },
  {
    key: 'catalog',
    icon: <DatabaseOutlined style={{ fontSize: 16 }} />,
    label: 'Catalog',
    children: catalogItems,
  },
  {
    key: 'inventory',
    icon: <BoxPlotOutlined style={{ fontSize: 16 }} />,
    label: 'Inventory',
  },
  {
    key: 'user',
    icon: <TeamOutlined style={{ fontSize: 16 }} />,
    label: getRouteLabel('user'),
  },
  {
    key: 'order',
    icon: <ShoppingCartOutlined style={{ fontSize: 16 }} />,
    label: getRouteLabel('order'),
  },
  {
    key: 'setting',
    icon: <SettingOutlined style={{ fontSize: 16 }} />,
    label: getRouteLabel('setting'),
  },
];

const getActiveKey = (pathname: string) => {
  const segments = pathname.split('/').filter(Boolean);

  return segments[0] === 'catalog'
    ? `catalog/${segments[1] ?? ''}`.replace(/\/$/, '')
    : (segments[0] ?? 'dashboard');
};

const Sidebar = ({ collapsed }: { collapsed: boolean }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [openKeys, setOpenKeys] = useState<string[]>(['catalog']);

  const onOpenChange: MenuProps['onOpenChange'] = (keys) => setOpenKeys(keys);

  const handleClick: MenuProps['onClick'] = ({ key }) => {
    if (key !== 'catalog' && key !== 'inventory') {
      navigate(`/${key}`);
    }
  };

  const { token } = theme.useToken();

  return (
    <div>
      <div className="flex items-center gap-2.5 p-4 pb-0">
        <img src={Logo} alt="vexa logo" className="w-8.75" />
        {!collapsed && (
          <div
            aria-hidden={collapsed}
            className={`min-w-0 overflow-hidden whitespace-nowrap transition-[max-width] duration-200 ease-in-out ${
              collapsed ? 'max-w-0' : 'max-w-40'
            }`}
          >
            <div
              className={`flex items-center gap-2.5 transition-opacity duration-200 ease-in-out ${
                collapsed ? 'pointer-events-none opacity-0 delay-0' : 'opacity-100 delay-200'
              }`}
            >
              <div className="text-lg font-bold">Vexa</div>
              <Tag
                style={{
                  color: token.colorPrimary,
                  backgroundColor: token.colorPrimaryBg,
                  borderColor: token.colorPrimaryBorder,
                }}
              >
                Admin
              </Tag>
            </div>
          </div>
        )}
      </div>
      <div className={clsx('p-4 transition-all', collapsed && 'px-2')}>
        <Menu
          mode="inline"
          items={menuItems}
          selectedKeys={[getActiveKey(location.pathname)]}
          openKeys={openKeys}
          onOpenChange={onOpenChange}
          onClick={handleClick}
          style={{
            background: 'transparent',
            border: 'none',
            fontSize: 14,
          }}
          inlineIndent={18}
        />
      </div>
    </div>
  );
};

export default Sidebar;
