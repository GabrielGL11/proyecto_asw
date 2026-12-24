import { AccountsPage } from './pages/AccountsPage';
import { ApplicationDetailPage } from './pages/ApplicationDetailPage';
import { RegisterPage } from './pages/RegisterPage';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ScholarshipDetailPage } from './pages/ScholarshipDetailPage';
import { ScholarshipsPage } from './pages/ScholarshipsPage';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/becas" replace />} />
        <Route path="registro" element={<RegisterPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="becas" element={<ScholarshipsPage />} />
        <Route path="becas/:id" element={<ScholarshipDetailPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="solicitudes" element={<ApplicationsPage />} />
          <Route path="solicitudes/:id" element={<ApplicationDetailPage />} />
          <Route path="cuentas" element={<AccountsPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
