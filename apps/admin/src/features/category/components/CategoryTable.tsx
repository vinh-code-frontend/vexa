import { EditOutlined, FolderOutlined } from '@ant-design/icons';
import { Button, Table, Tag, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import slugify from 'slugify';

import { QueryModels } from '@/api';
import i18n from '@/i18n';

type CategoryTableProps = {
  categories: QueryModels.CategoryResponse[];
  allCategories: QueryModels.CategoryResponse[];
  loading?: boolean;
  onEdit: (category: QueryModels.CategoryResponse) => void;
};

const renderCategoryDetails = (category: QueryModels.CategoryResponse) => (
  <div className="flex items-center gap-3">
    <FolderOutlined
      className="shrink-0 text-violet-700"
      style={{ fontSize: 14 }}
      aria-hidden="true"
    />
    <Typography.Text className="text-[#212529]" strong title={category.name}>
      {category.name}
    </Typography.Text>
  </div>
);

const getCategoryKey = (category: QueryModels.CategoryResponse) =>
  category.id == null ? category.name : String(category.id);

const getColumns = (
  categories: QueryModels.CategoryResponse[],
  onEdit: (category: QueryModels.CategoryResponse) => void,
): ColumnsType<QueryModels.CategoryResponse> => [
  {
    title: i18n.t('categories.table.category-name-hierarchy'),
    key: 'categoryName',
    render: (_value, category) => renderCategoryDetails(category),
  },
  {
    title: i18n.t('categories.table.slug'),
    key: 'slug',
    render: (_value, category) => (
      <Typography.Text type="secondary">
        /{slugify(category.name, { lower: true, strict: true })}
      </Typography.Text>
    ),
  },
  {
    title: i18n.t('categories.table.status'),
    dataIndex: 'isActive',
    key: 'isActive',
    render: (isActive?: boolean) => (
      <Tag color={isActive ? 'green' : 'default'} style={{ fontWeight: 500 }}>
        {isActive
          ? i18n.t('categories.filter.status.active')
          : i18n.t('categories.filter.status.inactive')}
      </Tag>
    ),
  },
  {
    title: i18n.t('categories.table.child-count'),
    key: 'childCount',
    render: (_value, category) =>
      categories.filter((item) => String(item.parentId) === String(category.id)).length,
  },
  {
    title: i18n.t('categories.table.actions'),
    key: 'actions',
    align: 'right',
    render: (_value, category) => (
      <Button
        type="text"
        size="small"
        icon={<EditOutlined style={{ fontSize: 14 }} />}
        aria-label={i18n.t('categories.actions.edit', { name: category.name })}
        onClick={() => onEdit(category)}
      />
    ),
  },
];

export const CategoryTable = ({
  categories,
  allCategories,
  loading = false,
  onEdit,
}: CategoryTableProps) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  return (
    <Table<QueryModels.CategoryResponse>
      rowKey={getCategoryKey}
      rowSelection={{
        selectedRowKeys: selectedIds,
        preserveSelectedRowKeys: true,
        getCheckboxProps: (category) => ({
          'aria-label': i18n.t('categories.table.select-row', { name: category.name }),
        }),
        onChange: (selectedRowKeys) => setSelectedIds(selectedRowKeys.map(String)),
      }}
      columns={getColumns(allCategories, onEdit)}
      dataSource={categories}
      pagination={false}
      loading={loading}
      locale={{ emptyText: i18n.t('categories.table.empty') }}
    />
  );
};
