import React, { useRef } from 'react';
import { brand, contact, phoneHref, waLink, products } from '../config/site';
import { Phone, Menu, X } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { Cutout } from './NameTile';

function Brand({ href, onClick }) {
  return (
    <a href={href} className="brand" onClick={onClick}>
      <img src={brand.logo} alt="" className="brand__seal" width="44" height="44" />
      <span className="brand__text">
        <span className="brand__name">{brand.name}</span>
        <span className="brand__line">Pure palm jaggery</span>
      </span>
    </a>
  );
}

export default function Navbar() {
  // On a product page a bare "#products" points at a section that does not
  // exist there, so the link does nothing. Off the home page every anchor has
  // to be prefixed with "/" to go back to the home page first. The brand mark
  // is always a plain link home.
  const onHome =
    typeof window === 'undefined' ||
    ['/', '', '/index.html'].includes(window.location.pathname.replace(/\/+$/, '') || '/');
  const homeHref = onHome ? '#' : '/';
  const sec = (hash) => (onHome ? hash : `/${hash}`);

  // A native <dialog>: focus stays inside, Escape closes it, and the page
  // behind is inert, with no script of ours involved.
  const menu = useRef(null);
  const openMenu = () => menu.current?.showModal();
  const closeMenu = () => menu.current?.close();

  return (
    <>
      <header className="bar on-dark">
        <div className="wrap bar__in">
          <Brand href={homeHref} />

          <nav className="bar__links" aria-label="Main">
            <a href={sec('#products')}>Products</a>
            <a href={sec('#festive-sweets')}>Festive Sweets</a>
            <a href="/chukku-karupatti-coffee/">Winter Blog</a>
            <a href={sec('#benefits')}>Benefits</a>
            <a href={sec('#faq')}>FAQs</a>
            <a href={sec('#contact')}>Order</a>
          </nav>

          <div className="bar__actions">
            <a href={phoneHref} className="bar__phone" title="Call Liha" aria-label={`Call ${contact.phoneDisplay}`}>
              <Phone size={18} aria-hidden="true" />
              <span>{contact.phoneDisplay}</span>
            </a>
            <a
              href={waLink('Hi, I would like to order pure Karupatti from Liha')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--order bar__order"
            >
              <WhatsAppIcon size={18} />
              <span>Order on WhatsApp</span>
            </a>
            <button type="button" className="bar__menu" onClick={openMenu} aria-haspopup="dialog" aria-label="Open menu">
              <Menu size={24} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog ref={menu} className="menu on-dark" aria-label="Menu">
        <div className="menu__top">
          <Brand href={homeHref} onClick={closeMenu} />
          <button type="button" className="bar__menu" onClick={closeMenu} aria-label="Close menu">
            <X size={24} aria-hidden="true" />
          </button>
        </div>

        <div className="menu__body">
          <nav aria-labelledby="menu-products">
            <h2 id="menu-products" className="menu__title">Pure Products</h2>
            <ul className="menu__products">
              {products.map((p) => (
                <li key={p.slug}>
                  <a href={`/${p.slug}/`} onClick={closeMenu}>
                    <span className={`thumb tone-${p.tone}`}>
                      <Cutout slug={p.slug} fallback={p.img} alt="" sizes="56px" />
                    </span>
                    <span>
                      <span className="menu__name">{p.name}</span>
                      <span className="menu__tamil" lang="ta">{p.tamil}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="menu-stories">
            <h2 id="menu-stories" className="menu__title">Stories, Sweets &amp; Health</h2>
            <ul className="menu__list">
              <li><a href="/chukku-karupatti-coffee/" onClick={closeMenu}>Winter Chukku Coffee Recipe</a></li>
              <li><a href={sec('#festive-sweets')} onClick={closeMenu}>Festive &amp; Heritage Sweets</a></li>
              <li><a href="/diwali-sweets-karupatti/" onClick={closeMenu}>Heritage Sweets Story</a></li>
              <li><a href={sec('#benefits')} onClick={closeMenu}>Nutritional Benefits</a></li>
              <li><a href={sec('#faq')} onClick={closeMenu}>Frequently Asked Questions</a></li>
            </ul>
          </nav>

          <nav aria-labelledby="menu-order">
            <h2 id="menu-order" className="menu__title">Order &amp; Direct Help</h2>
            <ul className="menu__list">
              <li>
                <a href={waLink(`Hi ${brand.name} team, I would like to order`)} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                  Order via WhatsApp
                </a>
              </li>
              <li><a href={phoneHref} onClick={closeMenu}>Call {contact.phoneDisplay}</a></li>
              <li><a href={sec('#contact')} onClick={closeMenu}>Quick Order Configurator</a></li>
            </ul>
          </nav>
        </div>
      </dialog>
    </>
  );
}
