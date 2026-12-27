import CardCarousel from './CardCarousel';
import React from 'react';
import { Quote, UserRound } from 'lucide-react';
import './Testimonials.css';

const copy = {
  en: {
    title: 'Testimonials',
    note: 'These sample cards contain no client feedback.',
    sample: 'Sample',
    anonymous: 'Anonymous profile',
    cards: [
      'Space for a short reflection on the first consultation and the questions discussed.',
      'Space for a comment about communication and how the next steps were explained.',
      'Space for a closing reflection on the experience, without personal or case details.',
    ],
  },
  or: {
    title: 'ମତାମତ',
    note: 'ଏହି ନମୁନାଗୁଡ଼ିକରେ କୌଣସି ମକ୍କିଲଙ୍କ ମତାମତ ନାହିଁ।',
    sample: 'ନମୁନା',
    anonymous: 'ପରିଚୟ ଗୋପନ ରଖାଯାଇଛି',
    cards: [
      'ପ୍ରଥମ ପରାମର୍ଶ ଓ ସେଥିରେ ଆଲୋଚିତ ପ୍ରଶ୍ନଗୁଡ଼ିକ ବିଷୟରେ ସଂକ୍ଷିପ୍ତ ମତାମତ ପାଇଁ ସ୍ଥାନ।',
      'ଯୋଗାଯୋଗ ଓ ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପଗୁଡ଼ିକ କିପରି ବୁଝାଇ ଦିଆଯାଇଥିଲା ସେ ବିଷୟରେ ମତାମତ ପାଇଁ ସ୍ଥାନ।',
      'ବ୍ୟକ୍ତିଗତ ତଥ୍ୟ ବା ମାମଲାର ବିବରଣୀ ନ ଦେଇ ସାମଗ୍ରିକ ଅନୁଭୂତି ଲେଖିବା ପାଇଁ ସ୍ଥାନ।',
    ],
  },
};

export default function Testimonials({ lang }) {
  const t = copy[lang];
  return (
    <section id="testimonials" className="section testimonials" aria-labelledby="testimonials-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="testimonials-title">{t.title}</h2>
          <p>{t.note}</p>
        </div>
        <CardCarousel lang={lang} title={t.title} className="testimonial-grid" limit={2}>
          {t.cards.map((text, index) => (
            <article key={index}>
              <div className="testimonial-label">
                <Quote size={30} fill="currentColor" aria-hidden="true"/>
                <span>{t.sample} {String(index + 1).padStart(2, '0')}</span>
              </div>
              <p>{text}</p>
              <div className="testimonial-profile">
                <UserRound size={40} strokeWidth={1.5} aria-hidden="true"/>
                {t.anonymous}
              </div>
            </article>
          ))}
        </CardCarousel>
      </div>
    </section>
  );
}
