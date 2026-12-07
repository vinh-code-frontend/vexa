import { useGetApiAdminProducts } from '@/api';
import { DeleteIcon, EditIcon } from '@/shared/components/motions';
import { Card } from 'antd';
import { useNavigate } from 'react-router';

const ProductListPage = () => {
  const { data } = useGetApiAdminProducts();
  const navigate = useNavigate();
  const products = data?.items ?? [];
  console.log(products);
  return (
    <div>
      <Card>
        <h2>Product List</h2>
        <div
          onClick={() => {
            navigate('/catalog/product/new');
          }}
        >
          New
        </div>
        {products.map((item) => (
          <div>
            <div>{item.name}</div>
            <EditIcon />
            <DeleteIcon />
          </div>
        ))}
      </Card>
    </div>
  );
};

export default ProductListPage;
