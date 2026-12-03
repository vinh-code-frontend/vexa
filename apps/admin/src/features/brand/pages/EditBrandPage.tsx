import { ExclamationCircleOutlined, PictureOutlined } from '@ant-design/icons';
import { Button, Form, Input, InputNumber, Switch, Tag, Typography } from 'antd';

import i18n from '@/i18n';

import '../styles/BrandFormDrawer.css';
import '../styles/EditBrandPage.css';

const EditBrandPage = () => (
  <main className="brand-edit-page">
    <header className="brand-edit-page__heading">
      <Typography.Title level={3} style={{ margin: 0 }}>
        {i18n.t('brands.edit-page.title')}
      </Typography.Title>
      <Typography.Text type="secondary" style={{ fontSize: 13 }}>
        {i18n.t('brands.edit-page.description')}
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
        <Tag color="purple" className="brand-edit-page__status">
          {i18n.t('brands.filter.status.active')}
        </Tag>
      </header>

      <Form
        layout="vertical"
        className="brand-form-drawer brand-edit-page__form"
        requiredMark={false}
      >
        <Form.Item
          label={
            <span className="text-[14px] font-medium">
              {i18n.t('brands.form.name')} <span className="text-red-500">*</span>
            </span>
          }
        >
          <Input size="small" />
        </Form.Item>

        <Form.Item
          label={<span className="text-[14px] font-medium">{i18n.t('brands.form.slug')}</span>}
        >
          <Input size="small" />
        </Form.Item>
        <Typography.Text type="secondary" className="brand-edit-page__url-hint">
          {i18n.t('brands.edit-page.public-url', { slug: 'apple' })}
        </Typography.Text>

        <Form.Item
          label={
            <span className="text-[13px] font-medium">
              {i18n.t('brands.form.description-label')}
            </span>
          }
        >
          <Input.TextArea rows={3} size="small" />
        </Form.Item>

        <div className="brand-edit-page__settings">
          <Form.Item
            label={
              <span className="text-[13px] font-medium">{i18n.t('brands.form.logo-image')}</span>
            }
          >
            <div className="brand-logo-uploader">
              <div className="brand-logo-uploader__tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected="true"
                  className="brand-logo-uploader__tab is-active"
                >
                  {i18n.t('brands.form.logo-upload-tab')}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected="false"
                  className="brand-logo-uploader__tab"
                >
                  {i18n.t('brands.form.logo-url-tab')}
                </button>
              </div>
              <div className="brand-logo-uploader__preview">
                <div className="brand-logo-uploader__thumbnail">
                  <PictureOutlined style={{ fontSize: 18 }} aria-hidden="true" />
                </div>
                <div className="brand-logo-uploader__file">
                  <Typography.Text className="brand-logo-uploader__filename">
                    apple-logo.png
                  </Typography.Text>
                  <Typography.Text className="brand-logo-uploader__source">
                    {i18n.t('brands.form.logo-preview-from-device')}
                  </Typography.Text>
                </div>
              </div>
            </div>
          </Form.Item>

          <div className="brand-edit-page__side-fields">
            <Form.Item
              label={
                <span className="text-[13px] font-medium">
                  {i18n.t('brands.form.display-order')}
                </span>
              }
            >
              <InputNumber min={0} size="small" defaultValue={1} />
            </Form.Item>
            <Form.Item
              label={
                <span className="text-[13px] font-medium">{i18n.t('brands.edit-page.active')}</span>
              }
            >
              <div className="brand-edit-page__active-control">
                <Switch size="small" defaultChecked />
                <Typography.Text style={{ fontSize: 13 }}>
                  {i18n.t('brands.filter.status.active')}
                </Typography.Text>
              </div>
            </Form.Item>
            <Typography.Text type="secondary" className="brand-edit-page__active-hint">
              {i18n.t('brands.edit-page.active-description')}
            </Typography.Text>
          </div>
        </div>
      </Form>

      <footer className="brand-edit-page__footer">
        <Button>{i18n.t('common.actions.cancel')}</Button>
        <Button type="primary">{i18n.t('brands.actions.save')}</Button>
      </footer>
    </section>
  </main>
);

export default EditBrandPage;
