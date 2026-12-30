import React from 'react';
import { products, waOrder } from '../config/site';
import NameTile from './NameTile';

/** Every product except one, as an unbroken strip of name tiles. */
export default function ProductStrip({ except, order = false }) {
  return (
    <ul className="others">
      {products.filter((p) => p.slug !== except).map((p) => {
        const href = `/${p.slug}/`;
        return (
          <li key={p.slug}>
            <NameTile small p={p} href={href} sizes="(min-width: 1000px) 220px, (min-width: 620px) 33vw, 50vw" />
            <div className="others__text">
              <h3><a href={href}>{p.name}</a></h3>
              <p>{p.subtitle}</p>
              {order && (
                <p className="others__links">
                  <a href={waOrder(p.name)} target="_blank" rel="noopener noreferrer" aria-label={`Order ${p.name} on WhatsApp`}>Order on WhatsApp</a>
                  <a href={href} aria-label={`Details of ${p.name}`}>Details</a>
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
