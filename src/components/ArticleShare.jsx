import React, {useState} from 'react';
import {Share2, Copy} from 'lucide-react';

export default function ArticleShare({lang, title, path}) {
  const [status,setStatus] = useState('');
  const or = lang === 'or';
  const url = new URL(path, window.location.origin).href;
  const encoded = encodeURIComponent(url);
  const label = or ? 'ସେୟାର କରନ୍ତୁ' : 'Share';
  const targets = [
    ['WhatsApp','https://wa.me/?text='+encodeURIComponent(title+'\n'+url)],
    ['Facebook','https://www.facebook.com/sharer/sharer.php?u='+encoded],
    ['LinkedIn','https://www.linkedin.com/sharing/share-offsite/?url='+encoded],
  ];

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  }

  async function share() {
    try {
      await navigator.share({title,url});
    } catch (error) {
      if (error.name !== 'AbortError') setStatus('manual');
    }
  }

  return <div className="article-share" role="group" aria-label={label+' · '+title}>
    {targets.map(([name,href])=><a key={name} href={href} target="_blank" rel="noopener noreferrer">{name}</a>)}
    {navigator.share && <button onClick={share}><Share2 size={16}/>{label}</button>}
    <button onClick={copyLink}><Copy size={16}/>{or?'ଲିଙ୍କ୍ କପି କରନ୍ତୁ':'Copy link'}</button>
    <span role="status">{status==='copied' && (or?'ଲିଙ୍କ୍ କପି ହେଲା':'Link copied')}</span>
    {status==='manual' && <input readOnly aria-label={or?'ପ୍ରବନ୍ଧ ଲିଙ୍କ୍':'Article link'} value={url} onFocus={e=>e.target.select()}/>}
  </div>;
}
