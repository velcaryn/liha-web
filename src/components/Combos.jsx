import React from 'react';
import { combos, comboItems, comboLine, copy, season, waLink, waOrder, brand } from '../config/site';
import { Cutout } from './NameTile';
import WhatsAppIcon from './WhatsAppIcon';
import useSeason from '../hooks/useSeason';

/**
 * The countdown, as one bar across the section. Real, in minutes, and gone
 * once the season is over: nothing sits beside it, so it leaves no hole.
 */
function Countdown() {
  const now = useSeason();
  if (now.phase === 'over') return null;

  const arrived = now.phase === 'arrived';
  const bookMsg = `Hi ${brand.shortName} team, I want to book a ${arrived ? 'Welcome 2027 batch' : 'Year-End batch before 2027'}!`;
  const units = [['days', 'Days'], ['hours', 'Hours'], ['minutes', 'Mins']];

  return (
    <div className="count" data-nosnippet="">
      <h3>{arrived ? season.arrived : season.title}</h3>
      {!arrived && (
        <div role="timer" aria-label={season.title}>
          <dl>
            {units.map(([key, label]) => (
              <div key={key}>
                <dt>{label}</dt>
                <dd>{String(now[key]).padStart(2, '0')}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      <p>{season.note}</p>
      <a href={waLink(bookMsg)} target="_blank" rel="noopener noreferrer" className="link">Book a Welcome 2027 batch</a>
    </div>
  );
}

/**
 * Two products side by side, each on its own colour, with a plus on the seam.
 * Drawn from the cut-outs the products already have, so a new pair in
 * config/site.js needs no new picture.
 */
export function Duo({ combo, sizes, alt }) {
  return (
    <div className="duo">
      {comboItems(combo).map((p) => (
        <span key={p.slug} className={`duo__half tone-${p.tone}${p.pieces ? ' duo__half--cropped' : ''}`}>
          <Cutout slug={p.pieces || p.slug} fallback={p.img} alt={alt ? `${p.name} (${p.tamil})` : ''} sizes={sizes} />
        </span>
      ))}
      <span className="duo__plus" aria-hidden="true">+</span>
    </div>
  );
}

function ComboText({ combo }) {
  return (
    <div className="combo__text">
      <h3>{combo.name}</h3>
      {combo.tamil && <p className="combo__tamil" lang="ta">{combo.tamil}</p>}
      <p className="combo__line">{comboLine(combo)}</p>
      <p>{combo.desc}</p>
      <div className="combo__do">
        <a href={waOrder(`the ${combo.name} (${comboLine(combo)})`)} target="_blank" rel="noopener noreferrer" className="btn btn--order">
          <WhatsAppIcon size={18} />
          <span>Order {combo.name}</span>
        </a>
        {combo.link
          ? <a href={combo.link.href} className="link">{combo.link.label}</a>
          : <p className="combo__note">{copy.combosNote}</p>}
      </div>
    </div>
  );
}

export default function Combos() {
  const [hamper, ...pairs] = combos;

  return (
    <section id="combos" className="section combos on-dark" aria-labelledby="combos-heading">
      <div className="wrap">
        <div className="head">
          <h2 id="combos-heading">{copy.combosTitle}<span lang="ta">{copy.combosTamil}</span></h2>
          <p>{copy.combosSubtitle}</p>
        </div>

        <Countdown />

        <div className="combos__goods">
          <article id={hamper.id} className="combo combo--hamper">
            <div className={`combo__photo tone-${hamper.tone}`}>
              <Cutout
                slug={hamper.cutout}
                alt={`${hamper.name}: ${comboLine(hamper)}`}
                sizes="(min-width: 1100px) 700px, 96vw"
              />
            </div>
            <ComboText combo={hamper} />
          </article>

          {pairs.map((c) => (
            <article key={c.id} id={c.id} className="combo">
              <Duo combo={c} sizes="(min-width: 1100px) 210px, 48vw" alt />
              <ComboText combo={c} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
