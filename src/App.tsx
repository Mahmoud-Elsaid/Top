import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ToastProvider } from '@/components/ui/Toast';
import ScrollToTop from '@/components/shared/ScrollToTop';

// Providers
import { CartUIProvider } from '@/components/providers/CartUIProvider';

// Components
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import { AuthGuard } from '@/components/shared/AuthGuard';

// Pages
import HomePage from '@/pages/HomePage';
import ProductsPage from '@/pages/ProductsPage';
import ProductDetailPage from '@/pages/ProductDetailPage';
import CartPage from '@/pages/CartPage';
import CheckoutPage from '@/pages/CheckoutPage';
import OrderSuccessPage from '@/pages/OrderSuccessPage';
import BlogPage from '@/pages/BlogPage';
import BlogDetailPage from '@/pages/BlogDetailPage';
import AboutPage from '@/pages/AboutPage';
import ContactPage from '@/pages/ContactPage';
import CategoryPage from '@/pages/CategoryPage';
import PrivacyPage from '@/pages/PrivacyPage';
import TermsPage from '@/pages/TermsPage';
import ReturnsPage from '@/pages/ReturnsPage';
import WishlistPage from '@/pages/WishlistPage';

// Auth Pages
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import ForgotPasswordPage from '@/pages/ForgotPasswordPage';
import ResetPasswordPage from '@/pages/ResetPasswordPage';
import VerifyEmailPage from '@/pages/VerifyEmailPage';
import VerifyOTPPage from '@/pages/VerifyOTPPage';

// Dashboard imports
import { AuthProvider } from '@/dashboard/contexts/AuthContext';
import { SettingsProvider } from '@/dashboard/contexts/SettingsContext';
import { ThemeProvider } from '@/dashboard/contexts/ThemeContext';
import { DashboardLayout } from '@/dashboard/components/layout';
import { ProtectedRoute } from '@/dashboard/components/auth/ProtectedRoute';
import { Toaster as DashboardToaster } from '@/dashboard/components/ui/toaster';
import { Toaster as SonnerToaster } from '@/dashboard/components/ui/sonner';
import { TooltipProvider } from '@/dashboard/components/ui/tooltip';

// Dashboard Pages
import { DashboardHome } from '@/dashboard/pages/DashboardHome';
import { ProductList } from '@/dashboard/pages/products/ProductList';
import { ProductForm } from '@/dashboard/pages/products/ProductForm';
import { ProductDetails } from '@/dashboard/pages/products/ProductDetails';
import { ProductReviews } from '@/dashboard/pages/products/ProductReviews';
import { CategoryList } from '@/dashboard/pages/categories/CategoryList';
import { CategoryForm } from '@/dashboard/pages/categories/CategoryForm';
import { BlogList } from '@/dashboard/pages/blog/BlogList';
import { BlogForm } from '@/dashboard/pages/blog/BlogForm';
import { BlogDetails } from '@/dashboard/pages/blog/BlogDetails';
import { GeneralSettings } from '@/dashboard/pages/settings/GeneralSettings';
import { SocialSettingsPage } from '@/dashboard/pages/settings/SocialSettingsPage';
import { UsersPage } from '@/dashboard/pages/admin/UsersPage';
import { PermissionsPage } from '@/dashboard/pages/admin/PermissionsPage';
import { AccessDenied } from '@/dashboard/pages/AccessDenied';
import { OrderList, OrderDetails } from '@/dashboard/pages/orders';

// Layout
const MainLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex flex-col min-h-screen font-cairo bg-[#faf9f6] dark:bg-[#121212] text-[#1a1a1a] dark:text-gray-100 transition-colors duration-300">
    <Header />
    <main className="flex-grow pt-[72px]">
      {children}
    </main>
    <Footer />
  </div>
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

import OrganizationSchema from '@/components/shared/OrganizationSchema';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <BrowserRouter>
          <AuthProvider>
            <ThemeProvider>
              <SettingsProvider>
                <TooltipProvider>
                  <CartUIProvider>
                    <ToastProvider>
                      <OrganizationSchema />
                      <CartDrawer />
                      <DashboardToaster />
                      <SonnerToaster />
                      <ScrollToTop label="العودة للأعلى" />
                      <Routes>
                        {/* ... */}
                        {/* ... routes ... */}
                        {/* Main Site Routes */}
                        <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
                        <Route path="/categories" element={<MainLayout><CategoryPage /></MainLayout>} />
                        <Route path="/products" element={<MainLayout><ProductsPage /></MainLayout>} />
                        <Route path="/products/:slug" element={<MainLayout><ProductDetailPage /></MainLayout>} />
                        <Route path="/cart" element={<MainLayout><AuthGuard><CartPage /></AuthGuard></MainLayout>} />
                        <Route path="/checkout" element={<MainLayout><AuthGuard><CheckoutPage /></AuthGuard></MainLayout>} />
                        <Route path="/order/success" element={<MainLayout><OrderSuccessPage /></MainLayout>} />
                        <Route path="/blog" element={<MainLayout><BlogPage /></MainLayout>} />
                        <Route path="/blog/:slug" element={<MainLayout><BlogDetailPage /></MainLayout>} />
                        <Route path="/about" element={<MainLayout><AboutPage /></MainLayout>} />
                        <Route path="/contact" element={<MainLayout><ContactPage /></MainLayout>} />
                        <Route path="/privacy" element={<MainLayout><PrivacyPage /></MainLayout>} />
                        <Route path="/terms" element={<MainLayout><TermsPage /></MainLayout>} />
                        <Route path="/returns" element={<MainLayout><ReturnsPage /></MainLayout>} />
                        <Route path="/wishlist" element={<MainLayout><AuthGuard><WishlistPage /></AuthGuard></MainLayout>} />

                        {/* Auth Routes */}
                        <Route path="/login" element={<MainLayout><LoginPage /></MainLayout>} />
                        <Route path="/register" element={<MainLayout><RegisterPage /></MainLayout>} />
                        <Route path="/forgot-password" element={<MainLayout><ForgotPasswordPage /></MainLayout>} />
                        <Route path="/reset-password" element={<MainLayout><ResetPasswordPage /></MainLayout>} />
                        <Route path="/verify-email" element={<MainLayout><VerifyEmailPage /></MainLayout>} />
                        <Route path="/verify-otp" element={<MainLayout><VerifyOTPPage /></MainLayout>} />

                        {/* Dashboard Routes - Protected */}
                        <Route path="/dashboard/access-denied" element={<AccessDenied />} />
                        <Route path="/dashboard" element={<DashboardLayout />}>
                          <Route index element={
                            <ProtectedRoute>
                              <DashboardHome />
                            </ProtectedRoute>
                          } />

                          {/* Products Routes */}
                          <Route path="products" element={
                            <ProtectedRoute requiredPermission="product:read">
                              <ProductList />
                            </ProtectedRoute>
                          } />
                          <Route path="products/new" element={
                            <ProtectedRoute requiredPermission="product:create">
                              <ProductForm />
                            </ProtectedRoute>
                          } />
                          <Route path="products/:slugWithId" element={
                            <ProtectedRoute requiredPermission="product:read">
                              <ProductDetails />
                            </ProtectedRoute>
                          } />
                          <Route path="products/:slugWithId/edit" element={
                            <ProtectedRoute requiredPermission="product:update">
                              <ProductForm />
                            </ProtectedRoute>
                          } />
                          <Route path="products/reviews" element={
                            <ProtectedRoute requiredPermission="product:read">
                              <ProductReviews />
                            </ProtectedRoute>
                          } />

                          {/* Orders Routes */}
                          <Route path="orders" element={
                            <ProtectedRoute>
                              <OrderList />
                            </ProtectedRoute>
                          } />
                          <Route path="orders/:id" element={
                            <ProtectedRoute>
                              <OrderDetails />
                            </ProtectedRoute>
                          } />

                          {/* Categories Routes */}
                          <Route path="categories" element={
                            <ProtectedRoute requiredPermission="category:read">
                              <CategoryList />
                            </ProtectedRoute>
                          } />
                          <Route path="categories/new" element={
                            <ProtectedRoute requiredPermission="category:create">
                              <CategoryForm />
                            </ProtectedRoute>
                          } />
                          <Route path="categories/:id/edit" element={
                            <ProtectedRoute requiredPermission="category:update">
                              <CategoryForm />
                            </ProtectedRoute>
                          } />

                          {/* Admin Routes */}
                          <Route path="admin/users" element={
                            <ProtectedRoute requiredPermission="user:read">
                              <UsersPage />
                            </ProtectedRoute>
                          } />
                          <Route path="admin/permissions" element={
                            <ProtectedRoute requiredPermission="admin-permissions:read">
                              <PermissionsPage />
                            </ProtectedRoute>
                          } />
                          <Route path="admin/categories" element={
                            <ProtectedRoute requiredPermission="category:read">
                              <CategoryList />
                            </ProtectedRoute>
                          } />

                          {/* Settings Routes */}
                          <Route path="settings/general" element={
                            <ProtectedRoute requiredPermission="admin-permissions:read">
                              <GeneralSettings />
                            </ProtectedRoute>
                          } />
                          <Route path="settings/social" element={
                            <ProtectedRoute requiredPermission="admin-permissions:read">
                              <SocialSettingsPage />
                            </ProtectedRoute>
                          } />
                          <Route path="settings/*" element={
                            <ProtectedRoute requiredPermission="admin-permissions:read">
                              <GeneralSettings />
                            </ProtectedRoute>
                          } />
                          <Route path="theme" element={
                            <ProtectedRoute requiredPermission="admin-permissions:read">
                              <GeneralSettings />
                            </ProtectedRoute>
                          } />

                          {/* Blog Routes */}
                          <Route path="blog" element={
                            <ProtectedRoute requiredPermission="blog:read">
                              <BlogList />
                            </ProtectedRoute>
                          } />
                          <Route path="blog/new" element={
                            <ProtectedRoute requiredPermission="blog:create">
                              <BlogForm />
                            </ProtectedRoute>
                          } />
                          <Route path="blog/:id" element={
                            <ProtectedRoute requiredPermission="blog:read">
                              <BlogDetails />
                            </ProtectedRoute>
                          } />
                          <Route path="blog/:id/edit" element={
                            <ProtectedRoute requiredPermission="blog:update">
                              <BlogForm />
                            </ProtectedRoute>
                          } />
                          <Route path="blog/categories" element={
                            <ProtectedRoute requiredPermission="category:read">
                              <CategoryList />
                            </ProtectedRoute>
                          } />
                          <Route path="blog/comments" element={
                            <ProtectedRoute requiredPermission="blog:read">
                              <DashboardHome />
                            </ProtectedRoute>
                          } />
                        </Route>
                      </Routes>
                    </ToastProvider>
                  </CartUIProvider>
                </TooltipProvider>
              </SettingsProvider>
            </ThemeProvider>
          </AuthProvider>
        </BrowserRouter>
      </HelmetProvider>
    </QueryClientProvider>
  );
}

export default App;
