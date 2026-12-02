import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ToastContainer } from './components/ToastContainer';
import { AppProvider, useApp } from './context/AppContext';
import { LoginPage } from './pages/LoginPage';
import { AdminAnalyticsPage } from './pages/admin/AdminAnalyticsPage';
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminPaymentsPage } from './pages/admin/AdminPaymentsPage';
import { AdminReviewsPage } from './pages/admin/AdminReviewsPage';
import { AdminTasksPage } from './pages/admin/AdminTasksPage';
import { AdminWorkersPage } from './pages/admin/AdminWorkersPage';
import { BrowseTasksPage } from './pages/worker/BrowseTasksPage';
import { MyTasksPage } from './pages/worker/MyTasksPage';
import { ProfilePage } from './pages/worker/ProfilePage';
import { SubmitWorkPage } from './pages/worker/SubmitWorkPage';
import { WalletPage } from './pages/worker/WalletPage';
import { WorkerDashboardPage } from './pages/worker/WorkerDashboardPage';
import { UserRole } from './types';

function RoleRoute({
  allowedRole,
  children,
}: {
  allowedRole: UserRole;
  children: React.ReactNode;
}) {
  const { currentRole } = useApp();
  if (!currentRole) {
    return <Navigate to="/login" replace />;
  }
  if (currentRole !== allowedRole) {
    return (
      <Navigate
        to={currentRole === 'worker' ? '/worker/dashboard' : '/admin/overview'}
        replace
      />
    );
  }
  return <>{children}</>;
}

function HomeRedirect() {
  const { currentRole } = useApp();
  if (currentRole === 'worker') return <Navigate to="/worker/dashboard" replace />;
  if (currentRole === 'admin') return <Navigate to="/admin/overview" replace />;
  return <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Worker Portal Routes */}
          <Route
            path="/worker/dashboard"
            element={
              <RoleRoute allowedRole="worker">
                <WorkerDashboardPage />
              </RoleRoute>
            }
          />
          <Route
            path="/worker/browse"
            element={
              <RoleRoute allowedRole="worker">
                <BrowseTasksPage />
              </RoleRoute>
            }
          />
          <Route
            path="/worker/my-tasks"
            element={
              <RoleRoute allowedRole="worker">
                <MyTasksPage />
              </RoleRoute>
            }
          />
          <Route
            path="/worker/submit/:assignmentId"
            element={
              <RoleRoute allowedRole="worker">
                <SubmitWorkPage />
              </RoleRoute>
            }
          />
          <Route
            path="/worker/wallet"
            element={
              <RoleRoute allowedRole="worker">
                <WalletPage />
              </RoleRoute>
            }
          />
          <Route
            path="/worker/profile"
            element={
              <RoleRoute allowedRole="worker">
                <ProfilePage />
              </RoleRoute>
            }
          />

          {/* Admin Console Routes */}
          <Route
            path="/admin/overview"
            element={
              <RoleRoute allowedRole="admin">
                <AdminOverviewPage />
              </RoleRoute>
            }
          />
          <Route
            path="/admin/tasks"
            element={
              <RoleRoute allowedRole="admin">
                <AdminTasksPage />
              </RoleRoute>
            }
          />
          <Route
            path="/admin/reviews"
            element={
              <RoleRoute allowedRole="admin">
                <AdminReviewsPage />
              </RoleRoute>
            }
          />
          <Route
            path="/admin/workers"
            element={
              <RoleRoute allowedRole="admin">
                <AdminWorkersPage />
              </RoleRoute>
            }
          />
          <Route
            path="/admin/payments"
            element={
              <RoleRoute allowedRole="admin">
                <AdminPaymentsPage />
              </RoleRoute>
            }
          />
          <Route
            path="/admin/analytics"
            element={
              <RoleRoute allowedRole="admin">
                <AdminAnalyticsPage />
              </RoleRoute>
            }
          />

          <Route path="*" element={<HomeRedirect />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
}
