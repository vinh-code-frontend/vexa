import type { Rule } from 'antd/es/form';

export const required = (message?: string): Rule => ({
  required: true,
  message: message || 'This is required field.',
});
