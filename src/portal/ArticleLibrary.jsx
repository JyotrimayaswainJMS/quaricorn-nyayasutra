import React, {useState} from 'react';
import {articles} from '../articles';

export default function ArticleLibrary({languages}) {
  const [lang,setLang]=useState(languages[0]);
  return <section className="qp-panel">
    <div className="qp-row">
      <h2>{articles.length} published articles</h2>
      <label>Article language{' '}
        <select value={lang} onChange={e=>setLang(e.target.value)}>
          {languages.map(code=><option key={code} value={code}>{code==='or'?'ଓଡ଼ିଆ':'English'}</option>)}
        </select>
      </label>
    </div>
    <p lang={lang}>{lang==='or'?'କେବଳ ଶିକ୍ଷା ପାଇଁ, ଆଇନଗତ ପରାମର୍ଶ ନୁହେଁ।':'For general information only. Consult a qualified advocate for legal advice.'}</p>
    {articles.map(item=>{
      const story=item[lang];
      return <details className="qp-story" key={item.slug} lang={lang} name="article">
        <summary><small>{story.category}</small><strong>{story.title}</strong></summary>
        <p><em>{story.summary}</em></p>
        {story.paragraphs.map(text=><p key={text}>{text}</p>)}
      </details>;
    })}
  </section>;
}
