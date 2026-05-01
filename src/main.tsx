import '@/lib/errorReporter';
import { enableMapSet } from "immer";
enableMapSet();
import React, { StrictMode, Suspense } from 'react'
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
import LoginPage from '@/pages/admin/LoginPage';
// Lazy loading admin pages
const MembersPage = React.lazy(() => import('@/pages/admin/MembersPage'));
const EventsPage = React.lazy(() => import('@/pages/admin/EventsPage'));
const PrayersPage = React.lazy(() => import('@/pages/admin/PrayersPage'));
const MinistriesPage = React.lazy(() => import('@/pages/admin/MinistriesPage'));
const FinancePage = React.lazy(() => import('@/pages/admin/FinancePage'));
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
    path: "/admin/login",
    element: <LoginPage />,
    errorElement: <RouteErrorBoundary />
  },
  {
    path: "/admin",
    element: <AdminLayout><Suspense fallback={<div className="p-8">Carregando...</div>}><Outlet /></Suspense></AdminLayout>,
    errorElement: <RouteErrorBoundary />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "membros", element: <MembersPage /> },
      { path: "agenda", element: <EventsPage /> },
      { path: "oracao", element: <PrayersPage /> },
      { path: "ministerios", element: <MinistriesPage /> },
      { path: "financas", element: <FinancePage /> }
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