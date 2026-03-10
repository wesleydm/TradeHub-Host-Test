import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Toaster } from 'sonner';

// Auth
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AuthModal from './components/AuthModal';

// Layout
import Navigation from './sections/Navigation';
import Footer from './sections/Footer';
import CookieConsent from './components/CookieConsent';
import WhatsAppWidget from './components/WhatsAppWidget';
import BackToTop from './components/BackToTop';

// Home sections
import Hero from './sections/Hero';
import Categories from './sections/Categories';
import FeaturedListings from './sections/FeaturedListings';
import HowItWorks from './sections/HowItWorks';
import TrustSecurity from './sections/TrustSecurity';
import AIFeatures from './sections/AIFeatures';
import Testimonials from './sections/Testimonials';
import CTA from './sections/CTA';

// Info Pages
import AboutUs from './pages/AboutUs';
import Careers from './pages/Careers';
import HelpCenter from './pages/HelpCenter';
import SafetyTips from './pages/SafetyTips';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import CookiePolicy from './pages/CookiePolicy';
import NDPRCompliance from './pages/NDPRCompliance';

// Marketplace Pages
import Browse from './pages/Browse';
import ListingDetail from './pages/ListingDetail';
import PostAd from './pages/PostAd';
import SellerProfile from './pages/SellerProfile';

// Dashboard Pages
import BuyerDashboard from './pages/BuyerDashboard';
import SellerDashboard from './pages/SellerDashboard';
import AdminDashboard from './pages/AdminDashboard';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AuthGuard({ children, adminOnly = false }: { children: React.ReactNode; adminOnly?: boolean }) {
  const { user, profile, loading } = useAuth();
  if (loading) return (
    <div className="min-h-screen bg-cream flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-warm-gray">Loading...</p>
      </div>
    </div>
  );
  if (!user) return <Navigate to="/" replace />;
  if (adminOnly && profile && !profile.is_admin) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedListings />
      <HowItWorks />
      <TrustSecurity />
      <AIFeatures />
      <Testimonials />
      <CTA />
    </>
  );
}

function AppContent() {
  return (
    <div className="min-h-screen bg-cream">
      <Navigation />
      <AuthModal />
      <main>
        <Routes>
          {/* Home */}
          <Route path="/" element={<HomePage />} />

          {/* Info Pages */}
          <Route path="/about" element={<AboutUs />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/safety" element={<SafetyTips />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          <Route path="/ndpr" element={<NDPRCompliance />} />

          {/* Marketplace */}
          <Route path="/browse" element={<Browse />} />
          <Route path="/browse/:category" element={<Browse />} />
          <Route path="/listing/:id" element={<ListingDetail />} />
          <Route path="/seller/:id" element={<SellerProfile />} />

          {/* Protected Routes */}
          <Route path="/post-ad" element={<AuthGuard><PostAd /></AuthGuard>} />
          <Route path="/dashboard" element={<AuthGuard><BuyerDashboard /></AuthGuard>} />
          <Route path="/seller" element={<AuthGuard><SellerDashboard /></AuthGuard>} />
          <Route path="/admin" element={<AuthGuard adminOnly><AdminDashboard /></AuthGuard>} />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <CookieConsent />
      <WhatsAppWidget />
      <BackToTop />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToTop />
        <AppContent />
        <Toaster position="top-right" richColors expand={false} />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
