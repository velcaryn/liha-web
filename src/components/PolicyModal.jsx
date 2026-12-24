import React, { useEffect, useRef } from 'react';
import { contact } from '../config/site';
import { X } from 'lucide-react';

const policies = {
  shipping: {
    title: 'Shipping & Delivery Policy',
    content: (
      <>
        <h3>1. Processing & Dispatch</h3>
        <p>All orders placed for Liha's Karupatti products are handcrafted in small batches and dispatched within 24 to 48 business hours from our facility in Tamil Nadu.</p>

        <h3>2. Delivery Timelines</h3>
        <ul>
          <li><strong>South India (Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, Telangana):</strong> 2 to 4 business days.</li>
          <li><strong>Rest of India (North, West & East Regions):</strong> 3 to 6 business days.</li>
          <li><strong>Remote / Rural Areas:</strong> 5 to 7 business days depending on regional courier connectivity.</li>
        </ul>

        <h3>3. Food-Grade Packaging & Safety</h3>
        <p>Our palm jaggery products are securely sealed in food-grade, moisture-proof pouches or containers to prevent transit humidity and preserve natural aroma.</p>

        <h3>4. Tracking Your Order</h3>
        <p>As soon as your package is handed over to our courier partner, a live tracking link with the consignment number will be sent directly to your WhatsApp number.</p>
      </>
    )
  },
  returns: {
    title: 'Return & Refund Policy',
    content: (
      <>
        <h3>1. Perishable Food Items</h3>
        <p>Because palm jaggery, palm candy, and traditional sweeteners are consumable and perishable food products, we cannot accept returns once a package has been opened or unsealed, in accordance with standard food safety regulations.</p>

        <h3>2. Transit Damage & Replacement Guarantee</h3>
        <p>If your order arrives damaged, broken, or spoiled during transit, please notify us within 24 hours of delivery by sharing a photo or unboxing video of the package on WhatsApp at <strong>{contact.phoneDisplay}</strong>.</p>
        <p>We will immediately dispatch a free replacement or initiate a full refund to your original payment method.</p>

        <h3>3. Order Cancellations</h3>
        <p>Orders can be cancelled free of charge if the request is submitted via WhatsApp before the shipment is dispatched from our workshop.</p>
      </>
    )
  },
  privacy: {
    title: 'Privacy Policy',
    content: (
      <>
        <h3>1. Information We Collect</h3>
        <p>When you contact us or place an order via WhatsApp, we collect only the essential details required to process and ship your package (Your Name, Phone Number, Delivery Address, and Order Preferences).</p>

        <h3>2. How We Use Your Data</h3>
        <p>Your details are used strictly for order fulfillment, courier delivery, and customer service updates. We do not sell, rent, or trade your personal information with any third-party advertisers.</p>

        <h3>3. Payment Security</h3>
        <p>All online payments are completed securely via direct UPI apps (Google Pay, PhonePe, Paytm) or verified banking rails. We do not store or process your credit card numbers or banking passwords.</p>
      </>
    )
  },
  terms: {
    title: 'Terms of Service',
    content: (
      <>
        <h3>1. Product Authenticity</h3>
        <p>Liha's Karupatti guarantees 100% natural, unadulterated palm jaggery sourced from native Palmyra palms. Natural variations in color and texture may occur across batches due to seasonal harvest conditions.</p>

        <h3>2. Pricing & Availability</h3>
        <p>Prices and seasonal item availability (such as Vattu Karupatti from male palm nectar) are subject to harvest yield and stock levels.</p>

        <h3>3. Governing Law</h3>
        <p>Any disputes arising from purchases or services shall be governed by the laws and jurisdiction of Tamil Nadu, India.</p>
      </>
    )
  }
};

/**
 * The four policies, in a native <dialog>. showModal() traps focus, closes on
 * Escape and makes the page behind inert, so none of that is scripted here.
 * The text of the last policy stays rendered while the dialog closes.
 */
export default function PolicyModal({ policyKey, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (policyKey && policies[policyKey] && !dialog.open) dialog.showModal();
    if (!policyKey && dialog.open) dialog.close();
  }, [policyKey]);

  const current = policies[policyKey];

  return (
    <dialog
      ref={ref}
      className="policy"
      aria-labelledby="policy-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}
    >
      {current && (
        <div className="policy__sheet">
          <div className="policy__top">
            <h2 id="policy-title">{current.title}</h2>
            <button type="button" onClick={() => ref.current.close()} aria-label="Close policy" className="policy__close">
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <div className="policy__body" tabIndex={0} role="region" aria-labelledby="policy-title">{current.content}</div>
          <div className="policy__foot">
            <button type="button" onClick={() => ref.current.close()} className="btn btn--line">Got It</button>
          </div>
        </div>
      )}
    </dialog>
  );
}
