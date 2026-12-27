import React, {useState} from 'react';
import {demoArticles} from './demoArticles';

export default function ArticleLibrary({languages}) {
  const [lang,setLang]=useState(languages[0]);
  return <section className="qp-panel">
    <div className="qp-row">
      <h2>{demoArticles.length} sample articles</h2>
      <label>Article language{' '}
        <select value={lang} onChange={e=>setLang(e.target.value)}>
          {languages.map(code=><option key={code} value={code}>{code==='or'?'ଓଡ଼ିଆ':'English'}</option>)}
        </select>
      </label>
    </div>
    <p lang={lang}>{lang==='or'?'ମକ୍କିଲଙ୍କ ସମୀକ୍ଷା ଅପେକ୍ଷାରେ ଥିବା ନମୁନା ଲେଖା। କେବଳ ଶିକ୍ଷା ପାଇଁ, ଆଇନଗତ ପରାମର୍ଶ ନୁହେଁ।':'Sample drafts awaiting client review. For education only. These examples do not provide legal advice.'}</p>
    {demoArticles.map(item=>{
      const story=item[lang];
      return <details className="qp-story" key={item.slug} lang={lang} name="article">
        <summary><small>{story.category}</small><strong>{story.title}</strong></summary>
        <p><em>{story.summary}</em></p>
        {story.paragraphs.map(text=><p key={text}>{text}</p>)}
      </details>;
    })}
  </section>;
}
