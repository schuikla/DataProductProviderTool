import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Header } from './components/Header';
import { ServicesMenu } from './pages/ServicesMenu';
import { Login } from './pages/Login';
import { DataMarketMenu } from "./pages/DataMarketMenu";
import { DataProductAdminTool } from './pages/DataProductAdminTool';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AlertProvider } from './contexts/AlertProvider';

export default function App() {
  return (
    <AlertProvider>
      <BrowserRouter>
        <AuthProvider>
          <div className="min-h-screen flex flex-col bg-slate-950 font-sans">
            <Header />

            <main className="flex-1 flex flex-col">
              <Routes>
                <Route path="/login" element={<Login />} />

                <Route element={<ProtectedRoute />}>
                  <Route path="/services" element={<ServicesMenu />} />
                  <Route path="/services/data-marketplace" element={<DataMarketMenu />} />
                  <Route path="/services/data-marketplace/DP-admin" element={<DataProductAdminTool />} />

                  <Route path="*" element={<Navigate to="/services" replace />} />
                </Route>
              </Routes>
            </main>
          </div>
        </AuthProvider>
      </BrowserRouter>
    </AlertProvider>
  );
}

export function ProtectedRoute() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <main className="flex-1 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-lg font-medium">Loading...</span>
        </div>
      </main>
    );
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}