export const ProductFormStage = {
  Init: 'init',
  Detail: 'detail',
  Variant: 'variant',
  Media: 'media',
  Review: 'review',
} as const;

export type ProductFormStage = (typeof ProductFormStage)[keyof typeof ProductFormStage];
