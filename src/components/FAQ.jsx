import React from 'react';
import { waLink } from '../config/site';
import WhatsAppIcon from './WhatsAppIcon';

// Exported as the single source of truth for FAQ content. The FAQPage
// JSON-LD in index.html is generated from this array by
// scripts/sync-faq-schema.mjs, so the two can never drift. Google treats
// structured data that disagrees with the visible page as a spam signal.
// Edit questions and answers here only.
export const faqs = [
  {
    question: 'How long does Karupatti stay fresh and how should I store it?',
    answer: 'Pure Palm Jaggery has a natural shelf-life of 6 to 12 months. Store it in an airtight container in a cool, dry place away from direct moisture. Because our Karupatti is 100% natural with zero preservatives, refrigeration in warm humid months will help preserve its firm texture.'
  },
  {
    question: 'How does shipping work and what are the delivery timelines?',
    answer: 'We dispatch all orders via express air/surface couriers within 24 to 48 hours of order confirmation. Delivery typically takes 2-3 business days across South India (Tamil Nadu, Karnataka, Kerala, AP/Telangana) and 4-6 business days for the rest of India.'
  },
  {
    question: 'Will adding Karupatti to hot tea or filter coffee curdle the milk?',
    answer: 'Pure, authentic palm jaggery does not curdle milk when added properly. For best results with hot tea or filter coffee, brew your beverage first, turn off the heat, and stir in powdered Karupatti just before serving.'
  },
  {
    question: 'Is Karupatti a good swap for refined sugar?',
    answer: 'Published research places palm jaggery at a Glycemic Index of roughly 35 to 42, against 65 to 70 for refined white sugar, and because it is unrefined it keeps natural iron and trace minerals that refining removes. It is still a sugar and still adds calories, so treat it as a better-quality sweetener rather than a health food. If you are managing diabetes or any medical condition, please talk to your doctor before changing your diet.'
  },
  {
    question: 'How is pure Karupatti made and how does it differ from regular jaggery?',
    answer: 'Liha Karupatti is made purely from the fresh inflorescence nectar of Palmyra palm trees (Padaneer). It is slowly evaporated over firewood without adding any white sugar, artificial colors, sodium hydrosulphite, or chemical bleaching agents.'
  },
  {
    question: 'What payment methods do you accept for WhatsApp orders?',
    answer: 'We accept all major UPI apps (Google Pay, PhonePe, Paytm), Net Banking, and direct bank transfers. Once you confirm your items via WhatsApp, our team will provide secure payment details and immediate order confirmation.'
  }
];

// Native <details>: it opens with a tap, Enter or Space, works before any
// script arrives, and the shared name lets only one stay open. The answers
// are always in the HTML, which matters: GPTBot, PerplexityBot and Google's
// AI Overviews fetchers do not click anything open, so an answer that only
// exists after a click is one nobody can cite.
export default function FAQ() {
  return (
    <section id="faq" className="section faq">
      <div className="wrap faq__grid">
        <div className="faq__side">
          <div className="head">
            <h2>Frequently Asked Questions</h2>
            <p>Everything you need to know about our pure Palmyra palm products, storage, and pan-India delivery.</p>
          </div>
          <div className="faq__help">
            <h3>Still have a question?</h3>
            <p>Our team is happy to assist you directly on WhatsApp.</p>
            <a
              href={waLink('Hi Liha Team, I have a question about your products')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--line"
            >
              <WhatsAppIcon size={18} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="faq__list">
          {faqs.map((item) => (
            <details key={item.question} name="faq">
              <summary>
                <h3>{item.question}</h3>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
