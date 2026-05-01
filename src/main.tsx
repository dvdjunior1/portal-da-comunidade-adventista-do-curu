import '@/lib/errorReporter';
import { enableMapSet } from "immer";
enableMapSet();
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
  Outlet
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { RouteErrorBoundary } from '@/components/RouteErrorBoundary';
import '@/index.css'
import { HomePage } from '@/pages/HomePage';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { AdminLayout } from '@/pages/admin/AdminLayout';
import { DashboardPage } from '@/pages/admin/DashboardPage';
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    }
  }
});
const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout><Outlet /></PublicLayout>,
    errorElement: <RouteErrorBoundary />,
    children: [
      { index: true, element: <HomePage /> }
    ]
  },
  {
    path: "/admin",
    element: <AdminLayout><Outlet /></AdminLayout>,
    errorElement: <RouteErrorBoundary />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "membros", element: <div className="p-8">Membros em breve</div> },
      { path: "agenda", element: <div className="p-8">Agenda em breve</div> },
      { path: "oracao", element: <div className="p-8">Pedidos de Oração em breve</div> }
    ]
  }
]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
    </QueryClientProvider>
  </StrictMode>,
)