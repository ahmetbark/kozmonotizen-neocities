const lang=new URLSearchParams(location.search).get('lang');
let en=lang==='en';
try{if(!lang)en=localStorage.getItem('language')==='en';localStorage.setItem('language',en?'en':'tr')}catch{}
const t=(tr,eng)=>en?eng:tr;
document.documentElement.lang=t('tr','en');
const change=document.getElementById('lang');
change.textContent=t('ENG','TR');
change.setAttribute('aria-label',t('Switch to English','Türkçeye geç'));
change.href='?lang='+t('en','tr');
window.addEventListener('pageshow',e=>{if(e.persisted)location.replace(location.pathname)});