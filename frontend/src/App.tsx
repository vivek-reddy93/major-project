import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import ReliefDashboard from './pages/ReliefDashboard';
import Login from './pages/Login';
import './App.css';
import { MockAuthProvider, useMockAuth } from './context/MockAuthContext';
import { AlertProvider } from './context/AlertContext';

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useMockAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// Wrapper ensuring user props are passed (since dashboards expect them)
const DashboardWrapper = ({ Component }: { Component: any }) => {
  const { user, signOut } = useMockAuth();
  return <Component user={user} signOut={signOut} />;
};

function App() {
  return (
    <MockAuthProvider>
      <AlertProvider>
        <Router>
          <Navbar />
          <div className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <DashboardWrapper Component={AdminDashboard} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/relief"
                element={
                  <ProtectedRoute>
                    <DashboardWrapper Component={ReliefDashboard} />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </div>
        </Router>
      </AlertProvider>
    </MockAuthProvider>
  );
}

export default App;
