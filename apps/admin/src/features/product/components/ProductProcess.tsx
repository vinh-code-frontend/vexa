import { useProductFormContext } from '../contexts';
import { values } from 'lodash-es';
import { ProductFormStage } from '../types';
import { Radio } from 'antd';

const processStageI18n: Record<ProductFormStage, string> = {
  init: '1. Basic Information',
  detail: '2. Specification',
  variant: '3. Variants',
  media: '4. Media',
  review: '5. Review',
};

const processList = values(ProductFormStage).map((item) => ({
  title: processStageI18n[item],
  value: item,
}));

const ProductProcess = () => {
  const { process, setProcess } = useProductFormContext();
  console.log(process);
  return (
    <div>
      <Radio.Group
        defaultValue={process}
        buttonStyle="solid"
        size="large"
        onChange={(e) => setProcess(e.target.value)}
      >
        {processList.map((item) => (
          <Radio.Button value={item.value} key={item.value}>
            {item.title}
          </Radio.Button>
        ))}
      </Radio.Group>
    </div>
  );
};

export default ProductProcess;
