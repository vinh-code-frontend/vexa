import { CloseOutlined, UploadOutlined } from '@ant-design/icons';
import { Button, Form, Input, Typography, Upload } from 'antd';
import type { UploadProps } from 'antd';
import { useRef, useState } from 'react';

import {
  getBrandLogoPreview,
  isBase64DataUrl,
  isValidBrandLogoUrl,
  MAX_BRAND_LOGO_BYTES,
  type LocalLogoPreview,
} from '../utils/brandLogo';

import type { BrandResponse } from '@/api/generated/query/model';
import i18n from '@/i18n';
import { convertFileToBase64 } from '@/shared/utils';

import '../styles/BrandLogoUploader.css';

type BrandLogoUploaderProps = {
  onProcessingChange?: (isProcessing: boolean) => void;
};

const BrandLogoUploader = ({ onProcessingChange }: BrandLogoUploaderProps) => {
  const form = Form.useFormInstance<BrandResponse>();
  const [selectedTab, setSelectedTab] = useState<'upload' | 'url' | null>(null);
  const [uploadedLogo, setUploadedLogo] = useState<LocalLogoPreview | null>(null);
  const [logoUploadError, setLogoUploadError] = useState<string | null>(null);
  const [failedPreviewUrl, setFailedPreviewUrl] = useState<string | null>(null);
  const uploadRequestIdRef = useRef(0);
  const logoUrl: string = Form.useWatch('logoUrl', form) ?? '';
  const hasBase64LogoUrl = isBase64DataUrl(logoUrl);
  const logoMode: 'upload' | 'url' = selectedTab ?? (hasBase64LogoUrl ? 'upload' : 'url');
  const localLogoPreview: LocalLogoPreview | null =
    uploadedLogo ??
    (hasBase64LogoUrl ? { fileName: i18n.t('brands.form.logo-image'), url: logoUrl } : null);

  const { isLocalPreview, previewUrl, previewFileName, canShowPreview } = getBrandLogoPreview({
    mode: logoMode,
    localPreview: localLogoPreview,
    logoUrl,
    failedPreviewUrl,
    noPreviewLabel: i18n.t('brands.form.logo-no-preview'),
    uploadedLogoLabel: i18n.t('brands.form.logo-image'),
  });

  const resetLogoSelection = (nextTab: 'upload' | 'url') => {
    uploadRequestIdRef.current += 1;
    onProcessingChange?.(false);
    setSelectedTab(nextTab);
    setUploadedLogo(null);
    setLogoUploadError(null);
    setFailedPreviewUrl(null);
    form.setFieldValue('logoUrl', '');
  };

  const handleBeforeUpload: UploadProps['beforeUpload'] = async (file) => {
    if (!file.type.startsWith('image/')) {
      setLogoUploadError(i18n.t('brands.form.logo-upload-invalid'));
      return Upload.LIST_IGNORE;
    }

    if (file.size > MAX_BRAND_LOGO_BYTES) {
      setLogoUploadError(i18n.t('brands.form.logo-upload-too-large'));
      return Upload.LIST_IGNORE;
    }

    const requestId = ++uploadRequestIdRef.current;
    setLogoUploadError(null);
    setFailedPreviewUrl(null);
    onProcessingChange?.(true);

    try {
      const base64DataUrl = await convertFileToBase64(file);
      if (uploadRequestIdRef.current !== requestId) {
        return Upload.LIST_IGNORE;
      }
      setSelectedTab('upload');
      setUploadedLogo({ fileName: file.name, url: base64DataUrl });
      form.setFieldValue('logoUrl', base64DataUrl);
    } catch {
      if (uploadRequestIdRef.current === requestId) {
        setLogoUploadError(i18n.t('brands.form.logo-upload-failed'));
      }
    } finally {
      if (uploadRequestIdRef.current === requestId) {
        onProcessingChange?.(false);
      }
    }

    return Upload.LIST_IGNORE;
  };

  const handleTabChange = (tab: 'upload' | 'url') => {
    if (tab === logoMode) {
      return;
    }

    resetLogoSelection(tab);
  };

  const clearLocalPreview = () => {
    resetLogoSelection('upload');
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
              onClick={() => handleTabChange(tab)}
            >
              {i18n.t(`brands.form.logo-${tab}-tab`)}
            </button>
          ))}
        </div>

        <Form.Item
          name="logoUrl"
          hidden={logoMode !== 'url'}
          rules={
            logoMode === 'url'
              ? [
                  { max: 500, message: i18n.t('brands.form.logo-url-too-long') },
                  {
                    validator: (_rule, value: unknown) =>
                      isValidBrandLogoUrl(value)
                        ? Promise.resolve()
                        : Promise.reject(new Error(i18n.t('brands.form.logo-url-invalid'))),
                  },
                ]
              : []
          }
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
                {isLocalPreview || isBase64DataUrl(previewUrl)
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
