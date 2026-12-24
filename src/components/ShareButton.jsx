import React, { useRef, useState } from 'react';
import { Share2 } from 'lucide-react';

/**
 * Share affordance for a product page, positioned over the hero image.
 *
 * Native share sheet where the browser supports it (Android Chrome, iOS
 * Safari), which is exactly the "share to any IM" behaviour asked for.
 * Everywhere else, copy the link to the clipboard and show a toast, with a
 * final fallback for contexts where the Clipboard API is unavailable
 * (non-secure origins, very old browsers).
 *
 * The shared message is built as ONE block of text with the link as its
 * own first line, then handed to every path (native share, clipboard,
 * legacy copy) exactly the same way. This is deliberate, not incidental:
 *
 * 1. `navigator.share({ text, url })` does not compose the same order on
 *    every platform. Android appends `url` after `text` when the target
 *    app only accepts a single text field, which put the link last even
 *    though the clipboard path (which only ever had one string) put it
 *    first. Passing everything as one `text` string and leaving `url`
 *    out of the share call keeps the order identical everywhere.
 * 2. A link on its own first line, not buried after other text, is what
 *    WhatsApp's own unfurler looks for to build a rich link preview when
 *    the message lands in a chat, which is the actual point of sharing.
 *
 * Deliberately no wa.me link anywhere in the text: a second URL in the
 * message competes with the product link for which one gets unfurled,
 * and previously won, showing a WhatsApp preview instead of the
 * product's own image and description.
 */
export default function ShareButton({ url, title, tamil, text, phoneDisplay }) {
  const [toast, setToast] = useState(false);
  const [toastPos, setToastPos] = useState(null);
  const hideTimer = useRef(null);
  const inputRef = useRef(null);
  const btnRef = useRef(null);

  const nameLine = tamil ? `${text} (${tamil})` : text;
  const shareText = [
    url,
    nameLine,
    `Order now @ ${phoneDisplay}`,
  ].join('\n');

  const showToast = () => {
    // Positioned in the viewport from the button's own rect, not relative
    // to any CSS ancestor: this component is reused inside containers that
    // clip overflow for their own reasons (a rounded product card image),
    // and a toast positioned relative to one of those never becomes
    // visible there.
    const rect = btnRef.current?.getBoundingClientRect();
    // Kept 8px inside the screen: beside a button on the left half of a
    // phone, a right-aligned toast would otherwise start off the edge.
    const room = window.innerWidth - 112;
    if (rect) setToastPos({ top: rect.bottom + 8, right: Math.max(8, Math.min(window.innerWidth - rect.right, room)) });
    setToast(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setToast(false), 2200);
  };

  const legacyCopy = () => {
    const input = inputRef.current;
    if (!input) return false;
    input.value = shareText;
    input.hidden = false;
    input.focus();
    input.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    input.hidden = true;
    return ok;
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        // `url` deliberately left out here: shareText already opens with
        // it, and some Android share targets append `url` again after
        // `text` when they only accept one field, which would print the
        // link twice.
        await navigator.share({ title, text: shareText });
        return;
      } catch (err) {
        // AbortError fires when the person just closes the share sheet.
        // Nothing went wrong, so do not fall through to the copy toast.
        if (err?.name === 'AbortError') return;
      }
    }

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(shareText);
        showToast();
        return;
      } catch {
        // fall through to the legacy path below
      }
    }

    if (legacyCopy()) showToast();
  };

  return (
    <div className="share-btn-wrap">
      <button
        ref={btnRef}
        type="button"
        className="share-btn"
        onClick={(e) => {
          // Stops the tap from also being read as "tap anywhere on the
          // card" by useTapNavigate on the home page grid, which would
          // otherwise navigate to the product page as well as sharing it.
          e.stopPropagation();
          handleShare();
        }}
        aria-label={`Share ${title}`}
        title="Share"
      >
        <Share2 size={18} aria-hidden="true" />
      </button>

      {/* The region is always here and its text comes and goes: that is what
          makes a screen reader say it, and only when something was copied. */}
      <span role="status">
        {toast && <span className="share-toast" style={toastPos}>Link copied</span>}
      </span>

      {/* Off-screen input used only by the legacy execCommand('copy') path. */}
      <input ref={inputRef} type="text" readOnly hidden className="share-legacy-input" />
    </div>
  );
}
