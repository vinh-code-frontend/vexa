import { CloseCircleOutlined } from '@ant-design/icons';
import { Alert } from 'antd';

type QueryErrorAlertProps = {
  title?: string;
  error?: unknown;
};

const QueryErrorAlert = ({ title, error }: QueryErrorAlertProps) => (
  <Alert
    type="error"
    showIcon
    title={title}
    description={error instanceof Error ? error.message : ''}
    icon={<CloseCircleOutlined />}
    style={{ color: '#F03E3E', fontSize: 12 }}
  />
);

export default QueryErrorAlert;
