import { useEffect, useState } from 'react';
import { season } from '../config/site';

/**
 * Where we are in the season: 'before' the date (with the time left),
 * 'arrived' on and after it, or 'over' once the whole thing should be gone.
 *
 * Counts in minutes, not seconds. A figure that changes sixty times a minute
 * pulls the eye away from the products and tells nobody anything new.
 */
function read() {
  const now = Date.now();
  if (now >= new Date(season.endsAt).getTime()) return { phase: 'over' };
  const left = new Date(season.target).getTime() - now;
  if (left <= 0) return { phase: 'arrived' };
  const total = Math.floor(left / 60000);
  return {
    phase: 'before',
    days: Math.floor(total / 1440),
    hours: Math.floor(total / 60) % 24,
    minutes: total % 60,
    nextTick: (left % 60000) + 50,
  };
}

export default function useSeason() {
  const [state, setState] = useState(read);

  useEffect(() => {
    if (state.phase !== 'before') return undefined;
    const timer = setTimeout(() => setState(read()), state.nextTick);
    // A phone that slept through the night wakes with an old figure on it.
    const onVisible = () => { if (!document.hidden) setState(read()); };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [state]);

  return state;
}

/** "8 days", "1 day" or, on the last day, "5 hours". */
export function shortCount({ days, hours, minutes }) {
  const unit = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  if (days > 0) return unit(days, 'day');
  if (hours > 0) return unit(hours, 'hour');
  return unit(Math.max(1, minutes), 'minute');
}
