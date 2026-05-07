import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { Header } from './components/Header';
import { ServicesMenu } from './pages/ServicesMenu';
import { Login } from './pages/Login';
import { DataMarketMenu } from "./pages/DataMarketMenu";
import { DataProductAdminTool } from './pages/DataProductAdminTool';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-950 font-sans">
        <Header />
        
        <main className="flex-1 flex flex-col">
          <Routes>
            <Route 
              path="/login" 
              element={
                !isLoggedIn ? <Login onLogin={() => setIsLoggedIn(true)} /> : <Navigate to="/services" />
              } 
            />

            <Route 
              path="/services" 
              element={
                isLoggedIn ? <ServicesMenu /> : <Navigate to="/login" />
              } 
            />

            <Route 
              path="/services/data-marketplace" 
              element={
                isLoggedIn ? <DataMarketMenu /> : <Navigate to="/login" />
              } 
            />

            <Route 
              path="/services/data-marketplace/DP-admin" 
              element={
                isLoggedIn ? <DataProductAdminTool /> : <Navigate to="/login" />
              } 
            />

            <Route path="*" element={<Navigate to={isLoggedIn ? "/services" : "/login"} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}