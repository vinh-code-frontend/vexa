import { PlusOutlined } from '@ant-design/icons';
import { Alert, Button, Typography } from 'antd';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

import { QueryModels, useGetApiAdminCategories } from '@/api';
import { CategoryFilter, CategoryTable } from '@/features/category/components';
import type { CategoryStatusFilter } from '../components/CategoryFilter';
import i18n from '@/i18n';
import { useDebounce } from '@/shared/hooks';

const EMPTY_CATEGORIES: QueryModels.CategoryResponse[] = [];

const CategoryPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<CategoryStatusFilter>('all');

  const debouncedSearch = useDebounce(search, 500);
  const searchTerm = debouncedSearch?.trim();
  const categoriesQuery = useGetApiAdminCategories(searchTerm ? { search: searchTerm } : undefined);
  const allCategoriesQuery = useGetApiAdminCategories();
  const categories = categoriesQuery.data?.data?.items ?? EMPTY_CATEGORIES;
  const allCategories = allCategoriesQuery.data?.data?.items ?? EMPTY_CATEGORIES;

  //Temporary
  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      const isRootCategory = category.parentId == null;
      const matchesStatus =
        status === 'all' || (status === 'active' ? category.isActive : !category.isActive);
      return isRootCategory && matchesStatus;
    });
  }, [categories, status]);

  const categoryTable = (
    <CategoryTable
      categories={filteredCategories}
      allCategories={allCategories}
      loading={categoriesQuery.isFetching || allCategoriesQuery.isFetching}
      onEdit={(category) => navigate(`/category/${category.id}/edit`, { state: { category } })}
    />
  );

  const queryError = categoriesQuery.error ?? allCategoriesQuery.error;
  if (queryError) {
    return (
      <Alert
        type="error"
        showIcon
        title={i18n.t('categories.errors.load-title')}
        description={
          queryError instanceof Error ? queryError.message : i18n.t('common.errors.unexpected')
        }
      />
    );
  }

  return (
    <section className="flex h-full min-h-0 w-full flex-col gap-4">
      <header className="flex flex-col">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <Typography.Title level={2} styles={{ root: { margin: 0 } }}>
              {i18n.t('categories.page.title')}
            </Typography.Title>
            <Typography.Text type="secondary">
              {i18n.t('categories.page.description')}
            </Typography.Text>
          </div>
          <div className="flex items-center gap-2">
            <Button style={{ fontSize: 13 }} onClick={() => navigate('/category/new')}>
              {i18n.t('categories.actions.create-child')}
            </Button>
            <Button
              type="primary"
              icon={<PlusOutlined style={{ fontSize: 13 }} />}
              style={{ fontSize: 13 }}
              onClick={() => navigate('/category/new')}
            >
              {i18n.t('categories.actions.create-root')}
            </Button>
          </div>
        </div>
        <CategoryFilter
          search={search}
          status={status}
          onSearchChange={setSearch}
          onStatusChange={setStatus}
        />
      </header>
      {categoryTable}
    </section>
  );
};

export default CategoryPage;
