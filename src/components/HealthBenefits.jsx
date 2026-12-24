import React from 'react';

// Copy rule for this section: describe what the product IS, and attribute
// any nutrition figure to published research on palm jaggery rather than
// stating it as a tested property of our batches. Never claim a health
// outcome (boosts hemoglobin, combats fatigue, aids digestion): those are
// medical claims, they fall under FSSAI rules in India, and Google applies
// YMYL scrutiny to them. Swap these back only if you hold a lab report for
// the specific batches being sold.
const benefits = [
  {
    title: 'Naturally Low Glycemic',
    desc: 'Published studies place palm jaggery at a GI of roughly 35 to 42, well below refined sugar.',
  },
  {
    title: 'Retains Natural Minerals',
    desc: 'Unrefined nectar keeps the iron and trace minerals that refining strips out of white sugar.',
  },
  {
    title: 'Nothing Added',
    desc: 'No sulphur, no lime, no artificial colour and no preservatives at any stage.',
  },
  {
    title: 'Traditionally Valued',
    desc: 'Used in Tamil households and Siddha practice for generations as a natural sweetener.',
  },
];

const comparisons = [
  { attr: 'Processing', good: 'Unrefined, wood-fired nectar reduction', bad: 'Heavily chemical bleached & processed' },
  { attr: 'Glycemic Index (GI)', good: 'Reported low (~35 to 42)', bad: 'Reported high (~65 to 70)' },
  { attr: 'Nutrient Value', good: 'Retains natural iron and minerals', bad: 'Refined to near-pure sucrose' },
  { attr: 'Chemical Additives', good: 'Free from sulphur, lime and colours', bad: 'Commonly sulphur-treated' },
  { attr: 'Taste', good: 'Deep caramel, smoky finish', bad: 'Flat, one-note sweetness' },
];

// The two published ranges, drawn to scale on the 0 to 100 index. Same
// figures as the table row below and the FAQ answer: change all three.
const ranges = [
  { name: 'Liha Pure Palm Jaggery', from: 35, to: 42, own: true },
  { name: 'Refined White Sugar', from: 65, to: 70 },
];

export default function HealthBenefits() {
  const [lead, ...rest] = benefits;

  return (
    <section id="benefits" className="section benefits">
      <div className="wrap">
        <div className="head">
          <h2>Why Palm Jaggery Outshines White Sugar</h2>
          <p>Nature&apos;s unrefined sweetener, cherished for centuries in traditional Siddha and Ayurvedic wellness.</p>
        </div>

        <div className="benefits__grid">
          <figure className="gi">
            <figcaption>
              <h3>{lead.title}</h3>
              <p>{lead.desc}</p>
            </figcaption>
            <ul>
              {ranges.map((r) => (
                <li key={r.name} className={r.own ? 'is-own' : undefined}>
                  <span className="gi__name">{r.name}</span>
                  <span className="gi__track" aria-hidden="true">
                    <i style={{ left: `${r.from}%`, width: `${r.to - r.from}%` }} />
                  </span>
                  <b>{r.from} to {r.to}</b>
                </li>
              ))}
            </ul>
            <p className="gi__axis" aria-hidden="true"><span>0</span><span>Glycemic Index</span><span>100</span></p>
          </figure>

          <dl className="points">
            {rest.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.desc}</dd>
              </div>
            ))}
          </dl>
        </div>

        <table className="versus">
          <caption>Pure Karupatti vs Refined White Sugar</caption>
          <thead>
            <tr>
              <th scope="col">Attribute</th>
              <th scope="col">Liha Pure Palm Jaggery</th>
              <th scope="col">Refined White Sugar</th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((c) => (
              <tr key={c.attr}>
                <th scope="row">{c.attr}</th>
                <td data-of="Palm jaggery">{c.good}</td>
                <td data-of="White sugar">{c.bad}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
