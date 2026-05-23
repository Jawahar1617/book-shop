import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PublishBookPage from './pages/PublishBookPage';
import ViewBooksPage from './pages/ViewBooksPage';
import BuyBooksPage from './pages/BuyBooksPage';
import ProfilePage from './pages/ProfilePage';
import LoadingScreen from './components/LoadingScreen';
import './index.css';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  return user ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  return !user ? children : <Navigate to="/" replace />;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
      <Route path="/about" element={<ProtectedRoute><AboutPage /></ProtectedRoute>} />
      <Route path="/publish" element={<ProtectedRoute><PublishBookPage /></ProtectedRoute>} />
      <Route path="/books" element={<ProtectedRoute><ViewBooksPage /></ProtectedRoute>} />
      <Route path="/buy" element={<ProtectedRoute><BuyBooksPage /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1a1a3e',
              color: '#e9d5ff',
              border: '1px solid rgba(107,33,168,0.5)',
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: '15px',
              fontWeight: '500',
            },
            success: {
              iconTheme: { primary: '#10b981', secondary: '#1a1a3e' }
            },
            error: {
              iconTheme: { primary: '#ef4444', secondary: '#1a1a3e' }
            }
          }}
        />
      </Router>
    </AuthProvider>
  );
}

export default App;