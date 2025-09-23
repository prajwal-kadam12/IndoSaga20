// App.js
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Auth0ProviderWrapper from "@/components/auth0-provider";
import { useAuthSync } from "@/hooks/use-auth-sync";
import { queryClient } from "@/lib/queryClient";

import Navigation from "@/components/navigation";
import CartModal from "@/components/cart-modal";
import WishlistModal from "@/components/wishlist-modal";
import HelpdeskModal from "@/components/helpdesk-modal";
import AppointmentModal from "@/components/appointment-modal";
import VideoCallModal from "@/components/video-call-modal";
import FloatingChatbot from "@/components/floating-chatbot";
import ScrollToTop from "@/components/scroll-to-top";
import RouteScrollToTop from "@/components/route-scroll-to-top";
import AuthRedirectHandler from "@/components/auth-redirect-handler";

import Home from "@/pages/home";
import Products from "@/pages/products";
import ProductDetail from "@/pages/product-detail";
import Cart from "@/pages/cart";
import Wishlist from "@/pages/wishlist";
import Profile from "@/pages/profile";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import Deals from "@/pages/deals";
import Login from "@/pages/login";
import Callback from "@/pages/callback";

import NotFound from "@/pages/not-found";
import AddressPage from "@/pages/address";
import PaymentPage from "@/pages/payment";
import CODPaymentPage from "@/pages/payment-cod";
import PaymentSuccessPage from "@/pages/payment-success";
import OrderSuccessPage from "@/pages/order-success";
import OrderCancelledPage from "@/pages/order-cancelled";
import CheckoutPage from "@/pages/checkout";

// Using configured React Query Client from @/lib/queryClient

function AppContent() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isHelpdeskOpen, setIsHelpdeskOpen] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [isVideoCallOpen, setIsVideoCallOpen] = useState(false);
  const [videoCallDetails, setVideoCallDetails] = useState({
    appointmentId: "",
    customerName: "",
  });

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) return JSON.parse(saved);
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const location = useLocation();
  const showNavbar = location.pathname !== "/login";

  useAuthSync();

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  return (
    <div className={`min-h-screen transition-colors duration-200 ${darkMode ? "bg-dark-900 text-gray-100" : "bg-gray-50 text-gray-900"}`}>
      {showNavbar && <Navigation onCartClick={() => setIsCartOpen(true)} onWishlistClick={() => setIsWishlistOpen(true)} />}

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/IndoSaga" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/orders" element={<Profile />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/deals" element={<Deals />} />

          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/callback" element={<Callback />} />

          {/* Checkout */}
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/address" element={<AddressPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/payment/cod" element={<CODPaymentPage />} />
          <Route path="/payment/success" element={<PaymentSuccessPage />} />
          <Route path="/order-success" element={<OrderSuccessPage />} />
          <Route path="/order-cancelled" element={<OrderCancelledPage />} />

          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Modals */}
      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WishlistModal isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />
      <HelpdeskModal isOpen={isHelpdeskOpen} onClose={() => setIsHelpdeskOpen(false)} />
      <AppointmentModal isOpen={isAppointmentOpen} onClose={() => setIsAppointmentOpen(false)} />
      <VideoCallModal
        isOpen={isVideoCallOpen}
        onClose={() => setIsVideoCallOpen(false)}
        appointmentId={videoCallDetails.appointmentId}
        customerName={videoCallDetails.customerName}
      />
      <FloatingChatbot onSupportClick={() => setIsHelpdeskOpen(true)} onBookCallClick={() => setIsAppointmentOpen(true)} />
      <ScrollToTop />
      <RouteScrollToTop />
      <AuthRedirectHandler />
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Auth0ProviderWrapper>
          <TooltipProvider>
            <AppContent />
          </TooltipProvider>
        </Auth0ProviderWrapper>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
