(()=>{
const $=q=>document.querySelector(q),kind=document.body.dataset.kind,scene=$('#scene'),screen=$('.screen'),under=$('#under');
const names={projeler:t('projeler','projects'),atlas:t('bilgisel','journal'),oda:t('harita','map')};
document.title=($('h1').textContent=names[kind]||kind)+' · ahmet';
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
function object(url,crop,mask){
 const c=make('canvas');c.className='object';c.setAttribute('aria-hidden','true');scene.prepend(c);
 const img=new Image();
 img.onload=()=>{
  const [x,y,w,h,unit]=crop,k=img.naturalWidth/unit;
  c.width=Math.round(w*k);c.height=Math.round(h*k);
  const ctx=c.getContext('2d');ctx.scale(k,k);ctx.translate(-x,-y);
  if(mask){ctx.clip(new Path2D(mask),'evenodd')}
  ctx.drawImage(img,0,0,unit,img.naturalHeight/k)
 };img.src=url;return c
}
const shelf=false,room=$('#surround');
document.body.classList.add(shelf?'case-view':'desk-view');
const back=make('canvas');back.className='wood';room.prepend(back);
const source=new Image();
source.onload=()=>{
 const S=source.naturalWidth/300;
 back.width=1800;back.height=shelf?990:1000;
 const ctx=back.getContext('2d');
 {
  // Reproject the leather writing surface and front lip, keeping the same desk grain.
  const upright=kind==='projeler';
  for(let i=0;i<1000;i++){
   const y=i/1000,v=upright?y/.67:y/.91;
   const edge=Math.min(1,v),a=48-34*edge,b=253+33*edge;
   const top=73+30*edge+Math.max(0,v-1)*(upright?36:42);
   ctx.drawImage(source,a*S,top*S,(b-a)*S,Math.max(1,S*.05),0,i,1800,1)
  }
 }
 back.classList.add('ready')
};
source.src='https://a.1stdibscdn.com/traditional-vintage-hekman-oak-tooled-leather-top-executive-office-desk-60-for-sale/f_53432/f_283283121650520827559/f_28328312_1650520829694_bg_processed.jpg';
const props={atlas:['1797681492784','1797588924289'],oda:['1797681492784','1797588924289'],projeler:['1797681492784','1797588924289']};
roomAdmin.read('desktop').then(({desktop})=>{
 const photos=desktop.photos;
 props[kind].forEach((id,i)=>{
  if(!id)return;const src=photos['pic'+id]?.src;if(!src)return;
  const im=new Image();im.src=src;im.alt='';im.className=i?'propB':'propA';$('#surround').append(im);window.dispatchEvent(new Event('scene-items'))
 });
 if(kind==='projeler'&&photos.pic1797593956456){
  object(photos.pic1797593956456.src,[34,154,675,633,750]);scene.classList.remove('fallback');scene.querySelector('.fallbackPC')?.remove()
 }
}).catch(()=>{});
if(kind==='projeler'){
 const pc=object('/images/room/terminal.webp',[25,12,590,486,640],'M26 390L166 316L168 80L549 13L613 175L613 346L491 496L26 411Z');
 pc.classList.add('fallbackPC');scene.classList.add('fallback');
 const app=link('wanderrealm ↗','https://wanderrealm.vercel.app/');
 const icon=new Image();icon.src='/images/wanderrealm.webp';icon.alt='';app.prepend(icon);
 screen.append(app,make('span','> _'));screen.lastChild.className='cursor'
}
if(kind==='atlas')blog();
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
  title.placeholder=t('başlık','title');title.required=body.required=true;title.maxLength=130;title.value=post?.title||'';body.value=post?.body||'';body.placeholder=t('yazı','post');
  form.append(title,body,save,button(t('vazgeç','cancel'),draw),status);right.replaceChildren(form);right.scrollTop=0;title.focus();
  form.onsubmit=async e=>{
   e.preventDefault();if(!roomAdmin.active||!title.value.trim()||!body.value.trim())return;
   save.disabled=true;
   try{
    const fresh=(await roomAdmin.read(key))[key]?.posts||[];
    const item={id:post?.id||crypto.randomUUID(),date:post?.date||new Date().toLocaleDateString('sv-SE'),title:title.value.trim(),body:body.value.trim()};
    const next=post?fresh.map(p=>p.id===post.id?item:p):[item,...fresh];
    if(post&&!next.includes(item))throw Error();
    await roomAdmin.save({[key]:{posts:next}});posts=next;current=item;draw();controls()
   }catch{status.textContent=t('kaydedilemedi','save failed');save.disabled=false}
  }
 }
 window.addEventListener('room-admin-change',()=>{if(!editing||!roomAdmin.active)draw();controls()});load()
}
})();