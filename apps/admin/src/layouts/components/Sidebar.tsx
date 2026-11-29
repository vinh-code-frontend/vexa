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
import i18n from '@/i18n';
import { adminNavItems } from '@/router/admin.routes';

const catalogItems: MenuProps['items'] = [
  {
    key: 'product',
    label: 'Products',
  },
  {
    key: 'brand',
    label: 'Brands',
  },
  {
    key: 'category',
    label: 'Categories',
  },
  {
    key: 'attribute',
    label: 'Attributes',
  },
  {
    key: 'import',
    label: 'Imports',
  },
];

const menuItems: MenuProps['items'] = [
  {
    key: 'dashboard',
    icon: <AppstoreOutlined style={{ fontSize: 16 }} />,
    label: i18n.t('sidebar.dashboard'),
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
    label: 'Users',
  },
  {
    key: 'order',
    icon: <ShoppingCartOutlined style={{ fontSize: 16 }} />,
    label: 'Orders',
  },
  {
    key: 'setting',
    icon: <SettingOutlined style={{ fontSize: 16 }} />,
    label: 'Settings',
  },
];

const Sidebar = ({ collapsed }: { collapsed: boolean }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [openKeys, setOpenKeys] = useState<string[]>(['catalog']);

  const activeKey = location.pathname.split('/').filter(Boolean)[0] ?? adminNavItems[0].path;

  const onOpenChange: MenuProps['onOpenChange'] = (keys) => setOpenKeys(keys);

  const handleClick: MenuProps['onClick'] = ({ key }) => {
    const target = String(key);

    if (target === 'catalog' || target === 'inventory') {
      return;
    }

    if (target === 'attribute') {
      return;
    }

    navigate(`/${target}`);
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
          selectedKeys={[activeKey]}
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
