import React from 'react';
import { waLink, brand, season } from '../config/site';
import useSeason, { shortCount } from '../hooks/useSeason';

/**
 * The seasonal strip above the menu: one line, one figure, one action.
 *
 * It replaced a scrolling marquee of five messages. Text that moves and
 * cannot be paused fails WCAG 2.2.2, and nobody waits for the fifth message.
 * Dates and wording come from `season` in config/site.js, and the strip
 * removes itself once the season is over.
 */
export default function DiwaliBanner() {
  const now = useSeason();
  if (now.phase === 'over') return null;

  const arrived = now.phase === 'arrived';
  const seasonalOrderMsg = `Hi ${brand.name} team, ${arrived ? '' : 'I saw the Year-End Sale! '}I would like to order Karupatti, Chukku Karupatti, and Festive Sweets.`;

  return (
    <aside className="strip on-dark" aria-label="Year-End Sale Announcement">
      <a href={waLink(seasonalOrderMsg)} target="_blank" rel="noopener noreferrer" className="wrap strip__link">
        <span className="strip__text">{arrived ? season.stripArrived : season.strip}</span>
        {!arrived && (
          <span className="strip__count" data-nosnippet="">
            <b>{shortCount(now)}</b> {season.toGo}
          </span>
        )}
      </a>
    </aside>
  );
}
