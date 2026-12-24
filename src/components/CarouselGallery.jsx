import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SkeletonImage from './SkeletonImage';

const CAROUSEL_SLIDES = [
  {
    image: '/images/carousel/carousel-1-hero-wooden-spread.webp',
    title: 'Farm-Fresh Palmyra Nectar',
    desc: 'Pure Padaneer collected in natural clay pots and reduced over wood fires.',
    alt: 'Fresh Palmyra palm nectar and wooden spread',
  },
  {
    image: '/images/carousel/carousel-2-palm-candy-jar.webp',
    title: 'Panam Karkandu Crystals',
    desc: 'Golden translucent crystals with a delicate caramel sweetness.',
    alt: 'Panam Karkandu in glass jar',
  },
  {
    image: '/images/carousel/carousel-3-product-range-flatlay.webp',
    title: 'Artisanal Pure Collection',
    desc: '100% unrefined Karupatti, Panam Karkandu, Chukku & Vattu varieties.',
    alt: 'Complete Liha product range',
  },
  {
    image: '/images/carousel/carousel-4-lifestyle-pour.webp',
    title: 'Daily Healthy Sweetener',
    desc: 'The perfect nutrient-dense alternative for tea, coffee, and milk.',
    alt: 'Beverage sweetened with palm jaggery',
  },
  {
    image: '/images/carousel/carousel-5-palm-candy-closeup.webp',
    title: 'Traditional Crystal Purity',
    desc: 'Zero chemicals, zero bleach, crafted through slow natural crystallisation.',
    alt: 'Close up of natural palm candy crystals',
  },
  {
    image: '/images/carousel/carousel-6-clear-pouch-showcase.webp',
    title: 'Hygienically Packed',
    desc: 'Sealed airtight to preserve fresh farm aroma and medicinal properties.',
    alt: 'Airtight packaging of Liha products',
  },
  {
    image: '/images/carousel/carousel-7-panam-karkandu-lifestyle.webp',
    title: 'Generations of Craftsmanship',
    desc: 'Preserving Tamil Nadu native Palmyra palm heritage since 2019.',
    alt: 'Traditional palm heritage lifestyle',
  },
];

/**
 * A native scroll-snap rail: it swipes with a finger, scrolls with a
 * trackpad and moves with the arrow keys once focused. The two buttons only
 * call scrollBy. Nothing plays by itself.
 */
export default function CarouselGallery() {
  const rail = useRef(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current;
    if (!el) return undefined;
    const read = () => setEnds((was) => {
      const now = { start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 };
      return was.start === now.start && was.end === now.end ? was : now;
    });
    read();
    el.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', read);
    return () => {
      el.removeEventListener('scroll', read);
      window.removeEventListener('resize', read);
    };
  }, []);

  const move = (dir) => {
    const el = rail.current;
    const step = el.firstElementChild.getBoundingClientRect().width;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * step, behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <section id="gallery" className="section gallery">
      <div className="wrap gallery__top">
        <div className="head">
          <h2>Crafted with Purity &amp; Care</h2>
          <p>Swipe through the artisanal craftsmanship and daily wellness of Liha&apos;s Karupatti.</p>
        </div>
        <div className="gallery__move">
          <button type="button" onClick={() => move(-1)} disabled={ends.start} aria-label="Previous photo">
            <ArrowLeft size={24} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => move(1)} disabled={ends.end} aria-label="Next photo">
            <ArrowRight size={24} aria-hidden="true" />
          </button>
        </div>
      </div>

      <ul className="rail" ref={rail} tabIndex={0} aria-label="Photo gallery">
        {CAROUSEL_SLIDES.map((slide) => (
          <li key={slide.image}>
            <figure>
              <SkeletonImage src={slide.image} alt={slide.alt} width={1376} height={768} loading="lazy" decoding="async" />
              <figcaption>
                <h3>{slide.title}</h3>
                <p>{slide.desc}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
