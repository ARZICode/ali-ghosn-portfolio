import { Navigate, Route, Routes } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import Loader from '../components/common/Loader/Loader';
import HomePage from '../pages/HomePage/HomePage';
import AdminLoginPage from '../pages/AdminLoginPage/AdminLoginPage';
import AdminDashboardPage from '../pages/AdminDashboardPage/AdminDashboardPage';

const ADMIN_BASE = import.meta.env.VITE_ADMIN_PATH || '/ag-portal-9x2';

function ProtectedAdminRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: '48px' }}>
        <Loader />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={`${ADMIN_BASE}/login`} replace />;
  }

  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path={`${ADMIN_BASE}/login`} element={<AdminLoginPage />} />
      <Route
        path={ADMIN_BASE}
        element={
          <ProtectedAdminRoute>
            <AdminDashboardPage />
          </ProtectedAdminRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}