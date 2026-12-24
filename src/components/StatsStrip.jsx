import React from 'react';

const stats = [
  { value: 'Since 2019', label: '7+ Years of Purity', sub: 'Traditional Palmyra craft' },
  { value: '10,000+', label: 'Orders Shipped', sub: 'Delivered across India' },
  { value: '85%+', label: 'Repeat Customers', sub: 'Families trusting health' },
  { value: '50+ Cafes', label: 'Coffee Houses & Brands', sub: 'Artisanal brew partners' },
];

export default function StatsStrip() {
  return (
    <section className="stats" aria-label="Liha's Karupatti in numbers">
      <ul className="wrap">
        {stats.map((item) => (
          <li key={item.value}>
            <b>{item.value}</b>
            <span>{item.label}</span>
            <small>{item.sub}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}
