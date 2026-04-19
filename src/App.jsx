import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import PageTransition from './components/layout/PageTransition';
import CustomCursor from './components/layout/CustomCursor';

// Lazy load pages for performance
const HomePage = lazy(() => import('./pages/HomePage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const FactoryPage = lazy(() => import('./pages/FactoryPage'));
const SustainabilityPage = lazy(() => import('./pages/SustainabilityPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

// We need a wrapper to provide useLocation to AnimatePresence inside PageTransition
const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <PageTransition>
       <Suspense fallback={<div className="h-screen w-full bg-[var(--color-obsidian)] text-[var(--color-white-off)] flex items-center justify-center font-mono">LOADING DIGITAL FACTORY...</div>}>
         <Routes location={location} key={location.pathname}>
           <Route path="/" element={<HomePage />} />
           <Route path="/products" element={<ProductsPage />} />
           <Route path="/factory" element={<FactoryPage />} />
           <Route path="/sustainability" element={<SustainabilityPage />} />
           <Route path="/contact" element={<ContactPage />} />
         </Routes>
       </Suspense>
    </PageTransition>
  );
};

import ChatWidget from './components/ai/ChatWidget';
import { useThemeStore } from './store/themeStore';

function App() {
  const { theme } = useThemeStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <Router>
      <CustomCursor />
      <Navbar />
      <AnimatedRoutes />
      <ChatWidget />
      <Footer />
    </Router>
  );
}

export default App;
