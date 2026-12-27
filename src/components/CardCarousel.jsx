import React, {Children, useState, useEffect} from 'react';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import './CardCarousel.css';

export default function CardCarousel({children, lang, title, className, limit = 3}) {
  const cards = Children.toArray(children);
  const [start, setStart] = useState(0);
  const [columns, setColumns] = useState(getColumns);

  function getColumns() {
    if (window.matchMedia('(max-width: 640px)').matches) return 1;
    return window.matchMedia('(max-width: 1024px)').matches ? 2 : 3;
  }

  useEffect(() => {
    const resize = () => setColumns(getColumns());
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const count = cards.length;
  const visible = Math.min(limit, columns, count);
  const move = step => setStart(index => (index + step + count) % count);
  const labels = lang === 'or' ? ['ପୂର୍ବ', 'ପରବର୍ତ୍ତୀ'] : ['Previous', 'Next'];

  return <div role="group" aria-label={title}>
    <div className={className} style={{gridTemplateColumns:'repeat('+visible+', minmax(0, 1fr))'}}>
      {Array.from({length:visible}, (_, i) => cards[(start + i) % count])}
    </div>
    {visible < count && <div className="card-controls">
      <button type="button" aria-label={labels[0]+' · '+title} onClick={()=>move(-1)}><ArrowLeft size={20}/></button>
      <span aria-live="polite" aria-atomic="true">{start + 1} / {count}</span>
      <button type="button" aria-label={labels[1]+' · '+title} onClick={()=>move(1)}><ArrowRight size={20}/></button>
    </div>}
  </div>;
}
