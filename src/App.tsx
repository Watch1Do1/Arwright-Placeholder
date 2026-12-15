/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import NotFound from './components/NotFound';
import LegalPage from './components/LegalPage';
import privacyMarkdown from './legal/privacy.md?raw';
import termsMarkdown from './legal/terms.md?raw';

// index.html carries the homepage canonical. /privacy and /terms are served from the same
// index.html, so point the canonical at the page actually being shown.
const CANONICAL_PATHS = ['/', '/privacy', '/terms'];

function RouteCanonical() {
  const { pathname } = useLocation();
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) return;
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    if (CANONICAL_PATHS.includes(path)) {
      link.href = path === '/' ? 'https://arwrightlearning.com/' : `https://arwrightlearning.com${path}`;
    }
  }, [pathname]);
  return null;
}

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div className="bg-paper min-h-screen selection:bg-accent selection:text-paper">
        <RouteCanonical />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/privacy" element={<LegalPage markdown={privacyMarkdown} />} />
          <Route path="/terms" element={<LegalPage markdown={termsMarkdown} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Analytics />
      </div>
    </Router>
  );
}
