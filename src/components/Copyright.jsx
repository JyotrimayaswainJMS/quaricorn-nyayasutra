export default function Copyright({name, lang = 'en'}) {
  const rights = lang === 'or' ? 'ସମସ୍ତ ଅଧିକାର ସଂରକ୍ଷିତ।' : 'All rights reserved.';
  return `© ${new Date().getFullYear()} ${name}. ${rights}`;
}
