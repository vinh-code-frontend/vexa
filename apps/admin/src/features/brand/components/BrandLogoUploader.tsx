import { CloseOutlined, UploadOutlined } from '@ant-design/icons';
import { Button, Form, Input, Typography, Upload } from 'antd';
import type { UploadProps } from 'antd';
import { useEffect, useState } from 'react';

import {
  getBrandLogoPreview,
  isValidBrandLogoUrl,
  type LocalLogoPreview,
} from '../utils/brandLogo';

import i18n from '@/i18n';
import '../styles/BrandLogoUploader.css';

type BrandLogoUploaderProps = {
  onLocalPreviewChange?: (hasLocalPreview: boolean) => void;
};

const BrandLogoUploader = ({ onLocalPreviewChange }: BrandLogoUploaderProps) => {
  const [logoMode, setLogoMode] = useState<'upload' | 'url'>('url');
  const [localLogoPreview, setLocalLogoPreview] = useState<LocalLogoPreview | null>(null);
  const [logoUploadError, setLogoUploadError] = useState<string | null>(null);
  const [failedPreviewUrl, setFailedPreviewUrl] = useState<string | null>(null);
  const logoUrl: string = Form.useWatch('logoUrl') ?? '';
  const { isLocalPreview, previewUrl, previewFileName, canShowPreview } = getBrandLogoPreview({
    mode: logoMode,
    localPreview: localLogoPreview,
    logoUrl,
    failedPreviewUrl,
    noPreviewLabel: i18n.t('brands.form.logo-no-preview'),
  });

  useEffect(
    () => () => {
      if (localLogoPreview) {
        URL.revokeObjectURL(localLogoPreview.url);
      }
    },
    [localLogoPreview],
  );

  const handleBeforeUpload: UploadProps['beforeUpload'] = (file) => {
    if (!file.type.startsWith('image/')) {
      setLogoUploadError(i18n.t('brands.form.logo-upload-invalid'));
      return Upload.LIST_IGNORE;
    }

    setLogoUploadError(null);
    setLocalLogoPreview({ fileName: file.name, url: URL.createObjectURL(file) });
    onLocalPreviewChange?.(true);
    return Upload.LIST_IGNORE;
  };

  const clearLocalPreview = () => {
    setLocalLogoPreview(null);
    setLogoUploadError(null);
    onLocalPreviewChange?.(false);
  };

  return (
    <Form.Item
      label={<span className="text-[13px] font-medium">{i18n.t('brands.form.logo-image')}</span>}
    >
      <div className="brand-logo-uploader">
        <div className="brand-logo-uploader__tabs" role="tablist">
          {(['upload', 'url'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={logoMode === tab}
              className={`brand-logo-uploader__tab${logoMode === tab ? ' is-active' : ''}`}
              onClick={() => {
                setLogoMode(tab);
                onLocalPreviewChange?.(tab === 'upload' && localLogoPreview !== null);
              }}
            >
              {i18n.t(`brands.form.logo-${tab}-tab`)}
            </button>
          ))}
        </div>

        <Form.Item
          name="logoUrl"
          hidden={logoMode !== 'url'}
          rules={[
            { max: 500, message: i18n.t('brands.form.logo-url-too-long') },
            {
              validator: (_rule, value: unknown) =>
                isValidBrandLogoUrl(value)
                  ? Promise.resolve()
                  : Promise.reject(new Error(i18n.t('brands.form.logo-url-invalid'))),
            },
          ]}
          style={{ marginBottom: 0 }}
        >
          <Input
            type="url"
            placeholder={i18n.t('brands.form.logo-url-placeholder')}
            style={{ fontSize: 13 }}
          />
        </Form.Item>

        {logoMode === 'upload' && (
          <>
            <Upload.Dragger
              accept="image/*"
              beforeUpload={handleBeforeUpload}
              className={`brand-logo-uploader__dragger${logoUploadError ? ' has-error' : ''}`}
              maxCount={1}
              multiple={false}
              showUploadList={false}
            >
              <span className="brand-logo-uploader__drop-prompt">
                <UploadOutlined style={{ fontSize: 20 }} aria-hidden="true" />
                <span>{i18n.t('brands.form.logo-drop-prompt')}</span>
              </span>
            </Upload.Dragger>
            {logoUploadError && <Typography.Text type="danger">{logoUploadError}</Typography.Text>}
          </>
        )}

        {canShowPreview && (
          <div className="brand-logo-uploader__preview">
            <div className="brand-logo-uploader__thumbnail">
              <img
                src={previewUrl}
                alt={previewFileName}
                onError={() => setFailedPreviewUrl(previewUrl)}
                onLoad={() => setFailedPreviewUrl(null)}
              />
            </div>
            <div className="brand-logo-uploader__file">
              <Typography.Text className="brand-logo-uploader__filename">
                {previewFileName}
              </Typography.Text>
              <Typography.Text className="brand-logo-uploader__source">
                {isLocalPreview
                  ? i18n.t('brands.form.logo-preview-from-device')
                  : i18n.t('brands.form.logo-preview-from-url')}
              </Typography.Text>
            </div>
            {isLocalPreview && (
              <Button
                htmlType="button"
                type="text"
                aria-label={i18n.t('brands.form.logo-remove-selected')}
                icon={<CloseOutlined style={{ fontSize: 14 }} />}
                onClick={clearLocalPreview}
              />
            )}
          </div>
        )}
      </div>
    </Form.Item>
  );
};

export default BrandLogoUploader;
