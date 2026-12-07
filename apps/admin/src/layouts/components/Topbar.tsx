import { Breadcrumb } from 'antd';
import { Link, useMatches } from 'react-router';

const Topbar = () => {
  const matches = useMatches();
  const items = matches.flatMap((match) => {
    const handle = match.handle as RouteHandle | undefined;

    if (!handle) {
      return [];
    }

    const breadcrumbs = handle.breadcrumb ?? [{ label: handle.label }];

    return breadcrumbs.map((breadcrumb, index) => ({
      key: `${match.id}-${index}`,
      title: breadcrumb.path ? <Link to={breadcrumb.path}>{breadcrumb.label}</Link> : breadcrumb.label,
    }));
  });

  return (
    <div className="flex h-full items-center px-4 py-3">
      <Breadcrumb items={items} />
    </div>
  );
};

export default Topbar;
