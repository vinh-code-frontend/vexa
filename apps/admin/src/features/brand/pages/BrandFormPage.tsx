import { useQueryClient } from '@tanstack/react-query';
import { Button, Form, Input, InputNumber, Switch, Tag, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import slugify from 'slugify';

import BrandLogoUploader from '../components/BrandLogoUploader';

import {
  getGetApiAdminBrandsIdQueryKey,
  getGetApiAdminBrandsQueryKey,
  useGetApiAdminBrandsId,
  usePostApiAdminBrands,
  usePutApiAdminBrandsId,
} from '@/api';
import i18n from '@/i18n';
import { QueryErrorAlert } from '@/shared/components/ui';
import { required } from '@/shared/validation';

import '../styles/BrandFormPage.css';
import { getSubmissionError } from '../helper/submissionError';
import type { BrandResponse } from '@/api/generated/query/model';

type BrandFormPageProps = {
  mode?: 'create' | 'edit';
};

const BrandFormPage = ({ mode: modeProp }: BrandFormPageProps) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { id } = useParams();
  const mode = modeProp ?? (id ? 'edit' : 'create');
  const brandId = Number(id);
  const hasValidBrandId = Number.isSafeInteger(brandId) && brandId > 0;
  const [form] = Form.useForm<BrandResponse>();
  const [submitError, setSubmitError] = useState<unknown>(null);
  const [hasUnpersistedLogo, setHasUnpersistedLogo] = useState(false);
  const brandQuery = useGetApiAdminBrandsId(brandId, {
    query: { enabled: mode === 'edit' && hasValidBrandId },
  });
  const createBrandMutation = usePostApiAdminBrands();
  const updateBrandMutation = usePutApiAdminBrandsId();
  const brandDetails = brandQuery.data;
  const currentSlug = Form.useWatch('slug', form) ?? brandDetails?.slug ?? '';
  const isActive = Form.useWatch('isActive', form) ?? brandDetails?.isActive ?? true;
  const isSubmitting = createBrandMutation.isPending || updateBrandMutation.isPending;

  useEffect(() => {
    if (mode === 'create') {
      form.setFieldsValue({
        name: '',
        slug: '',
        description: '',
        logoUrl: '',
        displayOrder: 1,
        isActive: true,
      });
      return;
    }

    if (!brandDetails) {
      return;
    }
    form.setFieldsValue({
      name: brandDetails.name,
      slug: brandDetails.slug,
      description: brandDetails.description,
      logoUrl: brandDetails.logoUrl,
      displayOrder: brandDetails.displayOrder,
      isActive: brandDetails.isActive,
    });
  }, [brandDetails, form, mode]);

  const brandFormRules = {
    name: [
      {
        ...required(i18n.t('brands.form.name-required')),
        whitespace: true,
      },
    ],
    slug: [
      {
        ...required(i18n.t('brands.form.slug-required')),
        whitespace: true,
      },
    ],
  };

  const handleFinish = async (values: BrandResponse) => {
    setSubmitError(null);
    if (hasUnpersistedLogo) {
      setSubmitError(new Error(i18n.t('brands.form.logo-upload-not-connected')));
      return;
    }

    const payload = {
      name: values.name.trim(),
      description: values.description?.trim() || null,
      displayOrder: values.displayOrder ?? 1,
      logoUrl: values.logoUrl?.trim() || brandDetails?.logoUrl?.trim() || null,
      isActive: values.isActive ?? brandDetails?.isActive ?? true,
    };

    try {
      if (mode === 'create') {
        await createBrandMutation.mutateAsync({ data: payload });
      } else {
        if (!brandDetails || !hasValidBrandId) {
          throw new Error(i18n.t('brands.detail.errors.invalid-id'));
        }
        await updateBrandMutation.mutateAsync({
          id: brandId,
          data: payload,
        });
      }

      await queryClient.invalidateQueries({ queryKey: getGetApiAdminBrandsQueryKey() });
      if (mode === 'create') {
        navigate('/catalog/brand');
      } else {
        await queryClient.invalidateQueries({
          queryKey: getGetApiAdminBrandsIdQueryKey(brandId),
        });
        navigate(`/catalog/brand/${brandId}`);
      }
    } catch (error) {
      setSubmitError(getSubmissionError(error));
    }
  };

  const handleValuesChange = (changedValues: Partial<BrandResponse>) => {
    if (typeof changedValues.name === 'string') {
      const slug = slugify(changedValues.name.trim(), { lower: true, strict: true });
      form.setFieldValue('slug', slug);
    }
  };

  return (
    <main className="brand-edit-page">
      <header className="brand-edit-page__heading">
        <Typography.Title level={3} style={{ margin: 0 }}>
          {i18n.t(`brands.form.title.${mode}`)}
        </Typography.Title>
        <Typography.Text type="secondary" style={{ fontSize: 13 }}>
          {i18n.t('brands.form.description')}
        </Typography.Text>
      </header>

      <section className="brand-edit-page__card">
        <header className="brand-edit-page__card-header">
          <div>
            <Typography.Text strong>{i18n.t('brands.edit-page.details-title')}</Typography.Text>
            <Typography.Paragraph type="secondary" style={{ margin: '2px 0 0', fontSize: 13 }}>
              {i18n.t('brands.edit-page.details-description')}
            </Typography.Paragraph>
          </div>
          <Tag color={brandDetails?.isActive ? 'green' : 'red'} className="brand-edit-page__status">
            {brandDetails?.isActive
              ? i18n.t('brands.filter.status.active')
              : i18n.t('brands.filter.status.inactive')}
          </Tag>
        </header>

        <Form
          id="brand-edit-form"
          form={form}
          layout="vertical"
          className="brand-edit-page__form"
          requiredMark={false}
          onValuesChange={handleValuesChange}
          onFinish={handleFinish}
        >
          <Form.Item
            label={
              <span className="text-[14px] font-medium">
                {i18n.t('brands.form.name')} <span className="text-red-500">*</span>
              </span>
            }
            name="name"
            rules={brandFormRules.name}
          >
            <Input size="medium" />
          </Form.Item>

          <Form.Item
            label={
              <span className="text-[14px] font-medium">
                {i18n.t('brands.form.slug')} <span className="text-red-500">*</span>
              </span>
            }
            name="slug"
            rules={brandFormRules.slug}
          >
            <Input size="medium" />
          </Form.Item>
          <Typography.Text type="secondary" className="brand-edit-page__url-hint">
            {i18n.t('brands.edit-page.public-url', { slug: currentSlug })}
          </Typography.Text>

          <Form.Item
            label={
              <span className="text-[13px] font-medium">
                {i18n.t('brands.form.description-label')}
              </span>
            }
            name="description"
          >
            <Input.TextArea
              rows={3}
              size="medium"
              autoSize={false}
              style={{ height: 81, resize: 'none' }}
            />
          </Form.Item>

          <div className="brand-edit-page__settings">
            <BrandLogoUploader onLocalPreviewChange={setHasUnpersistedLogo} />

            <div className="brand-edit-page__side-fields">
              <Form.Item
                label={
                  <span className="text-[13px] font-medium">
                    {i18n.t('brands.form.display-order')}
                  </span>
                }
                name="displayOrder"
              >
                <InputNumber min={0} size="medium" name="displayOrder" />
              </Form.Item>
              <Form.Item
                label={
                  <span className="text-[13px] font-medium">
                    {i18n.t('brands.edit-page.active')}
                  </span>
                }
              >
                <div className="brand-edit-page__active-control">
                  <Form.Item name="isActive" valuePropName="checked" noStyle>
                    <Switch size="small" />
                  </Form.Item>
                  <Typography.Text style={{ fontSize: 13 }}>
                    {isActive
                      ? i18n.t('brands.filter.status.active')
                      : i18n.t('brands.filter.status.inactive')}
                  </Typography.Text>
                </div>
              </Form.Item>
              <Typography.Text type="secondary" className="brand-edit-page__active-hint">
                {i18n.t('brands.edit-page.active-description')}
              </Typography.Text>
            </div>
          </div>
        </Form>

        {submitError !== null && (
          <div className="px-4 pb-3">
            <QueryErrorAlert title={i18n.t('brands.form.submit-error')} error={submitError} />
          </div>
        )}

        <footer className="brand-edit-page__footer">
          <Button
            onClick={() =>
              navigate(mode === 'create' ? '/catalog/brand' : `/catalog/brand/${brandId}`)
            }
          >
            {i18n.t('common.actions.cancel')}
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            form="brand-edit-form"
            loading={isSubmitting}
            disabled={hasUnpersistedLogo || (mode === 'edit' && !brandDetails)}
          >
            {i18n.t('brands.actions.save')}
          </Button>
        </footer>
      </section>
    </main>
  );
};

export default BrandFormPage;
