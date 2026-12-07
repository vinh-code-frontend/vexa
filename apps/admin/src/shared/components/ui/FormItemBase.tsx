import { type FormItemProps, Form } from 'antd';
import type { PropsWithChildren } from 'react';

type FromItemBaseProps<T> = PropsWithChildren<FormItemProps<T>>;

const FormItemBase = <T,>({ children, ...props }: FromItemBaseProps<T>) => {
  return <Form.Item<T> {...props}>{children}</Form.Item>;
};

export default FormItemBase;
