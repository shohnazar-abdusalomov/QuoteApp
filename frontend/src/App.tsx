import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from './hooks/useAppDispatch';
import { getMe } from './store/slices/authSlice';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Quotes from './pages/Quotes';
import MyQuotes from './pages/MyQuotes';
import AddQuote from './pages/AddQuote';

const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, accessToken } = useAppSelector((state) => state.auth);

  useEffect(() => {
    // Try to get user profile if token exists
    if (accessToken && !isAuthenticated) {
      dispatch(getMe());
    }
  }, [dispatch, accessToken, isAuthenticated]);

  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />
      <Route
        path="/quotes"
        element={
          <Layout>
            <Quotes />
          </Layout>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route
        path="/my-quotes"
        element={
          <ProtectedRoute>
            <Layout>
              <MyQuotes />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-quote"
        element={
          <ProtectedRoute>
            <Layout>
              <AddQuote />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* 404 Redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
