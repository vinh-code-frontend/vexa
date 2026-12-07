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
};

export const getBrandLogoPreview = ({
  mode,
  localPreview,
  logoUrl,
  failedPreviewUrl,
  noPreviewLabel,
}: BrandLogoPreviewInput) => {
  const isLocalPreview = mode === 'upload' && localPreview !== null;
  const previewUrl = isLocalPreview && localPreview ? localPreview.url : logoUrl.trim();
  const previewFileName =
    (isLocalPreview && localPreview ? localPreview.fileName : null) ??
    (previewUrl
      ? previewUrl.split(/[?#]/, 1)[0].split('/').pop() || previewUrl
      : noPreviewLabel);
  const isHttpPreviewUrl =
    previewUrl.startsWith('http://') || previewUrl.startsWith('https://');
  const isPreviewFailed = failedPreviewUrl === previewUrl;

  return {
    isLocalPreview,
    previewUrl,
    previewFileName,
    canShowPreview: (isLocalPreview || isHttpPreviewUrl) && !isPreviewFailed,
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
