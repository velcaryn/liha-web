import React from 'react';
import { trustBadges } from '../config/site';

/**
 * The four promises. alt is empty on purpose: the caption beside each drawing
 * says the same thing. The drawings are lifted out of the original icon files
 * by scripts/cutouts/promises.py.
 */
export default function TrustBadges() {
  return (
    <ul className="trust">
      {trustBadges.map((item) => (
        <li key={item.title}>
          <img src={item.icon} alt="" width="64" height="64" loading="lazy" decoding="async" />
          {item.title}
        </li>
      ))}
    </ul>
  );
}
