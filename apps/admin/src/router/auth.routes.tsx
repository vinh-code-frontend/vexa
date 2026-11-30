import type { RouteObject } from 'react-router';

import {
  ForgotPasswordPage,
  LoginPage,
  ResetLinkSentPage,
  ResetPasswordSuccessPage,
  SetNewPasswordPage,
} from '@/features/auth';

export const authRoutes: RouteObject[] = [
  {
    path: 'login',
    element: <LoginPage />,
  },
  {
    path: 'forgot-password',
    element: <ForgotPasswordPage />,
  },
  {
    path: 'reset-token',
    element: <SetNewPasswordPage />,
  },
  {
    path: 'reset-link-sent',
    element: <ResetLinkSentPage />,
  },
  {
    path: 'reset-password-success',
    element: <ResetPasswordSuccessPage />,
  },
];
