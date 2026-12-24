import React from 'react';
import { brand, contact, phoneHref, waDefault } from '../config/site';
import { Phone } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import InstagramIcon from './InstagramIcon';

const POLICIES = [
  ['shipping', 'Shipping & Delivery'],
  ['returns', 'Returns & Refunds'],
  ['privacy', 'Privacy Policy'],
  ['terms', 'Terms of Service'],
];

export default function Footer({ onOpenPolicy }) {
  return (
    <footer className="foot on-dark">
      <div className="wrap">
        <div className="foot__grid">
          <div className="foot__brand">
            <img src={brand.logo} alt={brand.name} width="96" height="96" loading="lazy" decoding="async" />
            <p>
              Preserving traditional Palmyra craftsmanship since 2019. Bringing authentic, unrefined sweetness of Tamil Nadu directly to your home.
            </p>
          </div>

          <nav aria-labelledby="foot-nav">
            <h2 id="foot-nav" className="foot__title">Navigation</h2>
            <ul>
              <li><a href="/#products">Pure Palm Offerings</a></li>
              <li><a href="/#festive-sweets">Festive &amp; Heritage Sweets</a></li>
              <li><a href="/chukku-karupatti-coffee/">Winter Chukku Coffee Blog</a></li>
              <li><a href="/#benefits">Health Benefits</a></li>
              <li><a href="/#heritage">Artisanal Process</a></li>
              <li><a href="/#faq">FAQs</a></li>
              <li><a href="/#contact">Order &amp; Enquiries</a></li>
            </ul>
          </nav>

          <div>
            <h2 className="foot__title">Policies</h2>
            <ul>
              {POLICIES.map(([key, label]) => (
                <li key={key}>
                  <button type="button" aria-haspopup="dialog" onClick={() => onOpenPolicy && onOpenPolicy(key)}>{label}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="foot__title">Direct Connect</h2>
            <ul>
              <li><a href={waDefault} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> WhatsApp Order</a></li>
              <li><a href={phoneHref}><Phone size={18} aria-hidden="true" /> {contact.phoneDisplay}</a></li>
              <li><a href={contact.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon /> @{contact.instagramHandle}</a></li>
            </ul>
          </div>
        </div>

        <div className="foot__end">
          <p>&copy; {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <p>Handcrafted with pride in Tamil Nadu, India.</p>
          <a href="https://velbiz.com/" target="_blank" rel="noopener noreferrer" className="foot__credit">
            Website built and managed with love by
            <span>
              <img src="/images/velbiz-mark.svg" alt="" width="20" height="15" />
              VelBiz Digital
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
