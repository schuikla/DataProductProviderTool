import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Header } from './components/Header';
import { ServicesMenu } from './pages/ServicesMenu';
import { Login } from './pages/Login';
import { DataMarketMenu } from "./pages/DataMarketMenu";
import { DataProductProviderTool } from './pages/DataProductProviderTool';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AlertProvider } from './contexts/AlertProvider';

export default function App() {
  return (
    <AlertProvider>
      <BrowserRouter>
        <AuthProvider>
          <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
            <Header />

            <main className="flex-1 flex flex-col">
              <Routes>
                <Route path="/login" element={<Login />} />

                <Route element={<ProtectedRoute />}>
                  <Route path="/services" element={<ServicesMenu />} />
                  <Route path="/services/data-marketplace" element={<DataMarketMenu />} />
                  <Route path="/services/data-marketplace/data-product-provider-tool" element={<DataProductProviderTool />} />

                  <Route path="/" element={<Navigate to="/services/data-marketplace/data-product-provider-tool" replace />} />
                  <Route path="*" element={<Navigate to="/services/data-marketplace/data-product-provider-tool" replace />} />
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
      <main className="flex-1 flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-lg font-semibold">Loading...</span>
        </div>
      </main>
    );
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}