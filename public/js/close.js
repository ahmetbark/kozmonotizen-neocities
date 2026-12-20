(()=>{
const $=q=>document.querySelector(q),kind=document.body.dataset.kind,scene=$('#scene'),screen=$('.screen'),under=$('#under');
const names={projeler:t('projeler','projects'),atlas:t('bilgisel','journal'),oda:t('harita','map')};
document.title=($('h1').textContent=names[kind]||kind)+' — ahmet';
$('#return').textContent=t('← odaya dön','← back to the study');
$('#return').href='/?v=close84&lang='+document.documentElement.lang;
try{document.body.classList.toggle('dark',localStorage.getItem('study-night')==='on')}catch{}
// Ordered dithering: perturb each channel before palette quantization.
{
 const tile=document.createElement('canvas');tile.width=tile.height=4;
 const ctx=tile.getContext('2d'),pixels=ctx.createImageData(4,4);
 [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].forEach((v,i)=>{
  const n=v*16+8;pixels.data.set([n,n,n,255],4*i)
 });
 ctx.putImageData(pixels,0,0);
 document.querySelector('#thresholds').setAttribute('href',tile.toDataURL())
}


const make=(tag,label)=>{const n=document.createElement(tag);if(label)n.textContent=label;return n};
function button(title,fn){const n=make('button',title);n.type='button';n.onclick=fn;return n}
function link(label,url){const a=make('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
function pageTurn(n){
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&n.animate)n.animate([{opacity:.3,transform:'perspective(1100px) rotateY(-13deg)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'})
}
const safe=(url,domains)=>{try{const u=new URL(url);return u.protocol==='https:'&&domains.some(d=>u.hostname===d||u.hostname.endsWith('.'+d))?u.href:''}catch{return ''}};
const waits=[],track=i=>{waits.push(i.decode().catch(()=>{}));return i};
function object(url,crop,mask){
 const c=make('canvas');c.className='object';c.setAttribute('aria-hidden','true');scene.prepend(c);
 const img=new Image();
 img.onload=()=>{
  const [x,y,w,h,unit]=crop,k=img.naturalWidth/unit;
  c.width=Math.round(w*k);c.height=Math.round(h*k);
  const ctx=c.getContext('2d');ctx.scale(k,k);ctx.translate(-x,-y);
  if(mask){ctx.clip(new Path2D(mask),'evenodd')}
  ctx.drawImage(img,0,0,unit,img.naturalHeight/k);scene.style.visibility="visible"
 };img.src=url;track(img);return c
}
const shelf=['letterboxd','spotify','goodreads'].includes(kind),room=$('#surround');
document.body.classList.add(shelf?'case-view':'desk-view');
if(kind==='atlas'){
 const desk=make('div'),tea=make('div');
 desk.className='wood ready';tea.className='propB tea';room.append(desk,tea)
}else{
const back=make('canvas');back.className='wood';room.prepend(back);
const source=new Image();
source.onload=()=>{
 const S=source.naturalWidth/300;
 back.width=1800;back.height=shelf?990:1000;
 const ctx=back.getContext('2d');
 if(shelf){
  // Follow the photographed edges of the same shelf at both ends.
  const [l,r,b,d]=({goodreads:[14,16,75,72],spotify:[75,72,130,122],letterboxd:[130,122,182,169]})[kind];
  for(let x=0;x<back.width;x++){
   const u=x/back.width,a=l+(r-l)*u,z=b+(d-b)*u;
   ctx.drawImage(source,(90+134*u)*S,(a-6)*S,Math.max(1,134*S/back.width),(z-a+13)*S,x,0,1,back.height)
  }
 }else{
  // Reproject the leather writing surface and front lip, keeping the same desk grain.
  const upright=kind==='projeler'||kind==='oda';
  for(let i=0;i<1000;i++){
   const y=i/1000,v=upright?y/.67:y/.91;
   const edge=Math.min(1,v),a=48-34*edge,b=253+33*edge;
   const top=73+30*edge+Math.max(0,v-1)*(upright?36:42);
   ctx.drawImage(source,a*S,top*S,(b-a)*S,Math.max(1,S*.05),0,i,1800,1)
  }
 }
 back.classList.add('ready')
};
source.src=shelf?'/images/room/shelves-41.avif':'https://a.1stdibscdn.com/traditional-vintage-hekman-oak-tooled-leather-top-executive-office-desk-60-for-sale/f_53432/f_283283121650520827559/f_28328312_1650520829694_bg_processed.jpg';
track(source);
}
const props={letterboxd:['1797681103357'],spotify:[null,'1797695579514'],goodreads:['1797685495227'],atlas:[],oda:['1797681492784','1797588924289'],projeler:['1797681492784','1797588924289']};
const propsReady=(props[kind].length?window.roomPhotos():Promise.resolve({photos:{}})).then(desktop=>{
 const photos=desktop.photos;
 props[kind].forEach((id,i)=>{
  if(!id)return;const src=photos['pic'+id]?.src;if(!src)return;
  const im=new Image();im.src=src;track(im);im.alt='';im.className=i?'propB':'propA';$('#surround').append(im);window.dispatchEvent(new Event('scene-items'))
 });
 if(kind==='projeler'&&photos.pic1797593956456){
  object(photos.pic1797593956456.src,[34,154,675,633,750])
 }else if(kind==='projeler')scene.style.visibility='visible'
}).catch(()=>{if(kind==='projeler')scene.style.visibility='visible'});
if(kind==='projeler'){
 scene.style.visibility='hidden';
 const app=link('wanderrealm ↗','https://wanderrealm.vercel.app/');
 const icon=new Image();icon.src='/images/wanderrealm.webp';icon.alt='';track(icon);app.prepend(icon);
 screen.append(app,make('span','> _'));screen.lastChild.className='cursor'
}
if(kind==='letterboxd')object('/images/room/sony-39.avif',[64,81,323,282,450],'M64 94L76 81H378L387 94L383 336L351 359Q223 370 104 358L69 336Z');
if(kind==='spotify') object('/images/room/emerson.jpg',[20,238,1160,722,1200],'M20 685Q17 513 263 488V446H342V490H354Q381 317 608 339L515 243L521 238L621 338Q822 341 849 487L864 486V446H937V494Q1170 518 1179 682Q1175 909 922 938Q599 978 255 937Q40 911 20 685Z M393 480Q453 367 636 378L730 478Q564 470 393 480Z M653 378Q780 385 806 482L751 484Z');
const profiles={"goodreads":"https://www.goodreads.com/user/show/171101400-kozmonotizen","letterboxd":"https://letterboxd.com/kozmonotizen/","spotify":"https://open.spotify.com/user/21vmivdyyzsuog7dige5e6p4y"};
if(profiles[kind]){
 const holder=make('div');holder.className='profile-window';
 const a=link('',profiles[kind]),img=new Image();
 img.alt=kind+' ↗';img.src='/images/room/'+kind+'-public.jpg?v=91';a.title=t('profili aç','open profile');track(img);a.append(img);holder.append(a);
 if(kind==='goodreads')scene.replaceChildren(holder);else screen.replaceChildren(holder);
}
if(kind==='atlas')blog();
window.sceneAssets=propsReady.then(()=>Promise.allSettled(waits));
function blog(){
 const left=$('#left'),right=$('#right'),key='media-blog';
 let posts=[],ready=false,current=null,editing=false;
 const compose=button(t('+ yeni yazı','+ new post'),()=>{if(ready)edit(null);else load()});
 compose.id='composeBlog';compose.hidden=true;document.querySelector('#roomAdmin').firstChild.after(compose);
 function controls(){compose.hidden=!roomAdmin.active;compose.disabled=!ready;
  if(ready&&roomAdmin.active&&location.hash==='#new'){history.replaceState(null,'',location.pathname+location.search);edit(null)}
 }
 async function load(){
  try{const data=(await roomAdmin.read(key))[key];posts=Array.isArray(data?.posts)?data.posts:[];ready=true;draw();controls()}
  catch{left.replaceChildren(button(t('yeniden dene','retry'),load))}
 }
 function draw(){
  editing=false;if(!current&&posts.length)current=posts[0];left.classList.remove('reading');left.replaceChildren(make('h2','blog'));
  const nav=make('nav');left.append(nav);
  if(ready&&roomAdmin.active)left.append(button(t('+ yeni yazı','+ new post'),()=>edit(null)));
  for(const p of posts){
   const b=button(p.title,()=>{current=p;draw();left.classList.add('reading');pageTurn(right)});
   b.prepend(make('small',p.date));b.setAttribute('aria-current',String(p===current));nav.append(b)
  }
  right.replaceChildren();right.scrollTop=0;
  
  if(!current)return;
  right.append(button(t('← yazılar','← posts'),()=>{left.classList.remove('reading');left.scrollTop=0}),make('h2',current.title),make('small',current.date),make('article',current.body));
  if(roomAdmin.active)right.append(button(t('düzenle','edit'),()=>edit(current)))
 }
 function edit(post){
  if(!roomAdmin.active||!ready)return;
  if(editing){right.querySelector('textarea')?.focus();return}
  window.dispatchEvent(new Event('close-layout'));
  editing=true;left.classList.add('reading');const form=make('form'),title=make('input'),body=make('textarea'),save=make('button',t('yayımla','publish')),status=make('small');
  const draftKey='study-blog-draft-'+(post?.id||'new');
  function clearDraft(){try{sessionStorage.removeItem(draftKey)}catch{}}
  title.placeholder=t('başlık','title');title.required=body.required=true;title.maxLength=130;title.value=post?.title||'';body.value=post?.body||'';body.placeholder=t('yazı','post');
  try{
   const draft=JSON.parse(sessionStorage.getItem(draftKey));
   if(draft&&draft.base===JSON.stringify(post||null)){title.value=draft.title;body.value=draft.body}
  }catch{}
  form.oninput=()=>{try{sessionStorage.setItem(draftKey,JSON.stringify({title:title.value,body:body.value,base:JSON.stringify(post||null)}))}catch{}};
  form.append(title,body,save,button(t('vazgeç','cancel'),()=>{
   if((title.value!==(post?.title||'')||body.value!==(post?.body||''))&&!confirm(t('Taslak silinsin mi?','Discard draft?')))return;
   clearDraft();draw()
  }),status);right.replaceChildren(form);right.scrollTop=0;title.focus();
  form.onsubmit=async e=>{
   e.preventDefault();if(save.disabled||!roomAdmin.active||!title.value.trim()||!body.value.trim())return;
   save.disabled=true;
   try{
    const fresh=(await roomAdmin.read(key))[key]?.posts||[];
    if(post&&JSON.stringify(fresh.find(x=>x.id===post.id))!==JSON.stringify(post))throw Error('changed');
    const item={id:post?.id||crypto.randomUUID(),date:post?.date||new Date().toLocaleDateString('sv-SE'),title:title.value.trim(),body:body.value.trim()};
    const next=post?fresh.map(p=>p.id===post.id?item:p):[item,...fresh];
    if(post&&!next.includes(item))throw Error();
    await roomAdmin.save({[key]:{posts:next}});clearDraft();posts=next;current=item;draw();controls()
   }catch{status.textContent=t('kaydedilemedi','save failed');save.disabled=false}
  }
 }
 window.addEventListener('room-admin-change',()=>{if(!editing||!roomAdmin.active)draw();controls()});load()
}
})();