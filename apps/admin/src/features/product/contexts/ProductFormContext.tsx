import { createContext, useContext, useState, type PropsWithChildren } from 'react';

interface ProductFormContextValue {
  productId?: number;
  setProductId: (id?: number) => void;
}

const ProductFormContext = createContext<ProductFormContextValue | null>(null);

const useProductFormContext = () => {
  const context = useContext(ProductFormContext);

  if (!context) {
    throw new Error('useProductFormContext must be used within ProductContextProvider');
  }

  return context;
};

const ProductContextProvider = ({ children }: PropsWithChildren) => {
  const [productId, setProductId] = useState<number>();

  return (
    <ProductFormContext.Provider value={{ productId, setProductId }}>
      {children}
    </ProductFormContext.Provider>
  );
};

export { ProductContextProvider, useProductFormContext };
