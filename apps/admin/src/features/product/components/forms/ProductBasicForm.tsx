import type { FormProps } from 'antd';
import { Button, Form, Input, Select, Space } from 'antd';
import type {
  BrandResponse,
  CategoryResponse,
  CreateProductRequest,
} from '@/api/generated/query/model';
import { useGetApiAdminBrands, useGetApiAdminCategories, usePostApiAdminProducts } from '@/api';
import { FormItemBase } from '@/shared/components';
import { required } from '@/shared/validation';
import { useEffect } from 'react';
import slugify from 'slugify';

const onFinishFailed: FormProps<CreateProductRequest>['onFinishFailed'] = (errorInfo) => {
  console.log('Failed:', errorInfo);
};

const mapOptions = (input?: BrandResponse[] | CategoryResponse[]) =>
  input?.map((item) => ({ label: item.name, value: item.id })) ?? [];

const FormItem = FormItemBase<CreateProductRequest>;

const useProductBasicForm = () => {
  const [form] = Form.useForm<CreateProductRequest>();
  const productName = Form.useWatch('name', form);

  const { data: brandResponse, isFetching: isFetchingBrand } = useGetApiAdminBrands({
    isActive: true,
    pageSize: 20,
    page: 1,
  });
  const { data: categoryResponse, isFetching: isFetchingCategory } = useGetApiAdminCategories({
    pageSize: 20,
    skip: 0,
  });

  // const { mutate, isPending } = usePostApiAdminProducts();

  const onSubmit = (values: CreateProductRequest) => {
    console.log('Success:', values);
  };

  useEffect(() => {
    if (!productName) {
      return;
    }

    form.setFieldValue('slug', slugify(productName, { lower: true, strict: true }));
  }, [productName, form]);

  return {
    form,
    isFetchingCategory,
    brand: {
      isFetching: isFetchingBrand,
      list: mapOptions(brandResponse?.items),
    },
    category: {
      isFetching: isFetchingCategory,
      list: mapOptions(categoryResponse?.items),
    },
    handleSave: () => form.submit(),
    onSubmit,
  };
};

const ProductBasicForm = () => {
  const { form, onSubmit, brand, category, handleSave } = useProductBasicForm();

  return (
    <Form
      name="basic"
      form={form}
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      style={{ maxWidth: 600 }}
      initialValues={{ remember: true }}
      onFinish={onSubmit}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
    >
      <FormItem label="Name" name="name" rules={[required()]}>
        <Input />
      </FormItem>
      <FormItem label="Brand" name="brandId" rules={[required()]}>
        <Select
          placeholder="Select brand"
          loading={brand.isFetching}
          allowClear
          options={brand.list}
        />
      </FormItem>
      <FormItem label="Category" name="categoryId">
        <Select
          placeholder="Select category"
          loading={category.isFetching}
          allowClear
          options={category.list}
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
      <Space>
        <Button type="primary" onClick={handleSave}>
          Save
        </Button>
        <Button type="primary" onClick={handleSave}>
          Save & Next
        </Button>
      </Space>
    </Form>
  );
};
export default ProductBasicForm;
