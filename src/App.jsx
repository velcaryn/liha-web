import React, { useState, useEffect } from 'react';
import { products } from './config/site';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsStrip from './components/StatsStrip';
import Products from './components/Products';
import CarouselGallery from './components/CarouselGallery';
import HealthBenefits from './components/HealthBenefits';
import HeritageStory from './components/HeritageStory';
import FAQ from './components/FAQ';
import ContactSection from './components/ContactSection';
import InstagramFeed from './components/InstagramFeed';
import Footer from './components/Footer';
import MobileNav from './components/MobileNav';
import PolicyModal from './components/PolicyModal';
import NotFound from './components/NotFound';
import ProductPage from './components/ProductPage';
import RouteLoader from './components/RouteLoader';
import FloatOrder from './components/FloatOrder';
import DiwaliBanner from './components/DiwaliBanner';
import FestiveSweets from './components/FestiveSweets';
import DiwaliBlog from './components/DiwaliBlog';
import ChukkuCoffeeBlog from './components/ChukkuCoffeeBlog';

export default function App() {
  const [activePolicy, setActivePolicy] = useState(null);

  // Route from the pathname. Deliberately not react-router: there are static
  // routes and no nested or dynamic segments, so a lookup is enough and
  // keeps the bundle small. Netlify serves prerendered HTML files per route.
  const path = typeof window === 'undefined' ? '/' : window.location.pathname;
  const normalised = path.replace(/\/+$/, '') || '/';
  const isHome = normalised === '/' || normalised === '/index.html';
  const productSlug = products.find((p) => `/${p.slug}` === normalised)?.slug;
  const isDiwaliBlog = normalised === '/diwali-sweets-karupatti';
  const isCoffeeBlog = normalised === '/chukku-karupatti-coffee';
  const isNotFound = !isHome && !productSlug && !isDiwaliBlog && !isCoffeeBlog;

  // Smooth & deterministic direct hash navigation (e.g. https://lihashop.in/#faq)
  useEffect(() => {
    const scrollToTarget = (hash) => {
      const targetHash = hash || window.location.hash;
      if (!targetHash) return;
      const targetId = targetHash.replace(/^#/, '');
      if (!targetId) return;

      const element = document.getElementById(targetId);
      if (element) {
        // Smooth or instant is decided by scroll-behavior in index.css, which
        // already respects a reduced-motion setting.
        element.scrollIntoView({ block: 'start' });
      }
    };

    if (window.location.hash) {
      // Immediate attempt
      scrollToTarget();
      // Secondary attempt after DOM & images settle
      const timer1 = setTimeout(() => scrollToTarget(), 150);
      const timer2 = setTimeout(() => scrollToTarget(), 450);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }

    const onHashChange = () => scrollToTarget();
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (isNotFound) {
    return <NotFound />;
  }

  if (productSlug) {
    return (
      <ErrorBoundary>
        <ProductPage
          slug={productSlug}
          onOpenPolicy={(key) => setActivePolicy(key)}
        />
        <PolicyModal policyKey={activePolicy} onClose={() => setActivePolicy(null)} />
        <RouteLoader />
      </ErrorBoundary>
    );
  }

  if (isDiwaliBlog) {
    return (
      <ErrorBoundary>
        <DiwaliBlog onOpenPolicy={(key) => setActivePolicy(key)} />
        <PolicyModal policyKey={activePolicy} onClose={() => setActivePolicy(null)} />
        <RouteLoader />
      </ErrorBoundary>
    );
  }

  if (isCoffeeBlog) {
    return (
      <ErrorBoundary>
        <ChukkuCoffeeBlog onOpenPolicy={(key) => setActivePolicy(key)} />
        <PolicyModal policyKey={activePolicy} onClose={() => setActivePolicy(null)} />
        <RouteLoader />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      {/* .app-shell must never carry transform, filter, backdrop-filter,
          perspective, contain:paint or will-change:transform. Any of those
          make it the containing block for position:fixed descendants and
          unpin the mobile dock. */}
      <div className="app-shell">
        {/* First in the page, so it is the first thing Tab reaches. */}
        <a href="#main" className="skip">Skip to content</a>
        <DiwaliBanner />
        <Navbar />

        <main id="main">
          <Hero />
          <Products />
          <FestiveSweets />
          <StatsStrip />
          <HeritageStory />
          <CarouselGallery />
          <HealthBenefits />
          <FAQ />
          <ContactSection />
          <InstagramFeed />
        </main>

        <Footer onOpenPolicy={(key) => setActivePolicy(key)} />

        <PolicyModal
          policyKey={activePolicy}
          onClose={() => setActivePolicy(null)}
        />

        <MobileNav />

        <FloatOrder />

        <RouteLoader />
      </div>
    </ErrorBoundary>
  );
}
