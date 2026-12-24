import React, { useState, useEffect } from 'react';
import { waLink } from '../config/site';
import { Home, ShoppingBag, HeartPulse, HelpCircle } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

// hash: the in-page anchor when we are already on the home page.
// The href is resolved per render, because a bare "#products" does nothing on
// a product page: it has no such section. On those pages every tab points
// back at the home page anchor instead.
const NAV_ITEMS = [
  { id: 'home', hash: '#', label: 'Home', icon: Home, section: null },
  { id: 'products', hash: '#products', label: 'Products', icon: ShoppingBag, section: 'products' },
  { id: 'benefits', hash: '#benefits', label: 'Health', icon: HeartPulse, section: 'benefits' },
  { id: 'faq', hash: '#faq', label: 'FAQs', icon: HelpCircle, section: 'faq' },
];

function Tab({ item, href, isActive }) {
  const Icon = item.icon;
  return (
    <a
      href={href}
      className={`mobile-nav-tab${isActive ? ' is-active' : ''}`}
      aria-current={isActive ? 'true' : undefined}
    >
      <Icon size={20} aria-hidden="true" />
      <span>{item.label}</span>
    </a>
  );
}

export default function MobileNav() {
  const onHome =
    typeof window === 'undefined' ||
    ['/', '', '/index.html'].includes(window.location.pathname.replace(/\/+$/, '') || '/');

  // Off the home page nothing in the dock is "here", so nothing is lit.
  const [activeTab, setActiveTab] = useState(onHome ? 'home' : null);

  const hrefFor = (item) => (onHome ? item.hash : `/${item.hash}`);

  useEffect(() => {
    if (!onHome) return undefined;
    // The section whose top edge most recently passed the upper third of the
    // screen. Measured from the viewport, so the order of the sections on the
    // page and the order of the tabs do not have to match.
    let queued = false;
    const update = () => {
      queued = false;
      const line = window.innerHeight / 3;
      let current = 'home';
      let best = -Infinity;
      NAV_ITEMS.forEach(({ id, section }) => {
        const top = section && document.getElementById(section)?.getBoundingClientRect().top;
        if (typeof top === 'number' && top <= line && top > best) { best = top; current = id; }
      });
      setActiveTab(current);
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [onHome]);

  const tab = (item) => (
    <Tab key={item.id} item={item} href={hrefFor(item)} isActive={activeTab === item.id} />
  );

  return (
    <nav className="mobile-nav on-dark" aria-label="Mobile navigation">
      {NAV_ITEMS.slice(0, 2).map(tab)}

      <a
        href={waLink("Hi Liha's Karupatti team, I would like to order pure palm jaggery")}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-nav-order"
        aria-label="Order on WhatsApp"
      >
        <WhatsAppIcon size={20} />
        <span>Order</span>
      </a>

      {NAV_ITEMS.slice(2).map(tab)}

      <style>{`
        /* ---- Bottom dock pinning. Read before editing. ----
           This element must never move during scroll on any browser.
           scripts/check-fixed-nav.mjs reads this rule and fails the build if:
           1. position is anything but one single "fixed". A second position
              further down the block silently wins.
           2. filter, backdrop-filter or perspective sits on it or on any
              ancestor. Each makes a containing block, and iOS Safari then
              scrolls the dock with the page.
           3. bottom uses a vh unit. On iOS 100vh is the viewport with the
              toolbar hidden, so the offset is wrong while it shows.
           The bar is full width and solid, so the safe-area inset is padding:
           the colour runs down behind the home indicator. */
        .mobile-nav {
          position: fixed;
          inset-inline: 0;
          bottom: 0;
          z-index: var(--z-dock);
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr)) minmax(5.5rem, 1.3fr) repeat(2, minmax(0, 1fr));
          align-items: center;
          padding: 0.375rem max(0.5rem, env(safe-area-inset-right, 0px)) calc(0.375rem + env(safe-area-inset-bottom, 0px)) max(0.5rem, env(safe-area-inset-left, 0px));
          background: var(--color-leaf-deep);
        }
        .mobile-nav-tab,
        .mobile-nav-order {
          display: grid;
          justify-items: center;
          align-content: center;
          gap: 0.1875rem;
          min-height: 3.25rem;
          font: 600 0.8125rem/1 var(--font-body);
          text-decoration: none;
          white-space: nowrap;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
        }
        .mobile-nav-tab { color: var(--color-on-dark-2); }
        .mobile-nav-tab.is-active { color: var(--color-turmeric); }
        .mobile-nav-tab:active { opacity: 0.6; }
        .mobile-nav-order {
          margin-inline: 0.25rem;
          border-radius: var(--radius-control);
          background: var(--color-turmeric);
          color: var(--color-ink);
        }
        .mobile-nav-order:active { background: var(--color-turmeric-deep); }

        @media (min-width: 900px) {
          .mobile-nav { display: none; }
        }
      `}</style>
    </nav>
  );
}
