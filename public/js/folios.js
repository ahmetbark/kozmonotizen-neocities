(()=>{
 const q=s=>document.querySelector(s),trek=!!q('#lcars'),key=trek?'media-trek-episodes':'media-doga-defteri';
 const root=q('#folio'),pages=q('#pages'),prev=q('#prev'),next=q('#next'),out=q('#status');
 const dialog=document.createElement('dialog');dialog.id='writer';document.body.append(dialog);
 dialog.innerHTML='<form><label></label><label></label><label></label><label></label><label></label><output></output><button></button><button type="button">×</button></form>';
 const form=dialog.firstChild;
 const fields=Array.from(form.querySelectorAll('label'),(l,i)=>{
 const el=document.createElement(i===3?'textarea':'input');
 l.textContent=(trek?[t('dizi','series'),t('sezon / bölüm','season / episode'),t('bölüm adı','episode title'),t('yorum','notes'),t('fotoğraf','photo')]:[t('tarih','date'),t('yer','place'),t('tür','species'),t('gözlem','notes'),t('fotoğraf','photo')])[i];
 if(!i&&!trek)el.type='date';if(i===4){el.type='file';el.accept='image/jpeg,image/webp,image/png'}else el.maxLength=i===3?6000:180;
 el.required=i===2||(!i&&!trek);l.append(el);return el
 });
 const [date,place,title,body,file]=fields,save=form.querySelector('button');save.textContent=t('kaydet','save');
 form.lastChild.onclick=()=>dialog.close();
 let list=[],active=null,pos=0,ready=false;
 const add=q('#add');add.textContent=trek?t('+ bölüm','+ episode'):t('+ gözlem','+ observation');
 function edit(row){
 if(!ready||!roomAdmin.active)return;
 active=row;form.reset();form.querySelector('output').textContent='';
 date.value=row?.date??(trek?'TNG':new Date().toLocaleDateString('sv-SE'));place.value=row?.place||'';title.value=row?.title||'';body.value=row?.body||'';
 dialog.showModal();title.focus()
 }
 add.onclick=()=>edit(null);
 const cache=new Map();
 function photo(id){
 if(!cache.has(id)){
 if(cache.size>=6)cache.delete(cache.keys().next().value);
 cache.set(id,roomAdmin.read(id).then(r=>{const src=r[id]?.data;if(!src)throw Error();return src}).catch(e=>{cache.delete(id);throw e}))
 }return cache.get(id)
 }
 const step=trek?1:2;
 function render(dir=0){
 add.hidden=!ready||!roomAdmin.active;if(!roomAdmin.active)dialog.close();
 prev.disabled=pos===0;next.disabled=pos+step>=list.length;
 root.querySelector('.turn')?.remove();const old=Array.from(pages.children);pages.replaceChildren();
 for(let j=0;j<step;j++){
 const row=list[pos+j],a=document.createElement('article');pages.append(a);
 function line(tag,s){const el=document.createElement(tag);el.textContent=s;a.append(el);return el}
 if(!row){if(!j)line('h2',trek?t('favori bölümler','favorite episodes'):t('doğa günlüğü','field journal'));continue}
 line('div',[row.date,row.place].filter(Boolean).join('   '));line('h2',row.title);
 if(row.photo){
 const img=line('img','');img.alt=row.title;img.decoding='async';img.tabIndex=0;img.setAttribute('role','button');
 const retry=line('button',t('yeniden dene','retry'));retry.hidden=true;
 function load(){
 retry.hidden=true;img.hidden=false;img.onerror=()=>{cache.delete(row.photo);img.hidden=true;retry.hidden=false};
 photo(row.photo).then(src=>img.src=src).catch(()=>img.onerror())
 }
 retry.onclick=load;load();
 img.onclick=()=>{if(!img.naturalWidth)return;const viewer=q('#viewer');viewer.firstChild.src=img.src;viewer.firstChild.alt=row.title;viewer.showModal()};
 img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}}
 }
 if(row.body)line('p',row.body);
 if(roomAdmin.active)line('button',t('düzenle','edit')).onclick=()=>edit(row);
 }
 if(dir&&!trek&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const leaf=old[dir>0?1:0];if(!leaf)return;
 leaf.className='turn';leaf.style.left=dir>0?'50%':'0';leaf.style.transformOrigin=dir>0?'left':'right';leaf.inert=true;root.append(leaf);
 const anim=leaf.animate([{transform:'rotateY(0)'},{transform:'rotateY('+(-dir*95)+'deg)',filter:'brightness(.7)'},{transform:'rotateY('+(-dir*180)+'deg)'}],{duration:470,easing:'ease-in-out'});anim.onfinish=()=>leaf.remove()
 }
 }
 q('#viewer').onclick=()=>q('#viewer').close();
 function turn(dir){if(dialog.open||q('#viewer').open||pos+step*dir<0||pos+step*dir>=list.length)return;pos+=step*dir;render(dir)}
 prev.onclick=()=>turn(-1);next.onclick=()=>turn(1);
 document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;if(e.key==='ArrowLeft')turn(-1);if(e.key==='ArrowRight')turn(1)});
 let touch;
 pages.ontouchstart=e=>touch=e.touches.length===1?e.touches[0]:null;
 pages.ontouchcancel=()=>touch=null;
 pages.ontouchend=e=>{
 if(!touch)return;
 const dx=touch.clientX-e.changedTouches[0].clientX,dy=touch.clientY-e.changedTouches[0].clientY;touch=null;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)turn(Math.sign(dx))
 };
 form.onsubmit=async e=>{
 e.preventDefault();if(!roomAdmin.active||!ready||save.disabled)return;save.disabled=true;
 try{
 const row={date:date.value,place:place.value,title:title.value,body:body.value,photo:active?.photo||''},changes={},f=file.files[0];
 if(f){
 if(f.size>8000000||!/^image\/(jpeg|png|webp)$/.test(f.type))throw Error('jpg / png / webp   8 mb');
 const data=await new Promise((res,rej)=>{const reader=new FileReader();reader.onload=()=>res(reader.result);reader.onerror=rej;reader.readAsDataURL(f)});
 row.photo='media-'+crypto.randomUUID();changes[row.photo]={data}
 }
 const fresh=(await roomAdmin.read(key))[key]?.rows||[];
 if(JSON.stringify(fresh)!==JSON.stringify(list))throw Error(t('sayfayı yenile','refresh page'));
 const rows=active?list.map(r=>r===active?row:r):[row,...list];if(!trek)rows.sort((a,b)=>b.date.localeCompare(a.date));
 changes[key]={rows};await roomAdmin.save(changes);list=rows;pos=Math.floor(rows.indexOf(row)/step)*step;dialog.close();render()
 }catch(err){form.querySelector('output').textContent=err.message}finally{save.disabled=false}
 };
 window.addEventListener('room-admin-change',()=>render());
 roomAdmin.read(key).then(r=>{list=r[key]?.rows||[];ready=true;render()}).catch(()=>out.textContent=t('yüklenemedi','unavailable'))
})();