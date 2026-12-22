const lang=new URLSearchParams(location.search).get('lang');
let en=lang==='en';
try{if(!lang)en=localStorage.getItem('language')==='en';localStorage.setItem('language',en?'en':'tr')}catch{}
const t=(tr,eng)=>en?eng:tr;
document.documentElement.lang=t('tr','en');
const change=document.getElementById('lang');
change.textContent=t('en','tr');
change.setAttribute('aria-label',t('switch to English','türkçeye geç'));
change.href='?v=nav81&lang='+t('en','tr');
// Returning to the study or switching gallery/language should not add a history step.
document.addEventListener('click',event=>{
 const link=event.target.closest('a#back,a#return,a#other,a#lang');
 if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 location.replace(link.href);
});

const roomAdmin=(()=>{
 const packed=Uint8Array.from(atob('KeTaV4evLcsJENHVEtqaZw+INu0lCtpZRGWnG0UhgXWFHUB/aCtMIURoAe1UJY/vAfzSRX6wcQGgf3dYPaMyffu6iTF76LuIuG95M8MQFsr9VaaVVypnqYXYwrwO5PJspvG8ojjS5mI8XGxrDOUx4RgVOb1C6NkCo9hxuz5OZY+OuJdbbQZXNPHU/8bIW6IccgMfhFHfO2p7ANJxBhyJ9VW6UlM1hgeCLWn1rwwGa4/NqYnnA3IHpcDG5LDeNHaop8nN8g2Vqxjsl6FskWRHvl99T1igydUVpq5yjlegU+5dmDxlCjYEPCmPIhAsoHukZmZRD2Id3qCxqAefhEvO1uDOrnra9nrdeeK1OZP1pfZLytveD315bwjF01ZJuXXfMqvSBMbVadrpfhSZY2XyC/ZhTKsvwNU8MfLGBn1lRtWGpUVKTp8jC37H6YuKtV3IxCDlHyegMBYhycRw9/4emnEddmFcRAuap+eikhgmIbUVj+UdwFPk2mpzpBPPJibFQJDHo7XWblj9T1GLZRijKMRw1Z86bHA0i+Wvg5bsgPuP3kcyZCQGr47Fznoyof6o+iHi6Tj4P7bkkpnslFpvJip7WMoG3AGzvqWzd9/hWacJuZHJgLX82OkPj/H0D1two3JGsJYaUfKu8FrTJDE+lcoC3xFy7lXZUBvVgTvtzMYFndkhSv/Sn1xbP6ccwH0lUDqMg6UcWjqvuh9CjkfwWy0iOWp5fR51uvItcCQfQLCDaK+u4TzkVTra6Go4gEhj6Y2T55xQcV28cCrJ3O25xnFjdMz4F0fwsG+CtxU0kBmjizxDOG6u2v5CVTQF3C0/L7w4kkrqmCfyl7C05brEmYPMlRsvdNIJJxlZ4V8VAz4xMRn6oud6QD9IUPZehSs9feCsTF3p15iwgvDj1T7lLuf3KbxVNKi0xbcXmUMMiExptZiNjtOGcNX3PFwYYMZIsQRrqnrzkGotyF9B919fDyNoKxxzd87LKtn9vOrfPAN90u9esXg1/tOZ0GFZWbCuQaWTowENWmTiaYk04UKr7ZeLusRpQ0IMBFSlmuC7fAzA0H1rKqh/ZiobNxx3Rg5Hh9LJimOcNNrUhbVs6oHkbKUplyoyfzVCS3PUEu5DNDIfjbvYejmnGFULplFLqifjQzc1fCsFvbwuC80yAyDdq8oSgvKGDil/AHArxctc7cESHrgvbELBDdB6G1XzlT1vAzvg0UP1+E5//Wht59c0nQywGkq8F/PfGaQKYMMM/FBy2idP40D8F4gHwwFIrTOLw6e4ZK3h1r24IzCnZ7v57SdVNDC9YkkmEG3w0XmIDmvbz5Ui033GLtD4iz2wJuyCpiWaYsx/hZ3SHb5Ys95VE/BpefNpJDv6QRi8RUW7sYgm1AWmP3n4hmlKFBQNRZ+QeffgexzXnMtfM3uuowTcH2iCO+hKpRFkcC5/57gS2Z9oo/WQYc5FZFh+ohzh6H4CGWUTQZAJKeP7coSvs9mymHnRAUmND6OB/7HqZiLy/GmBuPkHyzhyuu7GGSCVsgSx4JkLJvC98B71BbXxsyz25DRP2yB88Lw2cFUL6RseVf22YZbBaA6V+5h/QeM20klKxzMPnWxi7VQXEuZUJd/mr1Q5Iadu6FoIaqaAoiq3qclfYIrG1EN7Lx1meJkOPSrK2HaUtWfixMfpQ0+K0aqXQkKkpwmK5Dm9x2FHbw1JICYfEq5dBzjwZUSp7EM++S5oIwBLzy5N7vM2nKu9nJN99clj/nV7r2AF5GMtfCMdOD+RUGWiCmaLa0DAZovADw3aJoEjkMoSLVS+L/fZ2CiDUhUga4wQDJypQtCMYeAgG/1r4UAwrDP56olM1MoZ9zpICnWUW95TSNyX8mC5nk5l1vCA1U+E4aoKh0pDHpHARiFfJYMoolfzsUY9HCX4Qh2sGvMLTHcN4SkBwZMWvcmBgdI/wmuOrtkOoGmCZzJbndeur1zoSNB0nkClLIECEbuobi5pPtNKRgV7Kpu2OaLoJRwKWN20WgOTqSmvS3z5RzYKpsasaCtF9pVWJKhtBPeLQ06o6hsI6HW2qwOVApLS7Rlm2XPGuZ1LwcEp7Rb4'),c=>c.charCodeAt(0));
 let html=null,version=0;
 const badge=document.createElement('aside');
 badge.id='roomAdmin';badge.hidden=true;
 badge.innerHTML='<button type="button" aria-label="'+t('odayı düzenle','edit room')+'">admin</button><button type="button" aria-label="'+t('yönetici oturumunu kapat','sign out')+'">×</button>';
 const style=document.createElement('style');
 style.textContent='#roomAdmin:not([hidden]){position:fixed;right:0;top:28%;display:flex;align-items:center;background:#170c0bf2;z-index:99999;color:#eed5ac;box-shadow:0 2px 5px #0006}#roomAdmin button{color:inherit;font:18px Georgia,serif;padding:6px 7px;background:none;border:0;min-height:36px;touch-action:manipulation}#roomAdmin button+button{font-size:24px;padding:3px 9px}#roomAdmin button:hover{color:white}@media(max-width:650px){#roomAdmin:not([hidden]){top:7%}}';
 document.head.append(style);document.body.append(badge);
 function dbOp(action,value){
  return new Promise((resolve,reject)=>{
   const req=indexedDB.open('ahmet-room-admin',1);
   req.onupgradeneeded=()=>req.result.createObjectStore('session');
   req.onerror=()=>reject(req.error);
   req.onsuccess=()=>{
    const db=req.result,tx=db.transaction('session',action==='read'?'readonly':'readwrite'),s=tx.objectStore('session');
    const q=action==='read'?s.get('key'):action==='write'?s.put(value,'key'):s.delete('key');
    tx.oncomplete=()=>{db.close();resolve(q.result)};
    tx.onabort=()=>{db.close();reject(tx.error)}
   }
  })
 }
 async function decode(k){
  const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:packed.slice(16,28)},k,packed.slice(28));
  return JSON.parse(new TextDecoder().decode(data))[en?1:0]
 }
 function update(value){
  if(html===value)return;
  html=value;badge.hidden=!html;
  window.dispatchEvent(new Event('room-admin-change'))
 }
 const bc=typeof BroadcastChannel==='function'?new BroadcastChannel('room-admin-change'):null;
 async function restore(){
  const n=++version;
  try{const k=await dbOp('read'),value=k?await decode(k):null;if(n===version)update(value)}
  catch{if(n===version)update(null)}
 }
 async function login(k){
  const value=await decode(k);++version;await dbOp('write',k);update(value);bc?.postMessage('refresh')
 }
 async function logout(){
  ++version;
  try{await dbOp('delete');update(null);bc?.postMessage('refresh')}
  catch{alert(t('oturum kapatılamadı','sign out failed'))}
 }
 if(bc)bc.onmessage=restore;
 window.addEventListener('pageshow',restore);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)restore()});
 badge.lastChild.onclick=logout;
 badge.firstChild.onclick=()=>{
  if(document.querySelector('#sitemap'))window.dispatchEvent(new Event('edit-room'));
  else location.assign('/?v=room52&lang='+document.documentElement.lang+'#editor')
 };
 restore();
 async function rpc(name,data){
 const r=await fetch('https://ipzgpquyifsrixzduvii.supabase.co/rest/v1/rpc/site_'+name,{method:'POST',headers:{apikey:'sb_publishable_Jpaq5ia60VPMBSd2M5SOfQ_NFLveEIu','Content-Type':'application/json'},body:JSON.stringify(data),keepalive:JSON.stringify(data).length<25000});
 if(!r.ok)throw Error('site storage '+r.status);
 return r.json()
}
async function authorized(name,data){
 if(!html)throw Error('admin');
 const k=await dbOp('read'),box=Uint8Array.from(atob('2o46lKlOB6g4c03eE0eGGZH1SdRoJ5IPKOMMeseVbbujGNtqgvQ6+DgMXXz0rZCsd+Eb233P7gSic5zcb+qqiaWwQx/p19SWiY510CcfOH8cqDzm1fgKBHrmnd0='),x=>x.charCodeAt(0));
 const proof=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:box.slice(0,12)},k,box.slice(12)));
 return rpc(name,{proof,...data})
}
return {save:changes=>authorized('save',{changes}),guests:older=>authorized('guests',{older}),knock:(nickname,ticket)=>rpc('knock',{nickname,ticket}),read:section=>rpc('read',{section}),get active(){return !!html},get toolbar(){return html},get salt(){return packed.slice(0,16)},login,logout}
})();
/* Display only. Keep stored posts, form values, URLs and accessible names intact. */
;(()=>{
 const letters={ç:'c',Ç:'C',ğ:'g',Ğ:'G',ı:'i',İ:'I',ö:'o',Ö:'O',ş:'s',Ş:'S',ü:'u',Ü:'U'};
 function display(node){
  if(!node.parentElement||node.parentElement.closest('#guestRows,script,style,textarea,[contenteditable],code,pre'))return;
  const value=node.data.replace(/\s*[·•]\s*/g,'  ').replace(/[çÇğĞıİöÖşŞüÜ]/g,c=>letters[c]);
  if(value!==node.data)node.data=value;
 }
 function scan(root){
  if(root.nodeType===3)return display(root);
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while(walker.nextNode())display(walker.currentNode)
 }
 scan(document.body);
 new MutationObserver(records=>{
  for(const r of records){
   if(r.type==='characterData')display(r.target);
   else r.addedNodes.forEach(scan);
  }
 }).observe(document.body,{childList:true,subtree:true,characterData:true})
})();

window.roomPhotos=async()=>{
 try{
 const data=JSON.parse(localStorage.getItem('ahmet-room-43-published'));
 if(data?.photos&&Object.keys(data.photos).length)return data
 }catch{}
 return (await roomAdmin.read('desktop')).desktop
};