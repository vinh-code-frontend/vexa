import ProductBasicForm from '../components/ProductBasicForm';
import { ProductContextProvider } from '../contexts';

type ProductFormPageProps = {
  mode: 'create' | 'edit';
};

const ProductFormPage = ({ mode }: ProductFormPageProps) => {
  return (
    <ProductContextProvider>
      <div>
        <h2>ProductFormPage</h2>
        <p>{mode}</p>

        <ProductBasicForm />
      </div>
    </ProductContextProvider>
  );
};

export default ProductFormPage;
