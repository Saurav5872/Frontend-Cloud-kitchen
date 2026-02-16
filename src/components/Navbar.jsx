import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, UtensilsCrossed, Menu, X, User, LogOut, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { getCartCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const cartCount = getCartCount();

  const handleLogout = () => {
    logout();
    setSidebarOpen(false);
    navigate('/');
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const isAdmin = user?.role === 'admin';

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={closeSidebar}
        ></div>
      )}

      {/* Main Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden text-gray-700 hover:text-primary"
            >
              <Menu size={24} />
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <UtensilsCrossed className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-gray-800 hidden sm:inline">Cloud Kitchen</span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-6">
              <Link to="/" className="text-gray-700 hover:text-primary transition font-medium">
                Home
              </Link>
              <Link to="/menu" className="text-gray-700 hover:text-primary transition font-medium">
                Menu
              </Link>
              {isAuthenticated && (
                <Link to="/my-orders" className="text-gray-700 hover:text-primary transition font-medium">
                  My Orders
                </Link>
              )}
              {isAdmin && (
                <Link to="/admin/dashboard" className="text-gray-700 hover:text-primary transition font-medium">
                  Admin
                </Link>
              )}
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-4">
              {/* Cart Icon */}
              <Link to="/cart" className="relative">
                <ShoppingCart className="h-6 w-6 text-gray-700 hover:text-primary transition" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* User Menu - Desktop */}
              {isAuthenticated ? (
                <div className="hidden md:flex items-center space-x-2">
                  <div className="flex items-center space-x-2 text-gray-700">
                    <User size={20} />
                    <span className="font-medium">{user?.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-red-600 hover:text-red-700 ml-2"
                    title="Logout"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              ) : (
                <div className="hidden md:flex items-center space-x-3">
                  <Link
                    to="/login"
                    className="text-gray-700 hover:text-primary transition font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-red-600 transition"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-white shadow-2xl z-50 transform transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:hidden
      `}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex justify-between items-center p-4 border-b">
            <div className="flex items-center space-x-2">
              <UtensilsCrossed className="h-6 w-6 text-primary" />
              <span className="font-bold text-gray-800">Cloud Kitchen</span>
            </div>
            <button onClick={closeSidebar} className="text-gray-500">
              <X size={24} />
            </button>
          </div>

          {/* User Info */}
          {isAuthenticated && (
            <div className="p-4 bg-gray-50 border-b">
              <div className="flex items-center space-x-2">
                <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-semibold">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{user?.name}</p>
                  <p className="text-xs text-gray-600">{user?.email}</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <Link
              to="/"
              onClick={closeSidebar}
              className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg mb-2 transition"
            >
              <span className="font-medium">Home</span>
            </Link>
            <Link
              to="/menu"
              onClick={closeSidebar}
              className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg mb-2 transition"
            >
              <span className="font-medium">Menu</span>
            </Link>
            {isAuthenticated && (
              <Link
                to="/my-orders"
                onClick={closeSidebar}
                className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg mb-2 transition"
              >
                <Package size={20} />
                <span className="font-medium">My Orders</span>
              </Link>
            )}
            {isAdmin && (
              <Link
                to="/admin/dashboard"
                onClick={closeSidebar}
                className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg mb-2 transition"
              >
                <span className="font-medium">Admin Panel</span>
              </Link>
            )}
          </nav>

          {/* Auth Buttons */}
          <div className="p-4 border-t">
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center space-x-2 bg-red-500 text-white py-3 rounded-lg font-medium hover:bg-red-600 transition"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            ) : (
              <div className="space-y-2">
                <Link
                  to="/login"
                  onClick={closeSidebar}
                  className="block w-full text-center border-2 border-primary text-primary py-3 rounded-lg font-medium hover:bg-primary hover:text-white transition"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={closeSidebar}
                  className="block w-full text-center bg-primary text-white py-3 rounded-lg font-medium hover:bg-red-600 transition"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
