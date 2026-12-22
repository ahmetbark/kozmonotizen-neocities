(()=>{
 const key='study-entered';
 try{if(sessionStorage.getItem(key))return}catch{}
 const room=document.querySelector('main'),door=document.createElement('div');
 const font=document.createElement('link');
 font.rel='stylesheet';font.href='https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap';document.head.append(font);
 door.id='entrance';
 door.innerHTML='<div id="entryDoor"><i></i><i></i><form><label for="visitor">'+t('adin ne?','your name?')+'</label><input id="visitor" required maxlength="40" autocomplete="off" enterkeyhint="go" placeholder=" " aria-description="'+t('isim ahmet icin kaydedilir','name saved for ahmet')+'"><button aria-label="'+t('gir','enter')+'">→</button><p role="status"></p></form></div>';
 room.inert=true;document.body.append(door);
 const form=door.querySelector('form'),field=form.querySelector('input'),submit=form.querySelector('button'),status=form.lastElementChild;
 const ticket=crypto.randomUUID();
 function enter(){
  try{sessionStorage.setItem(key,'1')}catch{}
  room.inert=false;door.remove();window.removeEventListener('room-admin-change',admin);
 }
 function admin(){if(roomAdmin.active)enter()}
 window.addEventListener('room-admin-change',admin);admin();
 form.onsubmit=async e=>{
  e.preventDefault();
  if(submit.disabled)return;
  const name=field.value.trim();
  if(!name){field.value='';field.reportValidity();return}
  field.readOnly=submit.disabled=true;
  status.textContent='';submit.textContent='…';
  let timer;
  try{
   await Promise.race([roomAdmin.knock(name,ticket),new Promise((_,reject)=>{timer=setTimeout(reject,12000)})]);
   if(matchMedia('(prefers-reduced-motion:reduce)').matches)enter();
   else{door.classList.add('opening');setTimeout(enter,560)}
  }catch{
   status.textContent=t('kaydedilemedi, tekrar dene.','could not save, try again.');
   submit.textContent='→';field.readOnly=submit.disabled=false;
  }finally{clearTimeout(timer)}
 }
})();