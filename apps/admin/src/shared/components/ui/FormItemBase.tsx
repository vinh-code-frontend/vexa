import { type FormItemProps, Form } from 'antd';
import type { ReactElement } from 'react';

const FormItemBase = <T,>({
  children,
  ...props
}: FormItemProps<T> & {
  children: ReactElement;
}) => {
  return <Form.Item<T> {...props}>{children}</Form.Item>;
};

export default FormItemBase;
