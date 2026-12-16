export const MAX_BRAND_LOGO_BYTES = 5 * 1024 * 1024;

export type LocalLogoPreview = {
  fileName: string;
  url: string;
};

type BrandLogoPreviewInput = {
  mode: 'upload' | 'url';
  localPreview: LocalLogoPreview | null;
  logoUrl: string;
  failedPreviewUrl: string | null;
  noPreviewLabel: string;
  uploadedLogoLabel?: string;
};

export const isBase64DataUrl = (value: unknown): boolean => {
  if (typeof value !== 'string') {
    return false;
  }

  const normalizedValue = value.trim();
  if (!normalizedValue.toLowerCase().startsWith('data:')) {
    return false;
  }

  const commaIndex = normalizedValue.indexOf(',');
  return (
    commaIndex >= 0 &&
    normalizedValue.slice(0, commaIndex).toLowerCase().endsWith(';base64')
  );
};

export const getBrandLogoPreview = ({
  mode,
  localPreview,
  logoUrl,
  failedPreviewUrl,
  noPreviewLabel,
  uploadedLogoLabel,
}: BrandLogoPreviewInput) => {
  const isLocalPreview = mode === 'upload' && localPreview !== null;
  const previewUrl = isLocalPreview && localPreview ? localPreview.url : logoUrl.trim();
  const isDataImagePreviewUrl = isBase64DataUrl(previewUrl);
  const previewFileName =
    (isLocalPreview && localPreview ? localPreview.fileName : null) ??
    (isDataImagePreviewUrl
      ? uploadedLogoLabel || noPreviewLabel
      : previewUrl
        ? previewUrl.split(/[?#]/, 1)[0].split('/').pop() || previewUrl
        : noPreviewLabel);
  const isHttpPreviewUrl =
    previewUrl.startsWith('http://') || previewUrl.startsWith('https://');
  const isPreviewFailed = failedPreviewUrl === previewUrl;

  return {
    isLocalPreview,
    previewUrl,
    previewFileName,
    canShowPreview: (isLocalPreview || isHttpPreviewUrl || isDataImagePreviewUrl) && !isPreviewFailed,
  };
};

export const isValidBrandLogoUrl = (value: unknown): boolean => {
  if (value == null) {
    return true;
  }
  if (typeof value !== 'string') {
    return false;
  }

  const normalizedValue = value.trim();
  if (!normalizedValue) {
    return true;
  }

  try {
    const url = new URL(normalizedValue);
    return (
      (url.protocol === 'http:' || url.protocol === 'https:') &&
      url.hostname.length > 0
    );
  } catch {
    return false;
  }
};
