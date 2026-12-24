import React from 'react';
import { products } from '../config/site';
import { Cutout } from './NameTile';

/** Same picture as the home page, with the one word that is true here. */
export default function NotFound() {
  const goHome = (e) => {
    e.preventDefault();
    window.location.href = '/';
  };

  return (
    <main id="main" className="lost on-dark">
      <div className="lost__stage">
        <p className="lost__code" aria-hidden="true">404</p>
        <Cutout slug="karupatti" fallback={products[0].img} alt="" sizes="(min-width: 700px) 34rem, 92vw" className="lost__bowl" eager />
      </div>
      <h1>Page Not Found</h1>
      <p>
        The page you are looking for has moved or does not exist. Explore our pure, authentic Palmyra palm offerings on our homepage.
      </p>
      <a href="/" onClick={goHome} className="btn btn--order">Return to Homepage</a>
    </main>
  );
}
