const lang=new URLSearchParams(location.search).get('lang');
let en=lang==='en';
try{if(!lang)en=localStorage.getItem('language')==='en';localStorage.setItem('language',en?'en':'tr')}catch{}
const t=(tr,eng)=>en?eng:tr;
document.documentElement.lang=t('tr','en');
const change=document.getElementById('lang');
change.textContent=t('eng','tr');
change.setAttribute('aria-label',t('switch to English','türkçeye geç'));
change.href='?v=nav81&lang='+t('en','tr');
// Returning to the study or switching gallery/language should not add a history step.
document.addEventListener('click',event=>{
 const link=event.target.closest('a#back,a#return,a#other,a#lang');
 if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 location.replace(link.href);
});
