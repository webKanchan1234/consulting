// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import DemoRouter from "./components/DemoRouter";
import "./App.css"
import ScrollToTopButton from './components/common/ScrollToTopButton';
import Sitemap from './components/Sitemap';
import PrivacyPolicy from './components/PrivacyPolicy';

function AppContent() {
  const location = useLocation();
  const hideLayout = location.pathname.startsWith("/demo");

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {!hideLayout && <Navbar />}

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/demo/*" element={<DemoRouter />} />
          
          <Route path="*" element={<NotFound />} />
          
        </Routes>
        <ScrollToTopButton />
      </main>

      {!hideLayout && <Footer />}
      <ToastContainer position="top-center" theme="colored" />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
