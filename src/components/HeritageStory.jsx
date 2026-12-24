import React from 'react';

const steps = [
  { title: 'Dawn Nectar Tapping', desc: 'Skilled palm climbers tap fresh Palmyra sap (Padaneer) at dawn.' },
  { title: 'Pure Filtration', desc: 'Fresh nectar is strained through fine cotton to remove natural sediment.' },
  { title: 'Slow Wood-Fired Boiling', desc: 'Simmered in traditional iron vats over firewood until golden-brown.' },
  { title: 'Coconut Shell Moulding', desc: 'Poured into coconut shell halves to cool into classic Karupatti blocks.' },
];

export default function HeritageStory() {
  return (
    <section id="heritage" className="heritage">
      <div className="wrap">
        <div className="head">
          <h2>From Palm Tree to Your Kitchen</h2>
          <p>Our time-honored process protects the integrity of the soil, trees, and your health.</p>
        </div>
      </div>
      <figure className="heritage__trees">
        <img
          src="/images/palm-illustration.webp"
          alt="Watercolour of a palm grove, titled Indian Palmyra, Borassus flabellifer"
          width="1376"
          height="768"
          loading="lazy"
          decoding="async"
        />
      </figure>
      <ol className="wrap steps">
        {steps.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
