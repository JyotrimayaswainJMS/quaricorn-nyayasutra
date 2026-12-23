import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import './ImageSlider.css';

const slides = [
  {
    image: '/images/slider/Chinmaya3.jpeg',
    alt: {
      en: 'A Quaricorn Nyayasutra team member seated beside the initiative’s bilingual name and justice emblem',
      or: 'Quaricorn Nyayasutra ନାମ ଓ ନ୍ୟାୟ ପ୍ରତୀକ ପାଖରେ ବସିଥିବା ଦଳର ଜଣେ ସଦସ୍ୟ',
    },
    title: { en: 'Rooted in principle. Built for people.', or: 'ନୀତିରେ ମୂଳ। ଲୋକଙ୍କ ପାଇଁ।' },
    label: { en: 'QUARICORN NYAYASUTRA', or: 'କ୍ୱାରିକର୍ଣ୍ଣ ନ୍ୟାୟସୂତ୍ର' },
  },  
  {
    image: '/images/slider/Chinmaya1.jpeg',
    alt: {
      en: 'A Quaricorn Nyayasutra team member seated in a law office',
      or: 'ଆଇନ କାର୍ଯ୍ୟାଳୟରେ ବସିଥିବା Quaricorn Nyayasutra ଦଳର ଜଣେ ସଦସ୍ୟ',
    },
    title: { en: 'A more informed tomorrow', or: 'ଅଧିକ ସଚେତନ ଆଗାମୀକାଲି' },
    label: { en: 'KNOWLEDGE • DIGNITY • JUSTICE', or: 'ଜ୍ଞାନ • ମର୍ଯ୍ୟାଦା • ନ୍ୟାୟ' },
  },
  {
    image: '/images/slider/Chinmaya2.jpeg',
    alt: {
      en: 'A Quaricorn Nyayasutra team member standing in a modern legal office',
      or: 'ଆଧୁନିକ ଆଇନ କାର୍ଯ୍ୟାଳୟରେ ଠିଆ ହୋଇଥିବା Quaricorn Nyayasutra ଦଳର ଜଣେ ସଦସ୍ୟ',
    },
    title: { en: 'Making legal awareness accessible', or: 'ଆଇନ ସଚେତନତାକୁ ସହଜରେ ଉପଲବ୍ଧ କରିବା' },
    label: { en: 'A PEOPLE-FIRST INITIATIVE', or: 'ଲୋକମାନଙ୍କ ପାଇଁ ଏକ ପ୍ରୟାସ' },
  },
  {
    image: '/images/slider/DE15-SUPREMECOURTOFINDIAa.jpg',
    alt: {
      en: 'The Supreme Court of India building in New Delhi',
      or: 'ନୂଆଦିଲ୍ଲୀରେ ଥିବା ଭାରତର ସର୍ବୋଚ୍ଚ ନ୍ୟାୟାଳୟ ଭବନ',
    },
    title: { en: 'The rule of law. A right for everyone.', or: 'ଆଇନର ଶାସନ। ସମସ୍ତଙ୍କର ଅଧିକାର।' },
    label: { en: 'JUSTICE & THE CONSTITUTION', or: 'ନ୍ୟାୟ ଓ ସମ୍ବିଧାନ' },
  },
];

const copy = {
  en: {
    heading: 'A closer look at our purpose',
    previous: 'Show previous image',
    next: 'Show next image',
    goTo: (number) => `Go to image ${number}`,
    slide: (number, total) => `Image ${number} of ${total}`,
  },
  or: {
    heading: 'ଆମ ଉଦ୍ଦେଶ୍ୟର ଏକ ଝଲକ',
    previous: 'ପୂର୍ବ ଛବି ଦେଖନ୍ତୁ',
    next: 'ପରବର୍ତ୍ତୀ ଛବି ଦେଖନ୍ତୁ',
    goTo: (number) => `${number} ନମ୍ବର ଛବିକୁ ଯାଆନ୍ତୁ`,
    slide: (number, total) => `${total} ମଧ୍ୟରୁ ${number} ନମ୍ବର ଛବି`,
  },
};

const AUTOPLAY_DELAY = 5000;
const SWIPE_THRESHOLD = 48;

export default function ImageSlider({ lang = 'en' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);
  const hovered = useRef(false);
  const focused = useRef(false);
  const language = lang === 'or' ? 'or' : 'en';
  const text = copy[language];
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (paused) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(timer);
  }, [paused]);

  const showSlide = (index) => {
    setActiveIndex((index + slides.length) % slides.length);
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const distance = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(distance) >= SWIPE_THRESHOLD) {
      showSlide(activeIndex + (distance < 0 ? 1 : -1));
    }
    touchStartX.current = null;
  };

  return (
    <section className="image-slider-section" aria-labelledby="image-slider-heading">
      <div className="shell">
        <div className="image-slider-heading-row">
          <div>
            <span className="kicker">{activeSlide.label[language]}</span>
            <h2 id="image-slider-heading">{text.heading}</h2>
          </div>
          <span className="image-slider-count" aria-live="polite">
            {text.slide(activeIndex + 1, slides.length)}
          </span>
        </div>

        <div
          className="image-slider"
          onMouseEnter={() => {
            hovered.current = true;
            setPaused(true);
          }}
          onMouseLeave={() => {
            hovered.current = false;
            setPaused(focused.current);
          }}
          onFocusCapture={() => {
            focused.current = true;
            setPaused(true);
          }}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              focused.current = false;
              setPaused(hovered.current);
            }
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="image-slider-frame" aria-live="off">
            <img
              key={activeSlide.image}
              className="image-slider-photo"
              src={activeSlide.image}
              alt={activeSlide.alt[language]}
              draggable="false"
            />
            <div className="image-slider-shade" />
            <div className="image-slider-caption" aria-live="polite">
              <span>{activeSlide.label[language]}</span>
              <h3>{activeSlide.title[language]}</h3>
            </div>
            <div className="image-slider-controls">
              <button
                className="image-slider-arrow"
                type="button"
                onClick={() => showSlide(activeIndex - 1)}
                aria-label={text.previous}
              >
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              <button
                className="image-slider-arrow"
                type="button"
                onClick={() => showSlide(activeIndex + 1)}
                aria-label={text.next}
              >
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="image-slider-footer">
            <div className="image-slider-dots" role="group" aria-label={text.heading}>
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  className={`image-slider-dot${index === activeIndex ? ' is-active' : ''}`}
                  type="button"
                  onClick={() => showSlide(index)}
                  aria-label={text.goTo(index + 1)}
                  aria-current={index === activeIndex ? 'true' : undefined}
                />
              ))}
            </div>
            <span className="image-slider-index" aria-hidden="true">
              {String(activeIndex + 1).padStart(2, '0')} <i /> {String(slides.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
