import type { FormProps } from 'antd';
import { Button, Form, Input, Select } from 'antd';
import type { CreateProductRequest } from '@/api/generated/query/model';
import { useGetApiAdminBrands, useGetApiAdminCategories } from '@/api';
import { FormItemBase } from '@/shared/components';
import { required } from '@/shared/validation';
import { useEffect } from 'react';
import slugify from 'slugify';

const onFinish: FormProps<CreateProductRequest>['onFinish'] = (values) => {
  console.log('Success:', values);
};

const onFinishFailed: FormProps<CreateProductRequest>['onFinishFailed'] = (errorInfo) => {
  console.log('Failed:', errorInfo);
};

const FormItem = FormItemBase<CreateProductRequest>;

const ProductBasicForm: React.FC = () => {
  const { data: brandResponse, isFetching: isFetchingBrand } = useGetApiAdminBrands({
    isActive: true,
    pageSize: 20,
    page: 1,
  });
  const { data: categoryResponse, isFetching: isFetchingCategory } = useGetApiAdminCategories({
    pageSize: 20,
    skip: 0,
  });

  const brands = brandResponse?.items ?? [];
  const categories = categoryResponse?.items ?? [];

  const [form] = Form.useForm<CreateProductRequest>();

  const productName = Form.useWatch('name', form);

  useEffect(() => {
    if (!productName) {
      return;
    }

    form.setFieldValue('slug', slugify(productName, { lower: true, strict: true }));
  }, [productName, form]);

  return (
    <Form
      name="basic"
      form={form}
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      style={{ maxWidth: 600 }}
      initialValues={{ remember: true }}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
    >
      <FormItem label="Name" name="name" rules={[required()]}>
        <Input />
      </FormItem>
      <FormItem label="Brand" name="brandId" rules={[required()]}>
        <Select
          placeholder="Select brand"
          loading={isFetchingBrand}
          allowClear
          options={brands.map((item) => ({
            value: item.id,
            label: item.name,
          }))}
        />
      </FormItem>
      <FormItem label="Category" name="categoryId">
        <Select
          placeholder="Select category"
          loading={isFetchingCategory}
          allowClear
          options={categories.map((item) => ({
            value: item.id,
            label: item.name,
          }))}
        />
      </FormItem>
      <FormItem label="Description" name="description">
        <Input />
      </FormItem>
      <FormItem label="Product Code" name="code" rules={[required()]}>
        <Input />
      </FormItem>
      <FormItem label="Product Slug" name="slug" rules={[required()]}>
        <Input />
      </FormItem>
      <Form.Item label={null}>
        <Button type="primary" htmlType="submit">
          Submit
        </Button>
      </Form.Item>
    </Form>
  );
};
export default ProductBasicForm;
