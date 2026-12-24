import React, { useEffect, useState } from 'react';
import { waLink } from '../config/site';
import WhatsAppIcon from './WhatsAppIcon';

/** Desktop only: WhatsApp within reach once the opening screen is gone. */
export default function FloatOrder() {
  const [away, setAway] = useState(true);

  useEffect(() => {
    const read = () => setAway(window.scrollY < window.innerHeight * 0.8);
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => window.removeEventListener('scroll', read);
  }, []);

  return (
    <a
      href={waLink("Hi Liha's Karupatti team, I would like to enquire about ordering pure palm jaggery")}
      target="_blank"
      rel="noopener noreferrer"
      className={`float-order${away ? ' is-away' : ''}`}
      title="Chat on WhatsApp"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
