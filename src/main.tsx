import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  lazyRouteComponent,
} from '@tanstack/react-router';

import HeaderEl from './components/Header';
import FooterEl from './components/Footer';
import App from './App';

import './styles/fonts.css';
import './styles/style.css';

const rootRoute = createRootRoute({
  component: () => (
    <div className='bg-[radial-gradient(circle,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-size-[24px_24px]'>
      <HeaderEl />
      <main className='grow flex flex-col justify-center'>
        <div className='flex flex-col justify-center'>
          <Outlet />
        </div>
      </main>
      <FooterEl />
    </div>
  ),
});

const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/product',
  component: lazyRouteComponent(() => import('./pages/ProductPage')),
});

const dataVizRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/data-viz',
  component: lazyRouteComponent(() => import('./pages/DataVizPage')),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: App,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  productRoute,
  dataVizRoute,
]);

const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

const rootElement = document.getElementById('root');
if (rootElement && !rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}
