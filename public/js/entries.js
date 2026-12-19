function galleryLog({section,categories,seed,render,review}){
 const fav=section==='gallery-fav',root=document.getElementById('gallery');
 const make=(tag,txt)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;return n};
 const btn=(txt,fn)=>{const b=make('button',txt);b.type='button';b.onclick=e=>{e.stopPropagation();fn()};return b};
 const toolbar=make('div'),dialog=make('dialog');
 toolbar.className='logBar';toolbar.hidden=true;dialog.className='logEdit';
 document.querySelector('main h1').after(toolbar);document.body.append(dialog);
 let db={},ready=false;
 const defaults=()=>Object.fromEntries(seed().map(x=>[x.id,x]));
 const rows=()=>Object.values({...defaults(),...db}).filter(r=>!r.deleted).sort((a,b)=>String(b.date||'').localeCompare(a.date||'')||String(b.created||'').localeCompare(a.created||''));
 const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Istanbul'}).format(new Date());
 const media=new Map();
 async function source(url){
  if(!url?.startsWith('media-'))return url;
  if(!media.has(url))media.set(url,roomAdmin.read(url).then(res=>{if(!res[url]?.data)throw Error();return res[url].data}).catch(e=>{media.delete(url);throw e}));
  return media.get(url)
 }
 function picture(img,url){
  if(!url?.startsWith('media-')){img.src=url;return}
  source(url).then(src=>{img.src=src}).catch(()=>img.alt=t('görsel yüklenemedi','image unavailable'))
 }
 const readFile=file=>new Promise((resolve,reject)=>{
  const fr=new FileReader();fr.onload=()=>resolve(fr.result);fr.onerror=reject;fr.readAsDataURL(file)
 });
 const label=r=>t(r.title,r.english||r.title);
 const message=t('kaydedilemedi. tekrar dene.','could not save. try again.');
 function controls(f,r){
  if(!roomAdmin.active||!ready)return;
  const bar=make('div');bar.className='logActions';
  bar.append(btn(t('düzenle','edit'),()=>edit(r)),btn(t('sil','delete'),()=>remove(r)));
  bar.onkeydown=e=>e.stopPropagation();f.append(bar)
 }
 async function remove(r){
  if(!roomAdmin.active||!confirm(t('“'+label(r)+'” galeriden silinsin mi?','delete “'+label(r)+'” from the gallery?')))return;
  const tomb={deleted:true,id:r.id,updated:new Date().toISOString()};
  const changes={[section]:{[r.id]:tomb}};
  for(const url of [r.image,r.audio])if(url?.startsWith('media-'))changes[url]={};
  
    if(fav)changes['review-'+r.id]={rating:0,tr:'',en:''};
  try{await roomAdmin.save(changes)}catch{alert(message);return}
  db[r.id]=tomb;draw()
 }
 function log(){
  if(!roomAdmin.active)return;
  dialog.replaceChildren(btn(t('kapat','close'),()=>dialog.close()),make('h2',fav?t('kayıtlar','entries'):t('eserlerim','my works')));
  for(const r of rows()){
   const line=make('div');line.className='logLine';
   line.append(make('span',[r.date,label(r),categories.find(c=>c[0]===r.kind)?.[1],r.updated?t('son düzenleme ','last edited ')+new Date(r.updated).toLocaleString(document.documentElement.lang):''].filter(Boolean).join(' · ')),btn(t('düzenle','edit'),()=>edit(r)),btn(t('sil','delete'),async()=>{await remove(r);if(dialog.open)log()}));dialog.append(line)
  }
  if(!dialog.open)dialog.showModal()
 }
 function edit(row){
  if(!roomAdmin.active||!ready)return;
  const r=row||{id:'new-'+crypto.randomUUID(),kind:categories[0][0],date:today()},rv=review?.get(r.id)||{};
  const form=make('form'),err=make('output'),fields={};dialog.replaceChildren(form);
  form.append(make('h2',!fav?(row?t('eserimi düzenle','edit my work'):t('eser ekle','add my work')):row?t('kaydı düzenle','edit entry'):t('yeni kayıt','new entry')));
  function field(key,name,value='',type='text',options){
   const l=make('label',name),n=make(options?'select':type==='area'?'textarea':'input');
   if(options)for(const [v,title] of options)n.add(new Option(title,v));
   else if(type!=='area')n.type=type;
   if(type!=='file')n.value=value??'';
   n.name=key;l.append(n);form.append(l);fields[key]=n;return n
  }
  field('title',fav?t('başlık','title'):t('eser adı','work title'),r.title).required=true;
  field('english',t('ingilizce başlık','english title'),r.english);
  field('kind',t('kategori','category'),r.kind,'',categories);
  field('date',t('kayıt tarihi','log date'),r.date||today(),'date').required=true;
  if(fav)field('artist',t('sanatçı / yazar','artist / author'),r.artist);
  field('year',t('yapım yılı','year'),r.year);
  field('tech',t('teknik / tür / akım','medium / genre / movement'),r.tech);
  field('link',t('kaynak bağlantısı','source link'),r.link,'url');
  if(fav)field('rating',t('puan','rating'),rv.rating||0,'',Array.from({length:11},(_,i)=>[i/2,i?i/2+' ★':'—']));
  field('tr',t('açıklama','description (tr)'),rv.tr??r.tr,'area');
  field('en',t('ingilizce açıklama','description (en)'),rv.en??r.en,'area');
  for(const key of ['image','audio']){
   const img=key==='image',title=img?t('görsel','image'):t('ses','audio');
   field(key,title+' · url',r[key]?.startsWith('https://')?r[key]:'','url');
   field(key+'File',title+t(' yükle · en fazla 8 mb',' upload · max 8 MB'),null,'file').accept=img?'image/jpeg,image/png,image/webp,image/gif':'audio/*';
  }
  if(!fav){
   const more=make('details'),summary=make('summary',t('diğer ayrıntılar','more details'));
   summary.style.cssText='cursor:pointer;margin:10px 0;color:#dcb88c';
   more.append(summary);
   fields.date.parentElement.firstChild.textContent=t('eser tarihi','work date');
   fields.link.parentElement.firstChild.textContent=t('eser bağlantısı','work link');
   for(const k of ['date','year','tech','link','image','audio','english','en'])more.append(fields[k].parentElement);
   form.append(fields.imageFile.parentElement,fields.audioFile.parentElement,fields.tr.parentElement,more);
   more.addEventListener('invalid',()=>more.open=true,true);
  }
  const update=()=>{
   const music=fields.kind.value==='muzik';
   if(!fav){
    fields.tech.parentElement.firstChild.textContent=music?t('müzik türü','genre'):t('teknik / malzeme','medium / materials');
    fields.audio.disabled=!music;fields.image.disabled=music;
   }
   for(const k of ['audio','audioFile'])fields[k].parentElement.hidden=!music;
   for(const k of ['image','imageFile'])fields[k].parentElement.hidden=music&&!fav
  };
  fields.kind.onchange=update;update();
  const save=make('button',t('kaydet','save'));save.type='submit';const cancel=btn(t('vazgeç','cancel'),()=>dialog.close());
  form.append(err,save,cancel);
  form.onsubmit=async e=>{
   e.preventDefault();if(!roomAdmin.active||save.disabled)return;
   save.disabled=cancel.disabled=true;err.textContent=t('kaydediliyor…','saving…');
   const value=k=>fields[k].value.trim(),music=value('kind')==='muzik';
   const record={id:r.id,created:r.created||new Date().toISOString(),updated:new Date().toISOString()};
   const changes={[section]:{[r.id]:record}};
   try{
    for(const k of ['title','english','artist','year','tech','kind','date','link','tr','en'])record[k]=k==='artist'&&!fav?(r.artist||''):value(k);
    if(!record.title)throw Error(t('başlık gerekli','title required'));
    for(const k of ['image','audio','link'])if(value(k)&&!/^https:\/\//i.test(value(k)))throw Error('https://');
    for(const key of ['image','audio']){
     const file=fields[key+'File'].files[0],img=key==='image';
     if(fields[key].parentElement.hidden)continue;
     if(file){
      if(file.size>8*1024*1024||!file.size||!(img?/^image\/(jpeg|png|webp|gif)$/:/^audio\//).test(file.type))throw Error(t('dosya türü veya boyutu uygun değil','invalid file type or size'));
      const data=await readFile(file);
      if(img){const test=new Image();test.src=data;await test.decode()}
      const id='media-'+crypto.randomUUID();changes[id]={data};record[key]=id
     }else record[key]=value(key)||(r[key]?.startsWith('https://')?'':r[key])||'';
    }
    if((!music||fav)&&!record.image)throw Error(t('görsel ekle','add an image'));
    if(music&&!fav&&!record.audio)throw Error(t('ses dosyası veya bağlantısı ekle','add audio or a track URL'));
    if(r.demo&&record.audio===r.audio)record.demo=true;
    if(fav)changes['review-'+r.id]={rating:Number(value('rating')),tr:record.tr,en:record.en};
    for(const k of ['image','audio'])if(r[k]?.startsWith('media-')&&record[k]!==r[k])changes[r[k]]={};
    if(!roomAdmin.active)return;
    await roomAdmin.save(changes);
   }catch(error){err.textContent=error.message&&error.message.length<58&&!error.message.includes('storage')?error.message:message;save.disabled=cancel.disabled=false;return}
   db[r.id]=record;if(fav)review.set(r.id,changes['review-'+r.id]);
   dialog.close();history.replaceState(null,'',location.pathname+location.search);draw(true)
  };
  if(!dialog.open)dialog.showModal();dialog.scrollTop=0
 }
 function draw(reset=false){
  toolbar.hidden=!roomAdmin.active;
  toolbar.replaceChildren();
  if(roomAdmin.active){
   if(ready)toolbar.append(btn(fav?t('+ yeni kayıt','+ new entry'):t('+ eser ekle','+ add work'),()=>edit()),btn(fav?t('kayıtlar','entries'):t('eserlerim','my works'),log));
   else toolbar.append(btn(t('yeniden yükle','retry'),load))
  }else if(dialog.open)dialog.close();
  render(rows(),reset)
 }
 async function load(){
  try{db=(await roomAdmin.read(section))[section]||{};ready=true}catch{ready=false}
  draw()
 }
 window.addEventListener('room-admin-change',()=>draw());
 window.addEventListener('pageshow',e=>{if(e.persisted)load()});
 return {load,draw,controls,picture,source,label,rows}
}