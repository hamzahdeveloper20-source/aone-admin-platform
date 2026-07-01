import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import LoginPage from './pages/auth/LoginPage';
import SetupPage from './pages/setup/SetupPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManagerDashboard from './pages/manager/ManagerDashboard';
import UnauthorizedPage from './pages/shared/UnauthorizedPage';
import {
  PrivateRoute,
  SetupRoute,
  RoleBasedRedirect,
  RootRedirect,
} from './routes/ProtectedRoute';
import { ROLES } from '@aone/shared';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<RootRedirect />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/unauthorized" element={<UnauthorizedPage />} />

              <Route element={<SetupRoute />}>
                <Route path="/setup" element={<SetupPage />} />
              </Route>

              <Route path="/dashboard" element={<RoleBasedRedirect />} />

              <Route element={<PrivateRoute allowedRoles={[ROLES.SUPER_ADMIN]} />}>
                <Route path="/admin/*" element={<AdminDashboard />} />
              </Route>

              <Route element={<PrivateRoute allowedRoles={[ROLES.MANAGER]} />}>
                <Route path="/manager/*" element={<ManagerDashboard />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
