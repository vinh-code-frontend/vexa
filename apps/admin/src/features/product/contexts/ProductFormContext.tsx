import { createContext, useContext, useState, type PropsWithChildren } from 'react';
import { ProductFormStage } from '../types';

const useProductFormValue = () => {
  const [productId, setProductId] = useState<number>();
  const [process, setProcess] = useState<ProductFormStage>(ProductFormStage.Init);

  return {
    productId,
    setProductId,
    process,
    setProcess,
  };
};

const ProductFormContext = createContext<ReturnType<typeof useProductFormValue> | null>(null);
const useProductFormContext = () => {
  const context = useContext(ProductFormContext);

  if (!context) {
    throw new Error('useProductFormContext must be used within ProductContextProvider');
  }

  return context;
};

const ProductContextProvider = ({ children }: PropsWithChildren) => {
  const value = useProductFormValue();
  return <ProductFormContext.Provider value={value}>{children}</ProductFormContext.Provider>;
};

export { ProductContextProvider, useProductFormContext };
