(()=>{
const $=q=>document.querySelector(q),kind=document.body.dataset.kind,scene=$('#scene'),screen=$('.screen'),under=$('#under'),profiles={"goodreads":"https://www.goodreads.com/user/show/171101400-kozmonotizen","letterboxd":"https://letterboxd.com/kozmonotizen/","spotify":"https://open.spotify.com/user/21vmivdyyzsuog7dige5e6p4y"};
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
const shelf=['letterboxd','spotify','goodreads'].includes(kind),room=$('#surround');
document.body.classList.add(shelf?'case-view':'desk-view');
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
source.src=shelf?'/images/room/shelves-41.avif':'https://a.1stdibscdn.com/traditional-vintage-hekman-oak-tooled-leather-top-executive-office-desk-60-for-sale/f_53432/f_283283121650520827559/f_28328312_1650520829694_bg_processed.jpg';
const props={letterboxd:['1797681103357'],spotify:[null,'1797695579514'],goodreads:['1797685495227'],atlas:['1797681492784','1797588924289'],oda:['1797681492784','1797588924289'],projeler:['1797681492784','1797588924289']};
roomAdmin.read('desktop').then(({desktop})=>{
 const photos=desktop.photos;
 props[kind].forEach((id,i)=>{
  if(!id)return;const src=photos['pic'+id]?.src;if(!src)return;
  const im=new Image();im.src=src;im.alt='';im.className=i?'propB':'propA';$('#surround').append(im)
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
if(kind==='letterboxd')object('/images/room/sony-39.avif',[64,81,323,282,450],'M64 94L76 81H378L387 94L383 336L351 359Q223 370 104 358L69 336Z');
if(kind==='spotify'){
 object('/images/room/emerson.jpg',[20,238,1160,722,1200],'M20 685Q17 513 263 488V446H342V490H354Q381 317 608 339L515 243L521 238L621 338Q822 341 849 487L864 486V446H937V494Q1170 518 1179 682Q1175 909 922 938Q599 978 255 937Q40 911 20 685Z M393 480Q453 367 636 378L730 478Q564 470 393 480Z M653 378Q780 385 806 482L751 484Z');
 const dial=button('',()=>{const off=scene.classList.toggle('off');dial.setAttribute('aria-pressed',String(!off));if(off)screen.replaceChildren();else tune()});
 dial.id='dial';dial.setAttribute('aria-label',t('radyo aç / kapat','power'));dial.setAttribute('aria-pressed','true');scene.append(dial)
}
let list=(window.shelves?.[kind]||[]).filter(o=>safe(o.url,[kind+'.com'])),idx=0;
if(kind==='goodreads'&&!list.length)list=[["18452.The_Painted_Bird","The Painted Bird","Jerzy Kosiński",1348130740],["11987.The_Myth_of_Sisyphus_and_Other_Essays","The Myth of Sisyphus, and Other Essays","Albert Camus",1533718219],["30474.The_Communist_Manifesto","The Communist Manifesto","Karl Marx",1740105815],["7332.The_Silmarillion","The Silmarillion","J.R.R. Tolkien",1610045590],["6306969-an-edible-history-of-humanity","An Edible History of Humanity","Tom Standage",1312026466],["15855683-hen-z-vakit-varken-g-l-m","Henüz Vakit Varken Gülüm","Nâzım Hikmet",1403914626],["39313290-marksizmin-kayna","Marksizmin Üç Kaynağı","Vladimir Lenin",1521375170],["179612.The_State_and_Revolution","The State and Revolution","Vladimir Lenin",1358889486],["91950.The_Myth_of_Sisyphus","The Myth of Sisyphus","Albert Camus",1347654509],["238953.Das_Kapital","Das Kapital","Karl Marx",1388289025]].map(([slug,title,author,version])=>({title,author,url:'https://www.goodreads.com/book/show/'+slug,image:'https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/'+version+'l/'+parseInt(slug)+'.jpg'}));
function pager(go){
 const nav=make('div');nav.className='turn';
 const prev=button('‹',()=>go((idx+list.length-1)%list.length)),next=button('›',()=>go((idx+1)%list.length));
 prev.setAttribute('aria-label',t('önceki','previous'));next.setAttribute('aria-label',t('sonraki','next'));
 nav.append(prev,make('span',(idx+1)+' / '+list.length),next);return nav
}
function showItem(i){
 idx=i;const tv=kind==='letterboxd',target=tv?screen:$('#right'),o=list[i];
 target.replaceChildren();if(tv){const label=make('span','letterboxd');label.className='brand';target.append(label)}
 const a=link('',o?.url||profiles[kind]);a.className='entry';
 const cover=safe(o?.image,['ltrbxd.com','letterboxd.com','gr-assets.com','goodreads.com','media-amazon.com']);
 if(cover){const img=new Image();img.alt='';img.referrerPolicy='no-referrer';img.onerror=()=>img.remove();img.src=cover;a.append(img)}
 a.append(make('strong',o?.title||(tv?'kozmonotizen ↗':t('kitaplığı aç ↗','open library ↗'))));
 if(o?.author)a.append(make('small',o.author));target.append(a);
 if(list.length>1)target.append(pager(showItem));
 if(!tv){pageTurn(target);document.querySelectorAll('#left nav button').forEach((el,j)=>el.setAttribute('aria-current',String(j===i)))}
 else if(i||list.length)pageTurn(a)
}
if(kind==='goodreads'||kind==='letterboxd'){
 if(kind==='goodreads'){
  const left=$('#left'),nav=make('nav');left.append(make('h2',t('kitaplık','library')),nav);
  list.forEach((o,j)=>nav.append(button(o.title,()=>showItem(j))));
  if(!list.length)for(const [label,key] of [[t('okuduklarım','read'),'read'],[t('okuyorum','reading'),'currently-reading'],[t('okuyacaklarım','to read'),'to-read']]){const a=link(label+' ↗','https://www.goodreads.com/review/list/171101400?shelf='+key);nav.append(a,make('p'))}
 }
 showItem(0);under.append(link(kind+' ↗',profiles[kind]));
 if(kind==='letterboxd')under.prepend(link(t('filmler ↗','films ↗'),profiles[kind]+'films/'),link(t('günlük ↗','diary ↗'),profiles[kind]+'films/diary/'));
 if(list.length>1)window.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key))showItem((idx+(e.key==='ArrowRight'?1:-1)+list.length)%list.length)})
}
function spotifyId(url){return /^https:\/\/open\.spotify\.com\/(?:intl-[a-z]+\/)?(playlist|album|track|episode|show)\/([a-zA-Z0-9]{22})(?:[?#/]|$)/.exec(url||'')}
function tune(){
 screen.replaceChildren();under.replaceChildren();
 const m=spotifyId(list[idx]?.url);scene.classList.toggle('playing',!!m);
 if(m&&!scene.classList.contains('off')){
  const frame=make('iframe');frame.title='spotify';frame.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';frame.src='https://open.spotify.com/embed/'+m[1]+'/'+m[2]+'?theme=0';screen.append(frame)
 }else{
  const bars=make('div');bars.className='bars';bars.setAttribute('aria-hidden','true');
  for(let i=0;i<22;i++){const n=make('i');n.style.animationDelay=-(i*1.37%1.4)+'s';n.style.animationDuration=.4+(i*7%13)/16+'s';bars.append(n)}
  screen.append(make('span','spotify'),bars,link('kozmonotizen ↗',profiles.spotify))
 }
 if(list.length>1)under.append(pager(i=>{idx=i;tune()}));
 under.append(link('spotify ↗',profiles.spotify));
 if(roomAdmin.active)under.append(button(t('yayın seç','set station'),async()=>{
  const url=prompt(t('spotify liste, albüm veya parça bağlantısı','spotify playlist, album or track link'),list[0]?.url||'');
  if(url===null)return;
  const m=spotifyId(url.trim());if(!m)return alert(t('geçersiz bağlantı','invalid link'));
  try{const clean='https://open.spotify.com/'+m[1]+'/'+m[2];await roomAdmin.save({'media-radio':{url:clean}});station(clean)}catch{alert(t('kaydedilemedi','save failed'))}
 }))
}
function station(url){if(spotifyId(url)){list=[{url},...list.filter(o=>o.url!==url)];idx=0}tune()}
if(kind==='spotify'){
 tune();roomAdmin.read('media-radio').then(r=>station(r['media-radio']?.url)).catch(()=>{});
 window.addEventListener('room-admin-change',tune)
}
if(kind==='atlas')blog();
function blog(){
 const left=$('#left'),right=$('#right'),key='media-blog';
 let posts=[],ready=false,current=null,editing=false;
 async function load(){
  try{const data=(await roomAdmin.read(key))[key];posts=Array.isArray(data?.posts)?data.posts:[];ready=true;draw()}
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
  editing=true;left.classList.add('reading');const form=make('form'),title=make('input'),body=make('textarea'),save=make('button',t('yayımla','publish')),status=make('small');
  title.placeholder=t('başlık','title');title.required=body.required=true;title.maxLength=130;title.value=post?.title||'';body.value=post?.body||'';body.placeholder=t('yazı','post');
  form.append(title,body,save,button(t('vazgeç','cancel'),draw),status);right.replaceChildren(form);title.focus();
  form.onsubmit=async e=>{
   e.preventDefault();if(!roomAdmin.active||!title.value.trim()||!body.value.trim())return;
   save.disabled=true;
   try{
    const fresh=(await roomAdmin.read(key))[key]?.posts||[];
    const item={id:post?.id||crypto.randomUUID(),date:post?.date||new Date().toLocaleDateString('sv-SE'),title:title.value.trim(),body:body.value.trim()};
    const next=post?fresh.map(p=>p.id===post.id?item:p):[item,...fresh];
    if(post&&!next.includes(item))throw Error();
    await roomAdmin.save({[key]:{posts:next}});posts=next;current=item;draw()
   }catch{status.textContent=t('kaydedilemedi','save failed');save.disabled=false}
  }
 }
 window.addEventListener('room-admin-change',()=>{if(!editing||!roomAdmin.active)draw()});load()
}
})();