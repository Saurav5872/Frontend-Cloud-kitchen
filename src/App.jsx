import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Customer Pages
import Home from './pages/Home';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Login from './pages/Login';
import Signup from './pages/Signup';
import MyOrders from './pages/MyOrders';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <Toaster position="top-right" />
          
          <Routes>
            {/* Customer Routes */}
            <Route path="/" element={
              <>
                <Navbar />
                <Home />
              </>
            } />
            
            <Route path="/menu" element={
              <>
                <Navbar />
                <Menu />
              </>
            } />
            
            <Route path="/cart" element={
              <>
                <Navbar />
                <Cart />
              </>
            } />
            
            <Route path="/checkout" element={
              <>
                <Navbar />
                <Checkout />
              </>
            } />
            
            <Route path="/order-success/:orderId" element={
              <>
                <Navbar />
                <OrderSuccess />
              </>
            } />

            <Route path="/login" element={
              <>
                <Navbar />
                <Login />
              </>
            } />

            <Route path="/signup" element={
              <>
                <Navbar />
                <Signup />
              </>
            } />

            <Route path="/my-orders" element={
              <>
                <Navbar />
                <MyOrders />
              </>
            } />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            
            <Route path="/admin/dashboard" element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/admin/products" element={
              <ProtectedRoute>
                <AdminProducts />
              </ProtectedRoute>
            } />
            
            <Route path="/admin/orders" element={
              <ProtectedRoute>
                <AdminOrders />
              </ProtectedRoute>
            } />

            {/* Redirect /admin to dashboard or login */}
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

            {/* 404 Route */}
            <Route path="*" element={
              <>
                <Navbar />
                <div className="min-h-screen flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
                    <p className="text-xl text-gray-600 mb-6">Page not found</p>
                    <a href="/" className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition">
                      Go Home
                    </a>
                  </div>
                </div>
              </>
            } />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
