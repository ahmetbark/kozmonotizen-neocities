(()=>{
 const key='study-entered';
 try{if(sessionStorage.getItem(key))return}catch{}
 const room=document.querySelector('main'),door=document.createElement('div');
 door.id='entrance';
 door.innerHTML='<form><label for="visitor">'+t('kim o?','who is it?')+'</label><input id="visitor" required maxlength="40" autocomplete="off" placeholder="'+t('adin veya takma adin','name or nickname')+'"><p>'+t('yazdigin isim kaydedilir, sadece ahmet gorur.','your name is saved and only ahmet can see it.')+'</p><button>'+t('kapiyi cal','knock')+'</button><p role="status"></p></form>';
 const language=change.cloneNode(true);language.removeAttribute('id');door.append(language);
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
  status.textContent='…';
  let timer;
  try{
   await Promise.race([roomAdmin.knock(name,ticket),new Promise((_,reject)=>{timer=setTimeout(reject,12000)})]);
   enter()
  }catch{
   status.textContent=t('kaydedilemedi, tekrar dene.','could not save, try again.');
   field.readOnly=submit.disabled=false;
  }finally{clearTimeout(timer)}
 }
})();