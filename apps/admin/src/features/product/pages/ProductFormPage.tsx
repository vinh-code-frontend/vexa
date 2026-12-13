import type { ComponentType } from 'react';
import {
  ProductBasicForm,
  ProductDetailForm,
  ProductMediaForm,
  ProductProcess,
  ProductReviewForm,
  ProductVariantForm,
} from '../components';
import { ProductContextProvider, useProductFormContext } from '../contexts';
import { ProductFormStage } from '../types';

type ProductFormPageProps = {
  mode: 'create' | 'edit';
};

const stageFormComponents = {
  [ProductFormStage.Init]: ProductBasicForm,
  [ProductFormStage.Detail]: ProductDetailForm,
  [ProductFormStage.Variant]: ProductVariantForm,
  [ProductFormStage.Media]: ProductMediaForm,
  [ProductFormStage.Review]: ProductReviewForm,
} satisfies Record<ProductFormStage, ComponentType>;

const RenderStageForm = () => {
  const { process } = useProductFormContext();
  const StageForm = stageFormComponents[process];

  return <StageForm />;
};

const ProductFormPage = ({ mode }: ProductFormPageProps) => {
  console.log(mode);
  return (
    <ProductContextProvider>
      <div>
        <ProductProcess />
        <RenderStageForm />
      </div>
    </ProductContextProvider>
  );
};

export default ProductFormPage;
