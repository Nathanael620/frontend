import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { ProtectedRoute, RoleRoute } from '../components/ProtectedRoute';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import Sales from '../pages/Sales';
import Produits from '../pages/Produits';
import Clients from '../pages/Clients';
import Fournisseurs from '../pages/Fournisseurs';
import Unauthorized from '../pages/Unauthorized';

const AppRoutes = () => {
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    navigate('/dashboard');
  };

  return (
    <AuthProvider onLoginSuccess={handleLoginSuccess}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/produits" element={<Produits />} />

          <Route element={<RoleRoute allowedRoles={['ADMIN', 'PROPRIETAIRE']} />}>
            <Route path="/clients" element={<Clients />} />
            <Route path="/fournisseurs" element={<Fournisseurs />} />
          </Route>

          <Route element={<RoleRoute allowedRoles={['VENDEUR', 'ADMIN']} />}>
            <Route path="/sales" element={<Sales />} />
          </Route>

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AuthProvider>
  );
};

export default AppRoutes;
