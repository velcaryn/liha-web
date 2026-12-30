import React, { useState } from 'react';
import { brand, contact, phoneHref, waDefault, waLink, products, combos, comboLine } from '../config/site';
import { Phone } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import InstagramIcon from './InstagramIcon';
import { Cutout } from './NameTile';
import { Duo } from './Combos';

// A short badge tag per product, shown in the order dropdown. Keyed by
// slug so it stays attached to the right product when the list is derived
// from config/site.js below, rather than duplicating the whole catalogue.
const ORDER_BADGES = {
  karupatti: 'Best Seller',
  'panam-karkandu': 'Natural Crystal',
  'chukku-karupatti': 'Winter Favorite',
  'vattu-karupatti': 'Rare Edition',
  'panam-kilangu-maavu': 'Wholesome Staple',
};

// Derived from config/site.js so a new product added there appears in the
// order form automatically, rather than needing this list hand-edited (and
// previously drifting: ids here did not match the real slugs at all).
const PRODUCT_OPTIONS = [
  ...products.map((p) => ({
    id: p.slug,
    label: p.name,
    tamil: p.tamil,
    lang: 'ta',
    full: `${p.name} (${p.subtitle}) - ${p.tamil}`,
    badge: ORDER_BADGES[p.slug] || '',
    tone: p.tone,
    bleed: p.bleed,
    cutout: p.pieces || p.slug,
    img: p.img,
  })),
  // The pairs, then the hamper: five products and four combos fill the grid.
  ...[...combos.slice(1), combos[0]].map((c) => ({
    id: c.id,
    label: c.name,
    tamil: c.tamil || c.badge,
    lang: c.tamil ? 'ta' : undefined,
    full: `${c.name} (${comboLine(c)})`,
    badge: c.tamil ? c.badge : comboLine(c),
    tone: c.tone,
    cutout: c.cutout,
    pair: c.cutout ? null : c,
  })),
];

const QTY_OPTIONS = [
  { id: '1kg', label: '1 Kg', desc: 'Minimum Qty', tag: 'Fresh Batch' },
  { id: '2kg', label: '2 Kg', desc: 'Family Pack', tag: 'Popular' },
  { id: '5kg', label: '5 Kg', desc: 'Pantry Saver', tag: 'Best Value' },
  { id: '10kg+', label: '10+ Kg', desc: 'Bulk Order', tag: 'Wholesale' },
];

/**
 * Pick, choose a quantity, add a city, read the message, send it.
 *
 * Every choice is a real radio button inside a fieldset, so arrow keys,
 * screen readers and browser autofill work without a line of script. The
 * message shown beside the button is the exact text WhatsApp will open with.
 */
export default function ContactSection() {
  const [productId, setProductId] = useState(PRODUCT_OPTIONS[0].id);
  const [qtyId, setQtyId] = useState(QTY_OPTIONS[0].id);
  const [notes, setNotes] = useState('');

  const selectedProduct = PRODUCT_OPTIONS.find((o) => o.id === productId);
  const selectedQty = QTY_OPTIONS.find((o) => o.id === qtyId);

  let message = `Hi ${brand.name} team, I would like to order:\n- Item: ${selectedProduct.full}\n- Quantity: ${selectedQty.label} (${selectedQty.desc})`;
  if (notes.trim()) message += `\n- Delivery Location: ${notes.trim()}`;

  return (
    <section id="contact" className="section order on-dark">
      <div className="wrap">
        <div className="order__top">
          <div className="head">
            <h2>Order Fresh Palm Jaggery</h2>
            <p>We ship authentic Karupatti securely across India. Choose items below to order via WhatsApp.</p>
          </div>
          <ul className="order__ways">
            <li>
              <a href={waDefault} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={22} />
                <span>WhatsApp Quick Order<b>{contact.phoneDisplay}</b></span>
              </a>
            </li>
            <li>
              <a href={phoneHref}>
                <Phone size={22} aria-hidden="true" />
                <span>Direct Phone Call<b>{contact.phoneDisplay}</b></span>
              </a>
            </li>
            <li>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                <InstagramIcon size={22} />
                <span>Instagram Community<b>@{contact.instagramHandle}</b></span>
              </a>
            </li>
          </ul>
        </div>

        <form className="slip" aria-labelledby="slip-title" onSubmit={(e) => { e.preventDefault(); window.open(waLink(message), '_blank', 'noopener'); }}>
          <h3 id="slip-title">Quick Order</h3>

          <fieldset className="slip__what">
            <legend>Select Item</legend>
            <div className="picks">
              {PRODUCT_OPTIONS.map((item) => (
                <label key={item.id} className="pick">
                  <input
                    type="radio"
                    name="item"
                    value={item.id}
                    checked={productId === item.id}
                    onChange={() => setProductId(item.id)}
                  />
                  {item.pair ? (
                    <Duo combo={item.pair} sizes="80px" />
                  ) : (
                    <span className={`pick__photo tone-${item.tone}${item.bleed ? ` pick__photo--${item.bleed}` : ''}`}>
                      <Cutout slug={item.cutout} fallback={item.img} alt="" sizes="160px" />
                    </span>
                  )}
                  <span className="pick__text">
                    <b>{item.label}</b>
                    <span lang={item.lang}>{item.tamil}</span>
                    <small>{item.badge}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="slip__how">
            <fieldset>
              <legend>Quantity</legend>
              <div className="sizes">
                {QTY_OPTIONS.map((opt) => (
                  <label key={opt.id} className="size">
                    <input
                      type="radio"
                      name="quantity"
                      value={opt.id}
                      checked={qtyId === opt.id}
                      onChange={() => setQtyId(opt.id)}
                    />
                    <span>
                      <b>{opt.label}</b>
                      {opt.desc}
                      <small>{opt.tag}</small>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="slip__city">
              <label htmlFor="order-city">Delivery City (Optional)</label>
              <input
                id="order-city"
                name="city"
                type="text"
                autoComplete="address-level2"
                placeholder="e.g. Chennai, Coimbatore, Bangalore"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="slip__send">
              <p className="slip__message"><b>Your message</b>{message}</p>
              <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn--order">
                <WhatsAppIcon />
                <span>Send WhatsApp Order</span>
              </a>
              <p className="slip__note">Direct WhatsApp Checkout, straight from the source.</p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
