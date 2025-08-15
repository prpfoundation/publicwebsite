import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import DonationPage from '@/pages/DonationPage';
import ShopPage from '@/pages/ShopPage';
import BlogPage from '@/pages/BlogPage';
import MediaPage from '@/pages/MediaPage';
import ContactPage from '@/pages/ContactPage';
import CheckoutPage from '@/pages/CheckoutPage';
import LoginPage from '@/pages/LoginPage';
import SignupPage from '@/pages/SignupPage';
import AdminPanel from '@/pages/AdminPanel';
import OrdersPage from '@/pages/OrdersPage';
import UserOrdersPage from '@/pages/UserOrdersPage';
import OrderDetailPage from '@/pages/OrderDetailPage';
import WorkerOrderDetailPage from '@/pages/WorkerOrderDetailPage';
import ProductPage from '@/pages/ProductPage';
import DashboardPage from '@/pages/DashboardPage';
import ProfilePage from '@/pages/ProfilePage';
import { CartProvider } from '@/context/CartContext';
import { AuthProvider } from '@/context/AuthContext';
import RequireAuth from '@/components/RequireAuth';

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/donate" element={<DonationPage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/product/:id" element={<ProductPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/media" element={<MediaPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route
                  path="/admin"
                  element={
                    <RequireAuth role="admin">
                      <AdminPanel />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/orders"
                  element={
                    <RequireAuth role="worker">
                      <OrdersPage />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/orders/:id"
                  element={
                    <RequireAuth role="worker">
                      <WorkerOrderDetailPage />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/my-orders"
                  element={
                    <RequireAuth role="user">
                      <UserOrdersPage />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/my-orders/:id"
                  element={
                    <RequireAuth role="user">
                      <OrderDetailPage />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/dashboard"
                  element={
                    <RequireAuth role="admin|worker|user">
                      <DashboardPage />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <RequireAuth role="admin|worker|user">
                      <ProfilePage />
                    </RequireAuth>
                  }
                />
              </Routes>
            </main>
            <Footer />
            <Toaster />
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;