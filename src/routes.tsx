import Index from './pages/Index';
import Preferences from './pages/Preferences';
import Learn from './pages/Learn';
import Mistakes from './pages/Mistakes';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: '首页',
    path: '/',
    element: <Index />
  },
  {
    name: '学习偏好',
    path: '/preferences',
    element: <Preferences />
  },
  {
    name: '开始学习',
    path: '/learn',
    element: <Learn />
  },
  {
    name: '错词本',
    path: '/mistakes',
    element: <Mistakes />
  }
];

export default routes;