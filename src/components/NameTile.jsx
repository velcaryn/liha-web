import React from 'react';
import cutouts from '../config/cutouts.json';

/**
 * The product, cut out of its studio photo, in front of its own Tamil name.
 *
 * The name is real text, sized so its longest word fills the tile. Config
 * carries the measured width of that word (wordEm); a product added without
 * one gets an estimate from its letters, deliberately a little wide so the
 * name can only come out smaller than the tile, never clipped by it.
 *
 * aria-hidden because the picture's alt text already says both names.
 */
function estimateEm(name) {
  const count = (word) =>
    typeof Intl !== 'undefined' && Intl.Segmenter
      ? [...new Intl.Segmenter('ta', { granularity: 'grapheme' }).segment(word)].length
      : word.length * 0.75;
  return Math.max(2.4, Math.max(...name.split(' ').map(count)) * 0.92);
}

export const wordEm = (p) => p.wordEm || estimateEm(p.tamil);

/** Cut-out of a product at the sizes scripts/cutouts writes. */
export function Cutout({ slug, fallback, alt, sizes, className, eager = false }) {
  const dims = cutouts[slug];
  if (!dims) {
    return <img src={fallback} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" width="900" height="900" />;
  }
  const at = (w) => `/images/cutouts/${slug}-${w}.webp`;
  return (
    <img
      src={at(560)}
      srcSet={`${at(240)} 240w, ${at(560)} 560w, ${at(900)} ${dims[0]}w`}
      sizes={sizes}
      width={dims[0]}
      height={dims[1]}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      // React replaces the prebuilt HTML on load. An async decode would leave
      // the opening picture blank for a frame at that moment.
      decoding={eager ? 'sync' : 'async'}
    />
  );
}

/** `small` is for tiles in a row: names of two words are set a little smaller,
 *  and a cropped photo gives way to its `pieces` cut-out, so every tile of the
 *  row has its name on top and its product on the same floor. */
export default function NameTile({ p, href, sizes, className = '', eager = false, small = false }) {
  const Tag = href ? 'a' : 'div';
  const pieces = small && p.pieces;
  const side = pieces ? 'pieces' : p.bleed;
  return (
    <Tag
      href={href}
      className={`tile tone-${p.tone || 'leaf'}${side ? ` tile--${side}` : ''}${small ? ' tile--small' : ''} ${className}`.trim()}
      style={{ '--em': wordEm(p) }}
    >
      <span className="tile__name" lang="ta" aria-hidden="true">
        {p.tamil.split(' ').map((word) => <span key={word}>{word}</span>)}
      </span>
      <Cutout slug={pieces || p.slug} fallback={p.img} alt={`${p.name} (${p.tamil})`} sizes={sizes} className="tile__img" eager={eager} />
    </Tag>
  );
}
