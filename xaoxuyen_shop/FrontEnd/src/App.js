import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import Layout from './components/Layout';
import AdminLayout from './components/AdminLayout';

// Auth Pages
import Login from './features/auth/pages/Login';
import Register from './features/auth/pages/Register';
import ForgotPassword from './features/auth/pages/ForgotPassword';

// Shop Pages
import HomePage from './features/info/pages/HomePage';
import UserProfile from './features/info/pages/UserProfile';
import AboutUs from './features/info/pages/AboutUs';
import PrivacyPolicy from './features/info/pages/PrivacyPolicy';
import TermsOfService from './features/info/pages/TermsOfService';

// Catalog Pages
import CostumeCategory from './features/catalog/pages/CostumeCategory';
import CostumeDetail from './features/catalog/pages/CostumeDetail';
import Wishlist from './features/catalog/pages/Wishlist';

// Cart & Checkout
import Cart from './features/cart/pages/Cart';
import Checkout from './features/checkout/pages/Checkout';

// Orders & Tailoring
import PurchaseHistory from './features/orders/pages/PurchaseHistory';
import CustomTailoring from './features/tailoring/pages/CustomTailoring';
import Settings from './features/info/pages/Settings';

// Admin Pages
import AdminDashboard from './features/admin/pages/AdminDashboard';
import UserManagement from './features/admin/pages/UserManagement';
import OrderManagement from './features/admin/pages/OrderManagement';
import InventoryManagement from './features/admin/pages/InventoryManagement';
import AdminDetail from './features/admin/pages/AdminDetail';
import SystemSettings from './features/admin/pages/SystemSettings';
import SystemSettingsY from './features/admin/pages/SystemSettingsY';
import AddressInfo from './features/info/pages/AddressInfo';
import { ToastContainer } from './components/Toast';
import { InfoProvider } from './features/info/context/InfoContext';
import { OrdersProvider } from './features/orders/context/OrdersContext';
import { TailoringProvider } from './features/tailoring/context/TailoringContext';
import { AuthProvider } from './features/auth/context/AuthContext';
import { CartProvider } from './features/cart/context/CartContext';
import { CatalogProvider } from './features/catalog/context/CatalogContext';
import { initAppearance } from './features/info/hooks/useAppearance';

// Áp dụng cài đặt giao diện (theme, cỡ chữ) đã lưu trước khi render
initAppearance();

function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <AuthProvider>
        <InfoProvider>
          <OrdersProvider>
            <TailoringProvider>
              <CartProvider>
                <CatalogProvider>
                  <Routes>
                    {/* Auth Routes (Standalone layouts) */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />

                    {/* Shop Routes (Wrapped in standard Navbar/Footer Layout) */}
                    <Route path="/" element={<Layout />}>
                      <Route index element={<HomePage />} />
                      <Route path="about" element={<AboutUs />} />
                      <Route path="privacy" element={<PrivacyPolicy />} />
                      <Route path="terms" element={<TermsOfService />} />

                      <Route path="costumes" element={<CostumeCategory />} />
                      <Route path="costumes/:id" element={<CostumeDetail />} />
                      <Route path="wishlist" element={<Wishlist />} />

                      <Route path="cart" element={<Cart />} />
                      <Route path="checkout" element={<Checkout />} />

                      <Route path="profile" element={<UserProfile />} />
                      <Route path="orders" element={<PurchaseHistory />} />
                      <Route path="tailoring" element={<CustomTailoring />} />
                      <Route path="address" element={<AddressInfo />} />
                      <Route path="settings" element={<Settings />} />
                    </Route>

                    {/* Admin Routes (Wrapped in sidebar/header AdminLayout) */}
                    <Route path="/admin" element={<AdminLayout />}>
                      <Route index element={<AdminDashboard />} />
                      <Route path="users" element={<UserManagement />} />
                      <Route path="orders" element={<OrderManagement />} />
                      <Route path="inventory" element={<InventoryManagement />} />
                      <Route path="inventory/:id" element={<AdminDetail />} />
                      <Route path="settings" element={<SystemSettings />} />
                      <Route path="settings-y" element={<SystemSettingsY />} />
                    </Route>

                    {/* Fallback to homepage */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </CatalogProvider>
              </CartProvider>
            </TailoringProvider>
          </OrdersProvider>
        </InfoProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
