import React, { useState, useEffect } from 'react';
import { waLink } from '../config/site';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [carouselIndex, setCarouselIndex] = useState(0);

  const HERO_ROTATING_MESSAGES = [
    {
      emoji: '🪔',
      text: 'Diwali Festive Sweets LIVE • Handcrafted Athirasam & Munthiri Kothu',
      cta: 'Order Now',
    },
    {
      emoji: '💥',
      text: '100% Traditional Pure Jaggery • Zero Refined White Sugar',
      cta: 'Pre-Order',
    },
    {
      emoji: '✨',
      text: 'Authentic Heritage Recipes • Fresh Festive Batches Daily',
      cta: 'Order Now',
    },
    {
      emoji: '🪔',
      text: 'Diwali Pre-Orders Closing Soon • Dispatched Across India',
      cta: 'Book Now',
    },
  ];

  useEffect(() => {
    const msgTimer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % HERO_ROTATING_MESSAGES.length);
    }, 3200);
    return () => clearInterval(msgTimer);
  }, [HERO_ROTATING_MESSAGES.length]);

  useEffect(() => {
    const now = new Date();
    // Diwali festive dispatch cutoff target
    let target = new Date(now.getFullYear(), 10, 1, 23, 59, 59); // Nov 1
    if (now.getTime() > target.getTime()) {
      target = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000 + 14 * 60 * 60 * 1000);
    }

    const updateTimer = () => {
      const diff = target.getTime() - new Date().getTime();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, []);

  const activeMsg = HERO_ROTATING_MESSAGES[carouselIndex];
  const festiveRibbonWa = waLink(`Hi Liha team, Diwali Festive Sale is LIVE! I would like to order the festive sweets (Athirasam & Munthiri Kothu)`);

  return (
    <section className="hero-section">
      {/* Subtle Transparent Palm Groves Watermark Backdrop */}
      <div className="hero-backdrop" aria-hidden="true">
        <img
          src="/images/palm-illustration.webp"
          alt=""
          className="hero-backdrop-img"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      {/* Floating Decorative Festive Crackers & Diyas */}
      <div className="hero-festive-decor" aria-hidden="true">
        <span className="festive-sparkle sparkle-1">✨</span>
        <span className="festive-sparkle sparkle-2">💥</span>
        <span className="festive-sparkle sparkle-3">✨</span>
        <span className="festive-sparkle sparkle-4">💥</span>
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          {/* Festive Announcement Carousel Ribbon (Direct WhatsApp Order Link) */}
          <div className="hero-top-badge-wrap">
            <a
              href={festiveRibbonWa}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-word-carousel-ribbon"
              title="Click to Order Diwali Sweets on WhatsApp"
            >
              <span className="hero-ribbon-diya" aria-hidden="true">{activeMsg.emoji}</span>
              <span className="hero-ribbon-track" key={carouselIndex}>
                <span className="hero-ribbon-text">{activeMsg.text}</span>
              </span>
              <span className="hero-ribbon-action">
                <span>{activeMsg.cta}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </span>
              <span className="hero-ribbon-sparkle" aria-hidden="true">✨</span>
            </a>
          </div>

          <h1 className="hero-headline">
            Traditional Palm Jaggery &amp; Festive Delicacies, Reimagined
          </h1>

          <div className="hero-tamil" lang="ta">
            உண்மையான பாரம்பரிய பனை கருப்பட்டி &amp; தீபாவளி பலகாரங்கள்
          </div>

          <p className="hero-desc">
            Handcrafted with zero chemical bleaching and zero artificial preservatives. From pure wood-fired Palmyra palm jaggery to festive Athirasam and Kanyakumari Munthiri Kothu made with traditional pure jaggery.
          </p>

          {/* High-FOMO Diwali Countdown Timer Box */}
          <div className="hero-diwali-timer-card">
            <div className="hero-timer-header">
              <div className="hero-timer-title-group">
                <span className="hero-diya-glow">🪔</span>
                <span className="hero-timer-title">Diwali Pre-Orders Closing Soon</span>
              </div>
              <span className="hero-timer-stock-tag glowing-percent">85% Pre-Order Done ✨</span>
            </div>

            <div className="hero-timer-grid" role="timer" aria-label="Diwali order deadline countdown">
              <div className="hero-timer-unit">
                <span className="hero-timer-num">{timeLeft.days}</span>
                <span className="hero-timer-lbl">Days</span>
              </div>
              <span className="hero-timer-colon" aria-hidden="true">:</span>
              <div className="hero-timer-unit">
                <span className="hero-timer-num">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="hero-timer-lbl">Hours</span>
              </div>
              <span className="hero-timer-colon" aria-hidden="true">:</span>
              <div className="hero-timer-unit">
                <span className="hero-timer-num">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="hero-timer-lbl">Mins</span>
              </div>
              <span className="hero-timer-colon" aria-hidden="true">:</span>
              <div className="hero-timer-unit">
                <span className="hero-timer-num">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="hero-timer-lbl">Secs</span>
              </div>
            </div>

            <div className="hero-timer-progress glowing-progress">
              <div className="hero-timer-progress-bar" style={{ width: '85%' }}>
                <span className="progress-shimmer" aria-hidden="true"></span>
                <span className="progress-sparkle" aria-hidden="true">✨</span>
              </div>
            </div>
            <p className="hero-timer-note">
              Order now to guarantee delivery before Diwali celebrations begin.
            </p>
          </div>

          {/* CTAs */}
          <div className="hero-actions">
            <a
              href={waLink("Hi Liha team, I would like to order Diwali festive sweets and Karupatti")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp hero-btn hero-btn-primary"
            >
              <WhatsAppIcon size={20} color="#ffffff" />
              <span>Order on WhatsApp Now</span>
            </a>
            <a href="#products" className="btn btn-outline hero-btn hero-btn-secondary">
              <span>View Diwali Specials</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          {/* Trust Strip */}
          <div className="hero-trust-strip">
            <div className="hero-trust-item">
              <ShieldCheck size={18} color="var(--secondary)" aria-hidden="true" />
              <span>100% Pure &amp; Unbleached</span>
            </div>
            <div className="hero-trust-item">
              <Sparkles size={18} color="var(--accent-orange)" aria-hidden="true" />
              <span>Wood-Fired Small Batches</span>
            </div>
            <div className="hero-trust-item">
              <span className="hero-trust-emoji" aria-hidden="true">📦</span>
              <span>Fast Doorstep Delivery Across India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
