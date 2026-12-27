import CardCarousel from './CardCarousel';
import React, {useEffect} from 'react';
import {ArrowRight, ArrowLeft, Clock, Landmark, UsersRound, Scale, Files, Monitor, ShoppingBag} from 'lucide-react';
import {Link} from 'react-router-dom';
import {articles} from '../articles';
import './Articles.css';

const labels = {
  en: {
    title: 'Articles & Blogs', all: 'View All Articles', read: 'Read Article',
    sample: 'Sample content awaiting client review', time: '1 min read',
    disclaimer: 'For educational purposes only. These fictional examples provide general legal information. For advice about your circumstances, consult a qualified legal professional.',
  },
  or: {
    title: 'ପ୍ରବନ୍ଧ ଓ ବ୍ଲଗ୍', all: 'ସମସ୍ତ ପ୍ରବନ୍ଧ ଦେଖନ୍ତୁ', read: 'ପ୍ରବନ୍ଧ ପଢ଼ନ୍ତୁ',
    sample: 'ନମୁନା ଲେଖା ମକ୍କିଲଙ୍କ ସମୀକ୍ଷା ଅପେକ୍ଷାରେ ଅଛି', time: 'ପଢ଼ିବା ସମୟ ୧ ମିନିଟ୍',
    disclaimer: 'କେବଳ ଶିକ୍ଷା ଉଦ୍ଦେଶ୍ୟରେ। ଏହି କାଳ୍ପନିକ ଉଦାହରଣଗୁଡ଼ିକ ସାଧାରଣ ଆଇନଗତ ସୂଚନା ଦିଏ। ନିଜ ପରିସ୍ଥିତି ସମ୍ପର୍କରେ ପରାମର୍ଶ ପାଇଁ ଜଣେ ଯୋଗ୍ୟ ଅଧିବକ୍ତାଙ୍କ ସହ ଆଲୋଚନା କରନ୍ତୁ।',
  },
};

const covers = {court:Landmark, family:UsersRound, scales:Scale, papers:Files, screen:Monitor, bag:ShoppingBag};

function Cover({name}) {
  const Icon = covers[name];
  return <svg viewBox="0 0 480 210" className="article-cover" aria-hidden="true">
    <rect width="480" height="210" fill="currentColor"/>
    <circle cx="240" cy="105" r="145" fill="#98bfe5" opacity=".1"/>
    <circle cx="240" cy="105" r="78" fill="#101c30" fillOpacity=".32" stroke="#dbb86f"/>
    {[0,1,2,3,4,5,6,7].map(i=>
      <path key={i} d={`M-15 ${16+i*12} Q100 ${240+i*6} 240 187 T510 ${20+i*16}`}
        fill="none" stroke="#98bfe5" opacity=".36"/>)}
    <path d="M15 105H162M318 105H465" stroke="#dbb86f"/>
    <Icon x={190} y={55} size={100} strokeWidth={1.1} color="#fff1cf"/>
  </svg>;
}

export default function Articles({lang, page}) {
  const t = labels[lang];
  const link = slug => '/insights'+(slug==='all'?'':'/'+slug)+(lang==='or'?'?lang=or':'');
  const entry = articles.find(item => item.slug === page);
  const story = entry?.[lang];
  const Heading = page ? 'h1' : 'h2';
  useEffect(()=>{
    if (!page) return;
    const previousTitle = document.title;
    document.title = [story?.title, t.title].filter(Boolean).join(' | ');
    return () => { document.title = previousTitle; };
  },[page,story,t]);

  return <section id="articles" className="section articles">
    <div className={story ? 'shell article-detail' : 'shell'}>
      {story ? <>
        <Link className="article-link" to={link('all')}><ArrowLeft size={18}/>{t.all}</Link>
        <article>
          <p className="article-meta">{story.category} <span><Clock size={15}/>{t.time}</span></p>
          <h1>{story.title}</h1>
          <p className="article-review">{t.sample}</p>
          <Cover name={entry.cover}/>
          {story.paragraphs.map(text=><p className="article-body" key={text}>{text}</p>)}
        </article>
      </> : <>
        <div className="articles-heading">
          <div><Heading>{t.title}</Heading><p className="article-review">{t.sample}</p></div>
          {!page && <Link className="btn dark-btn" to={link('all')}>{t.all} <ArrowRight size={18}/></Link>}
        </div>
        <CardCarousel lang={lang} title={t.title} className="article-grid">
          {articles.map(item=>{
            const {category,title,summary}=item[lang];
            const CardTitle=page?'h2':'h3';
            return <article className="article-card" key={item.slug}>
              <Cover name={item.cover}/>
              <div className="article-copy">
                <p className="article-meta">{category}<span><Clock size={15}/>{t.time}</span></p>
                <CardTitle>{title}</CardTitle>
                <p>{summary}</p>
                <Link to={link(item.slug)} className="article-link" aria-label={t.read+' — '+title}>{t.read}<ArrowRight size={17}/></Link>
              </div>
            </article>;
          })}
        </CardCarousel>
      </>}
      <p className="article-disclaimer">{t.disclaimer}</p>
    </div>
  </section>;
}
