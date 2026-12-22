(()=>{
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

const $=s=>document.querySelector(s),modal=$('dialog'),area=$('section');
$('#lang').href='?v=study126&lang='+t('en','tr');
$('form button').setAttribute('aria-label',t('kapat','close'));

const query='?v=study126&lang='+document.documentElement.lang;
function show(title,html){
 $('article').innerHTML='<h1>'+title+'</h1>'+html;
 modal.setAttribute('aria-label',title);modal.showModal()
}
modal.onclick=e=>{if(e.target===modal)modal.close()};
const destination=url=>url.replace('#scores?', '?')+(url.includes('#scores?')?'#scores':'');
function approach(b,url){if(!editing)location.assign(destination(url))}
const places=[
 [t('projeler','projects'),'/projeler.html'+query,1,'',false],
 [t('beğendiklerim','favorites'),'/sanat/begendiklerim.html'+query,2,'studio/gagarin.webp',false],
 [t('harita','map'),'/oda.html?v=globe91&lang='+document.documentElement.lang,5,'',true],
 [t('bilgisel','knowledge'),'/atlas.html'+query,6,'',false],
 [t('yaptıklarım','my work'),'/sanat/yaptiklarim.html'+query,7,'',false],
 ['goodreads','/goodreads.html'+query,8,'',false],
 ['letterboxd','/letterboxd.html'+query,9,'',false],
 ['spotify','/spotify.html'+query,10,'',false],
];
let meta={};
const builtins=new Map([['/',t('ana sayfa','home')],...places.filter(p=>p[1].startsWith('/')).map(([name,url])=>[url.split('?')[0],name])]);
const drawerPages=new Map([['tabanca',t('tabanca','revolver')],['page-cuzdan',t('cüzdan','wallet')]]);
const archived=id=>meta['off:'+id]===true;
const pageName=id=>meta['title:'+id]||builtins.get(id)||pages[id]||drawerPages.get(id);
const sitemap=$('#sitemap');
sitemap.textContent='sitemap';
sitemap.onclick=()=>location.assign('/sitemap.html'+query+(removed.has('desk')?'&admin=1':''));
let editing=false;
const hoverTargets=new Map();
function matchSpot(x,y){
 return [...area.children].reverse().filter(b=>(editing||!b.classList.contains("pageOff"))&&!b.classList.contains("roomRemoved")&&b.hit?.(x,y)).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0]
}
let current;
area.onpointermove=e=>{
 if(editing||e.pointerType==='touch')return;
 if(login.open)return;
 const next=hoverTargets.get(matchSpot(e.clientX,e.clientY));
 if(next!==current){current?.clear();next?.showLight();current=next}
};
area.onpointerleave=()=>{current?.clear();current=null};
area.onclick=e=>{if(!editing&&e.target===area)matchSpot(e.clientX,e.clientY)?.click()};
const roomAssets=[];
places.forEach(([name,target,i,src,cut])=>{
 const spot=document.createElement('button');
 spot.className='n'+i;

 spot.setAttribute('aria-label',name);spot.append(document.createElement('span'));spot.firstChild.textContent=name;
 const frame=document.createElement('div');frame.className='photo';
 spot.append(frame);
 roomAssets.push(mount(frame,src,cut));
 area.append(spot);
 function clear(){spot.classList.remove('lit')}
 for(const b of [spot]){
 const showLight=()=>{
 spot.classList.add('lit')
 };
 hoverTargets.set(b,{showLight,clear,name,button:b});

 b.onfocus=showLight;b.onblur=clear;
 b.onclick=()=>{clear();if(!archived(target.split("?")[0]))approach(b,target)}
 }
});
const finger=$('#finger');
let contact=null,lit=null;
function point(touch){
 const x=touch.clientX,y=touch.clientY;
 finger.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-52%)';
 const next=hoverTargets.get(matchSpot(x,y));
 if(next!==lit){lit?.clear();lit=next;lit?.showLight();finger.firstChild.textContent=lit?.name||""}
 const label=finger.firstChild,edge=label.offsetWidth/2+6;
 label.style.left=(finger.offsetWidth/2+Math.max(edge,Math.min(innerWidth-edge,x))-x)+"px";
 label.style.bottom=y<72?"-44px":"100%";
}
function release(){
 if(!contact)return;
 finger.firstChild.textContent='';finger.classList.remove('visible');lit?.clear();lit=null;contact=null;
}
document.addEventListener('touchstart',e=>{
 if(e.target.closest('#entrance,#roomAdmin,header,#rotatePhone,#enterFull,#musicControls'))return;
 if(editing)return;
 if(login.open||e.touches.length!==1||modal.open){release();return}
 const t=e.touches[0];
 if(t.clientX<9||t.clientX>innerWidth-9){release();return}
 if(document.activeElement?.matches('button'))document.activeElement.blur();
 contact={x:t.clientX,y:t.clientY,drag:false};
 finger.classList.add('visible');point(t)
},{passive:true});
document.addEventListener('touchmove',e=>{
 if(!contact)return;
 const t=e.touches[0];
 if(Math.hypot(t.clientX-contact.x,t.clientY-contact.y)>7)contact.drag=true;
 if(contact.drag&&e.cancelable)e.preventDefault();
 point(t)
},{passive:false});
document.addEventListener('touchend',e=>{
 if(!contact)return;
 if(!e.cancelable||(!contact.drag&&!lit)){release();return}
 if(e.cancelable)e.preventDefault();
 const end=e.changedTouches[0];
 const button=matchSpot(end.clientX,end.clientY);
 const hit=hoverTargets.get(button);
 release();
 hit?.button.click()
},{passive:false});
document.addEventListener('touchcancel',release);
window.addEventListener('blur',release);
function resetStudy(){
 release();
 if(login.open)login.close();if(editing)$('#cancelRoom').click();if(modal.open)modal.close();
 for(const hit of hoverTargets.values())hit.clear();
}
window.addEventListener('pagehide',resetStudy);
window.addEventListener('pageshow',e=>{if(e.persisted&&!editing)resetStudy()});
// Coordinates use one 1200 × 700 stage, including touch targets.
const compact=matchMedia('(any-pointer:coarse)').matches||CSS.supports('-webkit-touch-callout','none');
document.body.classList.toggle('compact',compact);
const layout={
 desk:[228,280,744,387,2],case:[2,47,219,620,1],
 1:[715,182,190,166,4],2:[515,26,170,235,1],
 5:[331,183,124,157,4],6:[562,292,76,48,5],7:[1007,247,162,420,6],
 8:[26,119,140,72,3],10:[48,358,139,74,3],9:[42,556,110,93,3]
};
const localPhotos={"5":"room/globe-39.avif","6":"room/open-book.jpg","7":"room/easel-83.png","8":"room/books-39.jpg","9":"room/sony-39.avif","10":"room/emerson.jpg","case":"room/shelves-41.avif"};
const photos={
 "5": "https://globestore.com/cdn/shop/files/replogle-compass-rose-12-inch-antique-ocean-raised-relief-desktop-globe-desk-globes-36518-4528439.jpg?crop=center&height=1200&v=1768348628&width=1200",
 "6": "https://www.griersonstudio.com.au/cdn/shop/products/Horween-English-Tan_Inside_Pioneer-Journal_Frame-of-Mind_06823e3a-3629-4240-95b8-9dbe62ea4bb5.jpg?v=1611649565&width=1946",

 "8": "https://a.1stdibscdn.com/collection-of-ten-french-18th-century-leather-books-for-sale/1121189/f_191966821590483874641/19196682_master.jpg",
 "9": "https://www.gilandroyprops.tv/cdn/shop/files/1N9A3074.jpg?v=1732128726",
 "10": "https://tivoliaudio.com/cdn/shop/products/m1-walnut-beige-1_2048x.jpg?v=1762526226",
 "desk": "https://a.1stdibscdn.com/traditional-vintage-hekman-oak-tooled-leather-top-executive-office-desk-60-for-sale/f_53432/f_283283121650520827559/f_28328312_1650520829694_bg_processed.jpg",
 "case": "https://www.mocka.com.au/cdn/shop/files/T04796_deepetch_Low_01.jpg?v=1779889655&width=2040"
};
Object.assign(photos,{"6":"https://cdn.shopify.com/s/files/1/0799/5428/0729/files/SM-3468BK_B_FR_3367.jpg?v=1779896266","7":"https://unistframe.ru/upload/iblock/53b/53b3769644e7cc4ac88ad52ffaa6a657.jpg","case":"https://dutchcraftfurniture.com/cdn/shop/files/36x60ShakerBookcase-Cherry-Michael_sCherry.jpg?v=1706650145&width=5760"});


function loadPhoto(path){
 const img=new Image();img.referrerPolicy='no-referrer';img.src=/^(https:|data:image\/)/.test(path)?path:'/images/'+path;return img.decode().then(()=>img).catch(()=>{if(img.naturalWidth)return img;throw Error(path)})
}
async function mount(parent,src){
 await Promise.resolve();
 const node=parent.closest('button')||parent;
 const id=node.tagName==='BUTTON'?node.className.slice(1):node.className;
 node.dataset.room=id;
 const [x,y,w,h,z]=layout[id];
 place(node,positions[id]);
 let img;
 try{
  if(id==='1'){
   const source=extras.pic1797593956456?.src||(await roomAdmin.read('desktop')).desktop?.photos?.pic1797593956456?.src;
   if(!source)return;
   img=await loadPhoto(source)
  }else img=await loadPhoto(localPhotos[id]||photos[id]||src)
 }
 catch(error){if(!photos[id])throw error;img=await loadPhoto(photos[id])}
 const scale=compact?2:Math.min(4,Math.max(3,Math.ceil(devicePixelRatio*area.clientWidth/1200)));
 const c=document.createElement('canvas');c.width=w*scale;c.height=h*scale;
 const ctx=c.getContext('2d');ctx.scale(scale,scale);ctx.imageSmoothingQuality='high';
 const mask=new Path2D();
 function cut(box,shapes=[],unit=300){
  const [l,t,r,b]=box;
  if(!shapes.length)mask.rect(0,0,w,h);
  for(const contour of shapes){
   contour.forEach(([a,b1],i)=>mask[i?'lineTo':'moveTo']((a-l)*w/(r-l),(b1-t)*h/(b-t)));mask.closePath()
  }
  ctx.clip(mask,'evenodd');
  ctx.drawImage(img,l*img.width/unit,t*img.height/unit,(r-l)*img.width/unit,(b-t)*img.height/unit,0,0,w,h)
 }
 if(id==='desk'){
  cut([7,71,293,229],[[[8,104],[42,72],[256,73],[292,104],[291,107],[284,108],[271,208],[280,216],[278,226],[201,226],[196,220],[185,165],[192,160],[192,140],[105,140],[105,159],[112,163],[103,222],[99,227],[21,228],[18,217],[26,208],[15,108],[8,106]]])
 }else if(id==='case'){
  // Rectify the photographed front, keeping the rear panel and original wood grain.
  mask.rect(0,0,w,h);
  const S=img.width/300;
  for(let i=0;i<c.width;i++){
   const t=i/c.width, a=12+2*t, b=287-26*t;
   ctx.drawImage(img,(90+134*t)*S,a*S,Math.max(1,134*S/c.width),(b-a)*S,i/scale,0,1/scale,h)
  }
 }else if(id==='1')cut([34,154,709,787],[],750);
 else if(id==='2'){
  const frame=await loadPhoto('room/woodframe.webp');
  ctx.drawImage(frame,18,15,687,990,0,0,w,h);
  ctx.drawImage(img,12,13,w-24,h-26);mask.rect(0,0,w,h)
 }
 else if(id==='5'){
  mask.ellipse(w*.53,h*.394,w*.464,h*.372,0,0,2*Math.PI);
  mask.moveTo(w*.33,h*.045);mask.bezierCurveTo(-w*.13,h*.21,-w*.09,h*.68,w*.49,h*.78);
  mask.lineTo(w*.51,h*.76);mask.bezierCurveTo(-w*.04,h*.65,-w*.07,h*.24,w*.36,h*.073);mask.closePath();
  for(const shape of [[[148,225],[170,225],[170,253],[202,281],[158,291],[116,281],[149,254]],[[100,8],[113,4],[122,12],[105,19]]]){
   shape.forEach(([u,v],i)=>mask[i?'lineTo':'moveTo']((u-35)*w/231,(v-3)*h/294));mask.closePath()
  }
  mask.moveTo(w*.835,h*.93);mask.ellipse(w*.54,h*.93,w*.295,h*.053,0,0,Math.PI*2);
  mask.moveTo(w*.81,h*.93);mask.ellipse(w*.54,h*.93,w*.27,h*.039,0,0,Math.PI*2,true);
  ctx.clip(mask);ctx.drawImage(img,35*img.width/300,3*img.height/300,231*img.width/300,294*img.height/300,0,0,w,h)
 }else if(id==='6')cut([14,162,486,275],[[[14,268],[57,199],[69,198],[89,180],[143,181],[212,169],[238,173],[251,185],[261,168],[281,163],[357,173],[422,180],[441,197],[457,198],[485,268],[305,273],[248,268],[221,271]]],507);
 else if(id==='7'){
  ctx.drawImage(img,154,60,279,725,0,0,w,h);
 }



 else if(id==='8')cut([14,80,285,221],[[[15,84],[284,84],[278,219],[21,219]]]);
 else if(id==='9')cut([43,54,258,242],[[[44,63],[51,55],[255,55],[257,63],[255,223],[238,235],[221,241],[81,241],[52,225],[47,220]]]);
 else if(id==='10'){
  cut([20,238,1180,960],[[[20,670],[55,580],[170,510],[262,489],[262,440],[344,442],[341,492],[386,485],[413,403],[471,355],[607,335],[515,242],[522,238],[626,336],[757,359],[820,423],[851,486],[863,482],[865,443],[939,443],[939,493],[1040,519],[1147,589],[1180,685],[1149,808],[1040,905],[904,944],[605,960],[230,936],[109,879],[43,789]],[[393,486],[435,418],[495,393],[634,376],[726,478],[711,486]],[[652,379],[777,402],[809,486],[753,482]]],1200);
  ctx.fillStyle='#10251d';ctx.fillRect(w*.284,h*.52,w*.42,h*.37);
  ctx.fillStyle='#8ae497';for(let n=0;n<14;n++){const a=.07+.13*Math.abs(Math.sin(n*4));ctx.fillRect(w*(.31+.026*n),h*(.81-a),w*.017,h*a)}
 }
 // Remove neutral studio backdrops remaining inside the cut lines.
 if(['desk','case','5','9','8'].includes(id)&&img.src.startsWith(location.origin+'/')){
  const data=ctx.getImageData(0,0,c.width,c.height),p=data.data;
  for(let i=0;i<p.length;i+=4){
   if(!p[i+3])continue;
   const row=(i/4/c.width)/c.height;

   const low=Math.min(p[i],p[i+1],p[i+2]);
   if(low>185&&Math.max(p[i],p[i+1],p[i+2])-low<25)p[i+3]*=Math.max(0,(226-low)/41)
  }
  ctx.putImageData(data,0,0)
 }
 if(compact&&img.src.startsWith(location.origin+'/')){
  const bitmap=ctx.getImageData(0,0,c.width,c.height),pixels=bitmap.data;
  const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  const tones=[[14,56,99,143,186,232,255],[9,43,84,128,173,214,246],[23,46,77,117,156,199,226]];
  for(let i=0;i<pixels.length;i+=4){
   if(!pixels[i+3])continue;
   const n=i/4,dx=Math.floor((n%c.width)/scale),dy=Math.floor(n/c.width/scale);
   const offset=(bayer[(dy%4)*4+dx%4]-7.5)*3.1;
   const lum=pixels[i]*.213+pixels[i+1]*.715+pixels[i+2]*.072;
   for(let a=0;a<3;a++){
    const value=pixels[i+a]*1.18-lum*.18+offset;
    pixels[i+a]=tones[a][Math.max(0,Math.min(6,Math.floor(value*7/256)))]
   }
  }
  ctx.putImageData(bitmap,0,0)
 }
 parent.append(c);
 const alpha=id==='7'?ctx.getImageData(0,0,c.width,c.height).data:null;
 if(id==='desk')drawers(c);
 node.hit=(px,py)=>{
  const r=node.getBoundingClientRect();
  if(alpha){
   const x=Math.floor((px-r.left)*c.width/r.width),y=Math.floor((py-r.top)*c.height/r.height);
   return x>=0&&x<c.width&&y>=0&&y<c.height&&alpha[(y*c.width+x)*4+3]>24
  }
  return ctx.isPointInPath(mask,(px-r.left)*c.width/r.width,(py-r.top)*c.height/r.height,'nonzero')
 }
}
function decor(cls,src){
 const el=document.createElement('div');el.className=cls;area.append(el);roomAssets.push(mount(el,src))
}
roomAssets.push(mount($('.desk'),''));
decor('case','');
function drawers(source){
 // Photographs cropped and dithered. Credits and licenses: /drawer-credits.txt
 const common='https://upload.wikimedia.org/wikipedia/commons/';
 for(const [left,x] of [[true,.300],[false,.511]]){
  const b=document.createElement('button'),name=left?t('sol çekmece','left drawer'):t('sağ çekmece','right drawer');
  b.className='drawer';b.drawer=[x,.249,.189,.092];b.setAttribute('aria-label',name);b.setAttribute('aria-expanded','false');
  alignDrawer(b);
  
  const face=document.createElement('canvas');face.width=Math.round(.189*source.width);face.height=Math.round(.092*source.height);
  face.getContext('2d').drawImage(source,-Math.round(source.width*x),-Math.round(source.height*.249));
  const inside=document.createElement('div');inside.className='inside';inside.setAttribute('aria-hidden','true');
  const tray=new Image(),item=new Image();tray.className='tray';item.className=left?'wallet':'prop';
  tray.alt='';item.alt=left?t('cüzdan','wallet'):t('tabanca','revolver');
  for(const photo of [tray,item])photo.referrerPolicy='no-referrer';
  const loadInside=()=>{if(tray.src)return;tray.src=common+'8/8f/Wooden_Tray.jpg';item.src=common+(left?'c/ce/Leather_bi-fold_wallet_by_Eugene_Pik_%282021%29_04.jpg':'b/b8/Colt_Police_Positive_Special.png')};
  inside.append(tray,item);b.append(inside,face);area.append(b);
  b.hit=(x,y)=>{const r=b.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom+(b.classList.contains('open')?2.35*r.height:0)};
  const showLight=()=>b.classList.add('lit'),clear=()=>b.classList.remove('lit');
  b.onfocus=showLight;b.onblur=clear;
  let wallet;
  {
   wallet=document.createElement('button');wallet.className='walletEntry';wallet.hidden=true;
   if(!left){wallet.classList.add('revolverEntry');wallet.disabled=!pages.tabanca||archived("tabanca")}
   const title=left?t('cüzdan','wallet'):(pages.tabanca||'');
   wallet.setAttribute('aria-label',title);wallet.append(document.createElement('span'));wallet.firstChild.textContent=title;wallet.style.zIndex=100003;area.append(wallet);
   const clear=()=>{wallet.classList.remove('lit');item.classList.remove('turn')};
   const showLight=()=>{wallet.classList.add('lit');item.classList.add('turn')};
   wallet.onfocus=showLight;wallet.onblur=clear;wallet.onclick=()=>{clear();if(left)askPassword();else if(pages.tabanca&&!archived('tabanca'))location.assign(pageUrl("tabanca"))};
   wallet.hit=(x,y)=>{if(wallet.disabled||wallet.hidden||!b.classList.contains('open'))return false;
    const r=inside.getBoundingClientRect();return x>=r.left+r.width*.15&&x<=r.right-r.width*.15&&y>=r.top+r.height*.14&&y<=r.bottom-r.height*.14};
   hoverTargets.set(wallet,{name:title,button:wallet,clear,showLight})
  }
  b.onclick=()=>{const open=b.classList.toggle('open');
   if(wallet){wallet.hidden=!open;const [dx,dy,dw,dh]=positions.desk;
    place(wallet,[dx+dw*(x+.029),dy+dh*.279,dw*.132,dh*.156,100003])}
  if(open)loadInside();b.style.zIndex=open?100002:positions.desk[4]+1;b.setAttribute('aria-expanded',String(open));inside.setAttribute('aria-hidden',String(!open))};
  hoverTargets.set(b,{button:b,name:'',showLight,clear})
 }
}
const stageW=1344,stageH=784;
for(const p of Object.values(layout)){p[0]+=72;p[1]+=42}
const key='ahmet-room-43',ids=Object.keys(layout),copy=o=>JSON.parse(JSON.stringify(o));
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const destinations=[['','—'],['/doga.html',t('doğa günlüğü','field journal')],['/enterprise.html','enterprise'],['/sitemap.html','sitemap'],['/poligon.html',t('poligon','range')],['/poligon.html#scores',t('skor tablosu','leaderboard')],...places.filter(p=>[8,9,10].includes(p[2])).map(([title,url])=>[url.split('?')[0],title]),['/projeler.html',t('projeler','projects')],['/sanat/begendiklerim.html',t('beğendiklerim','favorites')],['/sanat/yaptiklarim.html',t('yaptıklarım','my work')],['/oda.html',t('harita','map')],['/atlas.html',t('bilgisel','knowledge')],['/',t('ana sayfa','home')]];
const limitAxis=(n,w,end)=>clamp(n,Math.min(24,w)-w,end-Math.min(w,24));
const pagePattern=/^(?:tabanca|page-[a-z0-9-]{1,65})$/;
function decodeRoom(s){
 try{
  const parsed=JSON.parse(s),legacy=Array.isArray(parsed),list=legacy?parsed:parsed.coords;
  // Older room arrays included the window between the painting and globe.
  if(list.length===ids.length+1)list.splice(2,1);
  if(list.length!==ids.length||parsed.portrait)return;
  const next=copy(layout);
  function check(a){
   if(!Array.isArray(a)||![4,5].includes(a.length)||!a.every(Number.isFinite))throw Error();
   const [x,y,w,h]=a;
   if(w<12||h<12||w>stageW*3||h>stageH*3||x+w<1||y+h<1||x>=stageW||y>=stageH||(a.length===5&&(!Number.isInteger(a[4])||a[4]<0||a[4]>100000)))throw Error()
  }
  ids.forEach((id,i)=>{const a=list[i];if(legacy){a[0]+=72;a[1]+=42}check(a);next[id]=a.length===5?a:[...a,layout[id][4]]});
  if(!parsed.booksVersion){
   const p=next[8],w=Math.max(12,Math.round(p[2]*.93)),h=Math.round(p[3]*1.12);
   p[0]+=Math.round((p[2]-w)/2);p[1]+=p[3]-h;p[2]=w;p[3]=h
  }
  if(!parsed.journalVersion){
   const p=next[6],w=Math.round(p[2]*1.25),h=Math.round(w*.24);
   p[0]=limitAxis(p[0]+Math.round((p[2]-w)/2),w,stageW);
   p[1]+=Math.round((p[3]-h)/2);p[2]=w;p[3]=h
  }
  if(parsed.easelVersion!==2){
   const p=next[7],w=Math.max(12,Math.round(p[3]*279/725));
   p[0]=limitAxis(p[0]+Math.round((p[2]-w)/2),w,stageW);p[2]=w
  }
  const extra={},pages={};
  for(const [slug,title] of Object.entries(parsed.pages||{}))if(pagePattern.test(slug)&&typeof title==='string')pages[slug]=title.slice(0,80);
  for(const [id,o] of Object.entries(parsed.photos||{})){
   if(!/^pic[0-9]+$/.test(id)||!/^data:image\/(webp|png|jpeg);base64,[a-zA-Z0-9+/=]+$/.test(o.src)||(!destinations.some(d=>d[0]===o.link)&&!pagePattern.test(o.link)))return;
   check(o.rect);next[id]=o.rect.length===5?o.rect:[...o.rect,10];extra[id]={src:o.src,link:o.link}
  }if(!parsed.journalLink127&&extra.pic1797807560301&&!extra.pic1797807560301.link)extra.pic1797807560301.link='/doga.html';
 if(!parsed.shelf120&&extra.pic1797583008020&&!extra.pic1797800000120){
   extra.pic1797800000120={...extra.pic1797583008020,link:''};
   next.pic1797800000120=[1080,74,260,250,51]
  }return {pos:next,extra,pages,removed:new Set(Array.isArray(parsed.removed)?parsed.removed.filter(id=>ids.includes(id)):[])}
 }catch{}
}
const cacheKey=key+'-published';
function savedRoom(k=key){try{return decodeRoom(localStorage.getItem(k))}catch{}}
function cacheRoom(data){try{localStorage.setItem(cacheKey,data)}catch{try{localStorage.removeItem(cacheKey)}catch{}}}
const cached=savedRoom(cacheKey);
const pendingKey=key+'-pending';
let pending=null,sending=null,saveTimer,dirty=false;
try{const data=localStorage.getItem(pendingKey);if(data&&decodeRoom(data))pending=data}catch{}
const initial=decodeRoom(new URLSearchParams(location.hash.slice(1)).get('room'))||savedRoom(pendingKey)||cached||savedRoom();
let pages={tabanca:t('tabanca','revolver'),...initial?.pages};
let positions=initial?.pos||copy(layout),extras=initial?.extra||{};
let removed=initial?.removed||new Set();
const encodeRoom=()=>JSON.stringify({portrait:false,pages,shelf120:true,journalLink127:true,booksVersion:1,journalVersion:1,easelVersion:2,removed:[...removed],coords:ids.map(id=>positions[id].slice(0,5)),photos:Object.fromEntries(Object.entries(extras).map(([id,o])=>[id,{...o,rect:positions[id].slice(0,5)}]))});
function place(el,[x,y,w,h,z]){
 if(el.dataset.room||el.drawer)el.classList.toggle('roomRemoved',removed.has(el.drawer?'desk':el.dataset.room));
 Object.assign(el.style,{left:x*100/stageW+'%',top:y*100/stageH+'%',width:w*100/stageW+'%',height:h*100/stageH+'%',zIndex:z})
}
function alignDrawer(el){
 const [x,y,w,h]=positions.desk,[a,b,c,d]=el.drawer;
 place(el,[x+a*w,y+b*h,c*w,d*h,el.classList.contains('open')?100002:positions.desk[4]+1])
}

const shipId='pic1797583366038';
function tick(){
 const now=new Date(),value=[now.getHours(),now.getMinutes(),now.getSeconds()].map(n=>String(n).padStart(2,'0')).join(':');
 for(const clock of area.querySelectorAll('.pcTime'))clock.textContent=value;
 setTimeout(tick,1005-now.getMilliseconds())
}
tick();
const vinylId='pic1797718404081';
const lampId='pic1797681492784',pcId='pic1797593956456',waxId='pic1797683715382';
const switchLight=document.createElement('button');
switchLight.id='nightSwitch';switchLight.type='button';document.body.append(switchLight);
try{document.body.classList.toggle('night',localStorage.getItem('study-night')==='on')}catch{}
function lighting(){
 const night=document.body.classList.contains('night'),lamp=area.querySelector('[data-room="'+lampId+'"]');
 switchLight.hidden=!!lamp;
 switchLight.textContent=night?t('gündüz','day'):t('gece','night');
 if(lamp){
  const label=night?t('ışığı kapat','lights off'):t('ışığı aç','lights on');
  lamp.firstChild.textContent=label;lamp.setAttribute('aria-label',label);
  lamp.tabIndex=0;hoverTargets.get(lamp).name=label
 }
 const lights=[];
 for(const [id,cx,cy,radius] of [['pic1797685495227',.474,.35,.84],[pcId,.5,.39,1.65],['1',.55,.38,1.3],['9',.5,.44,1.55],[waxId,.5,.42,1.95],[lampId,.54,.2,1.28],[lampId,.88,.96,1.85]]){
  if(!positions[id]||removed.has(id)||(!extras[id]&&id.startsWith('pic')))continue;
  const [x,y,w,h]=positions[id];
  lights.push('radial-gradient(ellipse '+(radius*w/stageW*20)+'% '+(radius*w/stageH*20)+'% at '+(40+(x+w*cx)*20/stageW)+'% '+(40+(y+h*cy)*20/stageH)+'%,transparent 4%,#0005 33%,#000 100%)')
 }
 area.style.setProperty('--light-mask',lights.join(',')||'none')
}
function toggleLighting(){
 if(editing)return;
 const night=document.body.classList.toggle('night');
 try{localStorage.setItem('study-night',night?'on':'off')}catch{}
 lighting()
}
switchLight.onclick=toggleLighting;
function syncPhotos(picker){
 const objectNames={pic1797800000120:t('alt raf','lower shelf'),pic1797718404081:t('plakçalar','turntable'),pic1797580471830:'poster',pic1797582680556:t('büst','bust'),pic1797583008020:t('raf','shelf'),pic1797583033720:t('sağ raf','right shelf'),pic1797583366038:'enterprise',pic1797587452852:t('saat','clock'),pic1797588924289:t('fincan','cup'),pic1797590261666:t('portre','portrait'),pic1797591061393:'dante',pic1797593956456:t('bilgisayar','computer'),pic1797680970591:t('saksı','plant'),pic1797681103357:t('sarmaşık','vine'),pic1797681492784:t('masa lambası','desk lamp'),pic1797683715382:t('mumlar','candles'),pic1797685495227:t('raf lambası','shelf lamp'),pic1797695579514:t('çerçeve','frame')};
 for(const b of area.querySelectorAll('.added')){
  if(extras[b.dataset.room])continue;
  hoverTargets.delete(b);picker?.querySelector('[value="'+b.dataset.room+'"]')?.remove();b.remove()
 }
 Object.entries(extras).forEach(([id,o],i)=>{
  let b=area.querySelector('[data-room="'+id+'"]');
  const title=objectNames[id]||t('fotoğraf ','photo ')+(i+1);
  if(!b){
   
   b=document.createElement('button');b.dataset.room=id;b.className='added';
   const img=new Image();img.alt='';img.className='photo';img.src=o.src;
   b.append(document.createElement('span'),img);area.append(b);
   if(id==='pic1797591061393'||o.link==='page-dante'){
    if(id==='pic1797591061393')img.style.filter='url(#roomTones) saturate(.32) brightness(1.58) contrast(.94) sepia(.32) hue-rotate(11deg) drop-shadow(0 1px 1px #270e05ad) drop-shadow(1px 3px 2px #19070466)';
    b.style.overflow='visible';
    const sleep=document.createElement('i');
    sleep.setAttribute('aria-hidden','true');
    sleep.style.cssText='position:absolute;left:79%;top:29%;width:18%;height:22%;pointer-events:none;container-type:inline-size;z-index:3';
    b.append(sleep);
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    for(let i=0;i<4;i++){
     const z=document.createElement('i');z.textContent='z';
     z.style.cssText='position:absolute;left:0;bottom:0;opacity:0;color:#ffebc7;font:italic bold clamp(10px,62cqw,26px)/1 Georgia;text-shadow:1px 1px 2px #291110';
     sleep.append(z);
     const float=z.animate([
      {opacity:0,transform:'translate(0,0) scale(.65)'},
      {opacity:1,offset:.1},
      {opacity:.85,offset:.45},
      {opacity:0,transform:'translate(145%,-310%) scale(1.17)',offset:.72},
      {opacity:0}
     ],{duration:4400,delay:i*1100,iterations:Infinity});
     const toggle=()=>motion.matches?float.cancel():float.play();
     toggle();motion.addEventListener('change',toggle)
    }
   }
   if(id==='pic1797588924289'){
    const steam=document.createElement('i');
    steam.className='cupSteam';steam.setAttribute('aria-hidden','true');b.append(steam)
   }
   b.hit=(x,y)=>{const r=b.getBoundingClientRect();return !!(editing||id===shipId||id===vinylId||id===lampId||extras[id]?.link)&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom};
   if(id===pcId){
    b.style.containerType='inline-size';
    const clock=document.createElement('time');clock.className='pcTime';clock.setAttribute('aria-hidden','true');b.append(clock)
   }
   if(id===vinylId)b.classList.add('turntable');
   b.onclick=()=>{if(id===shipId&&!editing)return approach(b,"/enterprise.html"+query);if(id===vinylId&&!editing)return window.playRecord(b);if(id===lampId)return toggleLighting();if(!editing&&extras[id]?.link&&!archived(extras[id].link))approach(b,pagePattern.test(extras[id].link)?pageUrl(extras[id].link):extras[id].link+query)};
   const clear=()=>b.classList.remove('lit'),showLight=()=>b.classList.add('lit');
   b.onfocus=showLight;b.onblur=clear;hoverTargets.set(b,{button:b,clear,showLight})
  }
  if(catalogReady&&pagePattern.test(o.link)&&!pages[o.link])o.link='';
  b.classList.toggle('pageOff',archived(o.link));
  const name=id===shipId||id===vinylId?title:pages[o.link]||destinations.find(d=>d[0]===o.link)?.[1];
  if(picker){
   if(!picker.querySelector('[value="'+id+'"]'))picker.add(new Option(title,id));
   picker.querySelector('[value="'+id+'"]').textContent=title
  }
  const interactive=id===shipId||id===vinylId||!!o.link;b.firstChild.textContent=interactive?name:'';b.setAttribute('aria-label',interactive?name:title);
  b.tabIndex=interactive&&!archived(o.link)?0:-1;hoverTargets.get(b).name=interactive?name:''
 })
 lighting()
}

let catalogReady=false,catalogVersion=0;
const pageUrl=id=>id==='tabanca'?'/poligon.html'+query:'/sayfa.html'+query+'&id='+encodeURIComponent(id);
function pageAnchor(id,title){
 const a=document.createElement('a');a.href=pageUrl(id);a.textContent=title;return a
}
function applyPages(){
 document.title=meta['title:/']||'ahmet';
 let intro=$('#roomIntro');
 if(!intro){intro=document.createElement('p');intro.id='roomIntro';document.body.append(intro)}
 intro.textContent=meta['text:/']||'';intro.hidden=!intro.textContent;
 for(const p of places){
  if(!p[1].startsWith('/'))continue;
  const id=p[1].split('?')[0],b=$('.n'+p[2]),label=pageName(id);
  p[0]=label;b.firstChild.textContent=label;b.setAttribute('aria-label',label);
  b.classList.toggle('pageOff',archived(id));b.tabIndex=archived(id)?-1:0;
  hoverTargets.get(b).name=label
 }
 for(const d of destinations)if(builtins.has(d[0]))d[1]=pageName(d[0]);
 syncPhotos();
 for(const b of area.querySelectorAll('.revolverEntry')){
  const title=pages.tabanca||'';
  b.disabled=!title||archived("tabanca");b.setAttribute('aria-label',title);b.firstChild.textContent=title;
  hoverTargets.get(b).name=title
 }
 window.dispatchEvent(new Event('catalog-updated'))
}
async function fetchPages(){
 const version=++catalogVersion;
 try{
  const data=(await roomAdmin.read('pages')).pages;
  if(!data||version!==catalogVersion)return;
  meta=data;
  pages=Object.fromEntries(Object.entries(data).filter(([id,v])=>pagePattern.test(id)&&typeof v==='string'&&v.trim()));
  catalogReady=true;applyPages()
 }catch(e){console.warn('page directory unavailable',e)}
}
async function savePages(patch){
 if(!roomAdmin.active)return false;
 try{await roomAdmin.save({pages:patch})}
 catch{alert(t('kaydedilemedi','save failed'));return false}
 ++catalogVersion;
 for(const [key,value] of Object.entries(patch)){
  if(value===null)delete meta[key];else meta[key]=value;
  if(pagePattern.test(key)){if(value===null)delete pages[key];else pages[key]=value}
 }
 applyPages();return true
}
function changePage(id,title){return savePages(title===null?{[id]:null,['text:'+id]:null}:{[id]:title})}
function pageButton(title,fn){
 const b=document.createElement('button');b.type='button';b.textContent=title;b.onclick=fn;return b
}
async function createPage(){
 const title=prompt(t('sayfa adı','page name'),t('sayfa ','page ')+(Object.keys(pages).length+1))?.trim().slice(0,80);
 if(!title)return;
 const id='page-'+crypto.randomUUID();
 if(await changePage(id,title))return id
}
function managePages(){
 if(!roomAdmin.active)return;
 show(t('sayfalar','pages'),'<div id="pageList"></div>');
 renderPages();fetchPages()
}
function editPage(id){
 const list=$('#pageList');if(!roomAdmin.active||!list)return;
 list.dataset.edit=id;
 const core=builtins.has(id),name=document.createElement('input'),body=document.createElement('textarea');
 name.value=pageName(id);name.maxLength=80;name.setAttribute('aria-label',t('sayfa adı','page title'));
 body.value=meta['text:'+id]||'';body.rows=7;body.maxLength=30000;
 body.placeholder=core?t('sayfa giriş metni','introductory text'):t('sayfa metni','page text');
 body.setAttribute('aria-label',body.placeholder);
 const back=()=>{delete list.dataset.edit;renderPages()};
 const save=pageButton(t('kaydet','save'),async()=>{
  if(!name.value.trim()){name.focus();return}
  save.disabled=true;
  const patch={[core?'title:'+id:id]:name.value.trim(),['text:'+id]:body.value.trim()||null};
  if(await savePages(patch))back();else save.disabled=false
 });
 list.replaceChildren(name,body,save,pageButton(t('vazgeç','cancel'),back));name.focus()
}
function renderPages(){
 const list=$('#pageList');if(!list||list.dataset.edit||!modal.open||!roomAdmin.active)return;
 list.replaceChildren(pageButton(t('+ yeni sayfa','+ new page'),createPage));
 for(const id of [...builtins.keys(),...drawerPages.keys(),...Object.keys(pages).filter(key=>!drawerPages.has(key))]){
  const title=pageName(id),core=builtins.has(id),row=document.createElement('div');
  const a=pageAnchor(id,title);if(core)a.href=destination(id+query);
  row.append(a,pageButton(t('düzenle','edit'),()=>editPage(id)));
  if(id==='/atlas.html')row.append(pageButton(t('+ yazı','+ post'),()=>location.assign(id+query+'#new')));
  if(id==='page-cuzdan')row.append(pageButton(t('oda düzeni','room layout'),()=>{modal.close();launchRoom()}));
  const protectedPage=core||drawerPages.has(id);
  if(id!=='/'&&(core||pages[id]))row.append(pageButton(protectedPage?(archived(id)?t('geri al','restore'):t('kaldır','remove')):t('sil','delete'),()=>{
   if(protectedPage){
    if(archived(id)||confirm(t('“'+title+'” yayından kaldırılsın mı? içerik korunacak.','unpublish “'+title+'”? content will be kept.')))return savePages({['off:'+id]:archived(id)?null:true})
   }else if(confirm(t('“'+title+'” ve metni silinsin mi?','delete “'+title+'” and its text?')))return changePage(id,null)
  }));
  list.append(row)
 }
}
window.addEventListener('catalog-updated',renderPages);
const manageLabel=t('sayfalar','pages');
const guestTitle=t('ziyaretciler','visitors');
function guestBook(){
 if(!roomAdmin.active)return;
 show(guestTitle,'<div id="guestRows"></div>');
 const rows=$('#guestRows'),more=pageButton('',next);
 rows.after(more);
 let older=null;
 async function next(){
  more.disabled=true;more.textContent=t('yukleniyor','loading');
  try{
   const data=await roomAdmin.guests(older);
   if(!roomAdmin.active||!rows.isConnected||!modal.open)return;
   if(!older&&!data.length)rows.textContent=t('henuz kimse gelmedi','no visitors yet');
   for(const entry of data.slice(0,50)){
    const line=document.createElement('div'),name=document.createElement('bdi'),date=document.createElement('time');
    name.textContent=entry.nickname;date.dateTime=entry.visited_at;
    date.textContent=new Date(entry.visited_at).toLocaleString(en?'en-GB':'tr-TR',{timeZone:'Europe/Istanbul',dateStyle:'short',timeStyle:'short'});
    line.append(name,date);rows.append(line);older=entry.id;
   }
   more.hidden=data.length<=50;more.textContent=t('daha eski','older');
  }catch{more.textContent=t('tekrar dene','try again')}
  finally{more.disabled=false}
 }
 next()
}
modal.addEventListener('close',()=>$('#guestRows')?.parentElement.replaceChildren());
$('#roomAdmin').firstChild.after(pageButton(manageLabel,managePages),pageButton(guestTitle,guestBook));
fetchPages();
window.addEventListener('pageshow',e=>{if(e.persisted)fetchPages()});

const sectionKey='desktop';
let legacy=savedRoom(),loaded=false,revision=0;
const decoded=()=>Promise.allSettled([...area.querySelectorAll('.added img')].map(img=>img.decode()));
const baseReady=Promise.allSettled(roomAssets);
function reveal(){area.style.removeProperty('visibility');area.removeAttribute('inert')}
const fallback=setTimeout(reveal,5000);
function reportSave(value){const el=$('#syncState');if(el)el.textContent=value}
function queueSave(){
 if(!dirty||!roomAdmin.active)return;
 reportSave(t('kaydediliyor…','saving…'));dirty=false;pending=encodeRoom();++revision;
 try{localStorage.setItem(pendingKey,pending)}catch{}
 clearTimeout(saveTimer);saveTimer=setTimeout(flush,400)
}
async function flush(){
 clearTimeout(saveTimer);
 if(sending)return sending;
 if(!pending||!roomAdmin.active)return !pending;
 sending=(async()=>{
  while(pending&&roomAdmin.active){
   const data=pending;
   try{await roomAdmin.save({[sectionKey]:JSON.parse(data)})}
   catch{
    const status=document.querySelector('#quickSave');
    if(status)status.textContent=t('tekrar dene','retry');
    reportSave(t('bekliyor · çevrimdışı','pending · offline'));saveTimer=setTimeout(flush,5000);return false
   }
   cacheRoom(data);
   if(pending===data){
    pending=null;reportSave(t("kaydedildi","saved"));
    try{localStorage.removeItem(pendingKey);localStorage.removeItem(key)}catch{}
   }
  }
  const status=document.querySelector('#quickSave');if(status)status.textContent=t('kaydet','save');
  return !pending
 })();
 try{return await sending}finally{sending=null}
}
window.addEventListener('online',()=>flush());
document.addEventListener('visibilitychange',()=>{if(document.hidden){queueSave();flush()}});
window.addEventListener('pagehide',()=>{queueSave();flush()});
async function loadShared(){
 if(pending){if(roomAdmin.active)await flush();return}
 if(location.hash.includes('room=')||editing)return;
 try{
 const version=++revision;
 const remote=(await roomAdmin.read(sectionKey))[sectionKey];
 if(version!==revision)return;
 loaded=true;
 if(editing)return;
 if(!remote){
 if(legacy&&roomAdmin.active){await roomAdmin.save({[sectionKey]:JSON.parse(localStorage.getItem(key))});legacy=null}
 return
 }
 legacy=null;
 const data=JSON.stringify(remote),s=decodeRoom(data);if(!s)return;
 cacheRoom(data);
 if(JSON.stringify(s.pos)===JSON.stringify(positions)&&JSON.stringify(s.extra)===JSON.stringify(extras)&&JSON.stringify([...s.removed])===JSON.stringify([...removed]))return;
 const incoming=Object.values(s.extra).map(o=>{const img=new Image();img.src=o.src;return img});
 await Promise.allSettled(incoming.map(img=>img.decode()));
 if(editing||version!==revision)return;
 positions=s.pos;extras=s.extra;removed=s.removed;if(!catalogReady)pages={...pages,...s.pages};
 area.querySelectorAll('.added').forEach(b=>{hoverTargets.delete(b);b.remove()});
 syncPhotos();
 for(const el of area.querySelectorAll('[data-room]'))place(el,positions[el.dataset.room]);
 area.querySelectorAll('.drawer').forEach(alignDrawer);
 await decoded()
 }catch(e){console.warn('room sync',e)}
}
const sharedReady=loadShared();
window.addEventListener('room-admin-change',()=>{if(loaded&&legacy&&roomAdmin.active)loadShared()});
window.addEventListener('pageshow',e=>{if(e.persisted)loadShared()});
syncPhotos();
for(const el of area.querySelectorAll('.added'))place(el,positions[el.dataset.room]);
Promise.allSettled([baseReady,decoded(),initial?null:sharedReady]).then(()=>{
 clearTimeout(fallback);reveal()
});
const login=document.createElement('dialog');
login.id='walletLogin';login.setAttribute('aria-labelledby','walletTitle');
login.innerHTML='<form><h2 id="walletTitle">'+t('yönetici girişi','admin login')+'</h2><input type="password" required autocomplete="off" aria-label="'+t('şifre','password')+'" placeholder="'+t('şifre','password')+'"><output role="status"></output><button type="button">'+t('iptal','cancel')+'</button><button type="submit">'+t('giriş','sign in')+'</button></form>';
document.body.append(login);
const form=login.querySelector('form'),field=form.querySelector('input'),feedback=form.querySelector('output'),submit=form.querySelector('[type=submit]');
let openEditor,attempt=0;
function launchRoom(){
 if(!roomAdmin.active||editing)return;
 openEditor??=setupEditor();openEditor()
}
function adminChange(){
 if(roomAdmin.active&&location.hash==='#pages'){history.replaceState(null,'',location.pathname+location.search);managePages()}
 if(!roomAdmin.active&&modal.open&&$('#pageList,#guestRows'))modal.close();
 if(roomAdmin.active&&pending)flush();
 if(!roomAdmin.active){if(editing)$('#cancelRoom').click();return}
 if(location.hash==='#editor'){history.replaceState(null,'',location.pathname+location.search);sharedReady.finally(()=>{queueMicrotask(launchRoom)})}
}
window.addEventListener('room-admin-change',adminChange);
window.addEventListener('edit-room',launchRoom);
adminChange();
if(location.hash==="#login")askPassword();
function askPassword(){
 if(roomAdmin.active)return launchRoom();
 if(editing||login.open)return;
 release();current?.clear();current=null;feedback.textContent='';form.reset();submit.disabled=false;login.showModal();field.focus()
}
form.querySelector('[type=button]').onclick=()=>login.close();
login.onclose=()=>{attempt++;form.reset()};
form.onsubmit=async e=>{
 e.preventDefault();if(submit.disabled)return;
 const n=++attempt;

 const pass=new TextEncoder().encode(field.value);field.value='';submit.disabled=true;feedback.textContent='…';
 let html;
 try{
  const material=await crypto.subtle.importKey('raw',pass,'PBKDF2',false,['deriveKey']);
  const k=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:roomAdmin.salt},material,{name:'AES-GCM',length:256},false,['decrypt']);
  if(!login.open||n!==attempt)return;
  await roomAdmin.login(k);html=roomAdmin.toolbar
 }catch(err){
  if(login.open&&n===attempt){feedback.textContent=err.name==='OperationError'?t('şifre yanlış','incorrect password'):t('giriş açılamadı','login unavailable');submit.disabled=false;field.focus()}
  return
 }finally{pass.fill(0)}
 if(!login.open||n!==attempt)return;
 login.close();
 openEditor??=setupEditor();openEditor()
};
function setupEditor(){
const bar=document.createElement('aside'),box=document.createElement('aside');
box.id='bounds';box.innerHTML='<i></i>';box.hidden=true;area.append(box);
bar.hidden=true;bar.id='editor';document.body.append(bar);
bar.innerHTML=`
<div class="head"><strong>${t('oda','study')}</strong><small id="syncState" role="status"></small><button id="cancelRoom" aria-label="${t('kapat','close')}">×</button></div>
<div class="commands"><button id="undoRoom">${t('geri al','undo')}</button><button id="again">${t('yinele','redo')}</button><button id="saveRoom">${t('kaydet ve çık','save & exit')}</button></div>
<div class="scroll">
<div class="commands"><button id="manage">${t('sayfalar','pages')}</button><button id="newPost">${t('+ yazı','+ post')}</button><button id="addPhoto">${t('+ görsel','+ image')}</button></div>
<input hidden id="fileRoom" type="file" accept="image/*">
<div class="activeItem"><select aria-label="${t('eşya','object')}"></select></div>
<div class="coords">${['X','Y',t('en','width'),t('boy','height')].map((name,i)=>'<label>'+name+'<input type="number" id="'+['posX','posY','rw','rh'][i]+'"></label>').join('')}</div>
<label>${t('ölçek','scale')} <input type="range" step="0.1"><b id="percent"></b></label>
<label id="targetLabel">${t('bağlantı','link')}<select id="toRoom"></select></label>
<div class="commands"><button id="center">${t('ortala','center')}</button><button id="removePhoto"></button><button id="shareRoom"></button></div>
<output></output>
<input type="search" id="findLayer" placeholder="${t('eşya ara','search objects')}">
<div id="objects"></div>
<div class="commands"><button id="art">${t('eserler','my work')}</button><button id="fav">${t('favoriler','favorites')}</button><button id="logout">${t('çıkış','log out')}</button></div></div>`;
$('#rw').max=stageW*3;$('#rh').max=stageH*3;
$('#manage').onclick=managePages;
for(const [sel,path] of [['#fav','/sanat/begendiklerim.html'],['#art','/sanat/yaptiklarim.html'],['#newPost','/atlas.html']]){
 $(sel).onclick=async()=>{queueSave();if(await flush())location.assign(path+query+(sel==='#newPost'?'#new':''))}
}
$('#logout').onclick=async()=>{queueSave();if(await flush()){finish();roomAdmin.logout()}};
const picker=bar.querySelector('select'),size=bar.querySelector('input[type=range]'),note=bar.querySelector('output');
for(const id of ids)picker.add(new Option(id==='case'?t('kitaplık','shelves'):id==='desk'?t('masa','desk'):places.find(p=>p[2]==id)[0],id));
let active='6',drag,undo=[],redo=[];
const layers=document.createElement('span'),rank=document.createElement('span');
layers.id='layers';picker.after(layers);
function layerOrder(){
 return [...area.querySelectorAll('[data-room]')].map(el=>el.dataset.room).filter(id=>positions[id]).sort((a,b)=>positions[a][4]-positions[b][4])
}
for(const [delta,title] of [[-1,t('geriye','backward')],[1,t('öne','forward')]]){
 const btn=document.createElement('button');btn.type='button';btn.textContent=title;
 btn.onclick=()=>{
  const order=layerOrder(),i=order.indexOf(active);
  if(i<0||!order[i+delta])return;
  remember();order.splice(i,1);order.splice(i+delta,0,active);
  order.forEach((id,n)=>positions[id][4]=(n+1)*4);redraw()
 };
 layers.append(btn)
}
layers.insertBefore(rank,layers.lastChild);
const dest=$('#toRoom'),pickFile=$('#fileRoom');
function pageOptions(){
 dest.replaceChildren();
 for(const [url,title] of destinations)dest.add(new Option(title+(archived(url)?t(' (gizli)',' (hidden)'):''),url));
 for(const [id,title] of Object.entries(pages))dest.add(new Option(title+(archived(id)?t(' (gizli)',' (hidden)'):''),id));
 dest.add(new Option(t('+ yeni sayfa','+ new page'),'new'))
}
pageOptions();
window.addEventListener('catalog-updated',()=>{pageOptions();dest.value=extras[active]?.link||''});
const snapshot=()=>({pos:copy(positions),extra:{...extras},removed:new Set(removed),active});
function restore(s){dirty=true;positions=s.pos;extras=s.extra;removed=s.removed;active=s.active;redraw()}
const cards=new Map();
function refreshList(order){
 const list=$('#objects'),search=$('#findLayer').value.trim().toLowerCase();
 let index=0;
 for(const id of [...order].reverse()){
  const opt=picker.querySelector('[value="'+id+'"]');if(!opt)continue;
  let card=cards.get(id);
  if(!card){
   card=pageButton('',()=>{active=id;redraw()});
   const thumb=document.createElement('img'),label=document.createElement('span');
   thumb.alt='';const item=area.querySelector('[data-room="'+id+'"]');
   const src=extras[id]?.src||item?.querySelector('img')?.src;
   if(src)thumb.src=src;
   else try{const canvas=item?.querySelector('canvas');if(canvas){const c=document.createElement('canvas');c.width=68;c.height=50;c.getContext('2d').drawImage(canvas,0,0,68,50);thumb.src=c.toDataURL()}}catch{}
   card.append(thumb,label);cards.set(id,card)
  }
  if(card.lastChild.textContent!==opt.textContent)card.lastChild.textContent=opt.textContent;
  card.hidden=!opt.textContent.toLowerCase().includes(search);
  card.setAttribute('aria-pressed',String(active===id));
  if(list.children[index]!==card)list.insertBefore(card,list.children[index]||null);
  index++
 }
 for(const [id,card] of cards)if(!positions[id]){card.remove();cards.delete(id)}
}
function redraw(){
 syncPhotos(picker);
 $('#shareRoom').textContent=Object.keys(extras).length?t('düzeni indir','export room'):t('bağlantıyı kopyala','copy link');
 $('#rw').value=positions[active][2];$('#rh').value=positions[active][3];
 $('#targetLabel').hidden=!extras[active];
 $('#removePhoto').hidden=false;
 $('#removePhoto').textContent=removed.has(active)?t('geri ekle','restore'):t('sil','delete');
 box.hidden=!editing||removed.has(active);
 for(const option of picker.options){
  option.dataset.original??=option.textContent;
  option.textContent=option.dataset.original+(removed.has(option.value)?t(' (silindi)',' (removed)'):'')
 }
 dest.value=extras[active]?.link||'';

 for(const el of area.querySelectorAll('[data-room]'))place(el,positions[el.dataset.room]);
 area.querySelectorAll('.drawer').forEach(alignDrawer);
 place(box,[...positions[active].slice(0,4),100010]);
 const order=layerOrder(),idx=order.indexOf(active);
 rank.textContent=t('katman ','layer ')+(idx+1)+'/'+order.length;
 layers.firstChild.disabled=idx<=0;layers.lastChild.disabled=idx>=order.length-1;
 const [bw,bh]=layout[active]?.slice(2,4)||[180,180];
 size.max=Math.ceil(300*Math.min(stageW/bw,stageH/bh));size.min=1;
 size.value=100*positions[active][2]/(layout[active]?.[2]||180);picker.value=active;
 $('#undoRoom').disabled=!undo.length;$('#again').disabled=!redo.length;
 $('#posX').value=positions[active][0];$('#posY').value=positions[active][1];
 $('#percent').textContent=Math.round(size.value)+'%';
 $('#targetLabel').hidden=!extras[active]||active===shipId||active===vinylId||active===lampId;
 $('#shareRoom').textContent=t('yedek','backup');
 if(!drag?.changed&&!pinch?.changed)refreshList(order);
 dockTools();
 if(dirty){clearTimeout(saveTimer);saveTimer=setTimeout(queueSave,140)}
}
function remember(){redo=[];dirty=true;undo.push(snapshot());if(undo.length>80)undo.shift()}
const fold=document.createElement('button');
fold.type='button';fold.id='foldTools';fold.hidden=true;document.body.append(fold);
const quick=document.createElement('button');
quick.type='button';quick.id='quickSave';quick.hidden=true;quick.textContent=t('kaydet','save');
quick.onclick=()=>$('#saveRoom').click();fold.after(quick);
function dockTools(){document.body.classList.toggle('inspecting',editing&&!bar.hidden)}
window.addEventListener('resize',dockTools);
function toolsOpen(open){
 quick.hidden=open||!editing;
 bar.hidden=!open;dockTools();
 fold.textContent=open?t('gizle','hide'):t('araçlar','tools');
 fold.setAttribute('aria-expanded',String(open));
 fold.setAttribute('aria-controls','editor')
}
fold.onclick=()=>toolsOpen(bar.hidden);
function startEditor(){
 if(editing)return;
 pageOptions();editing=true;release();current=null;undo=[];redo=[];window.dispatchEvent(new Event('edit-record-stop'));
 for(const h of hoverTargets.values())h.clear();
 area.querySelectorAll('.drawer.open').forEach(b=>b.onclick());
 document.body.classList.add('editing');fold.hidden=box.hidden=false;toolsOpen(true);
 note.textContent=t('sürükle · iki parmakla boyutlandır','drag · pinch to resize');
 redraw()
}
function finish(){
 editing=false;stopGesture();document.body.classList.remove("inspecting");quick.hidden=fold.hidden=bar.hidden=box.hidden=true;document.body.classList.remove('editing');redraw();lighting()
}
picker.onchange=()=>{active=picker.value;redraw()};
function resizeFrom(base,factor,center){
 const [x,y,w,h,z]=base;
 factor=clamp(factor,Math.max(12/w,12/h),Math.min(stageW*3/w,stageH*3/h));
 const W=Math.round(w*factor),H=Math.round(h*factor);
 positions[active]=[limitAxis(Math.round(x+(center?(w-W)/2:0)),W,stageW),limitAxis(Math.round(y+(center?(h-H)/2:0)),H,stageH),W,H,z];redraw()
}
let sliding;
size.oninput=()=>{if(!sliding){remember();sliding=positions[active]}resizeFrom(sliding,size.value/100*(layout[active]?.[2]||180)/sliding[2],true)};
size.onchange=()=>sliding=null;
const fingers=new Map();
let pinch=null,prior=null;
function stopGesture(){
 if(dirty)queueSave();
 fingers.clear();pinch=null;drag=null;prior=null;
 document.body.classList.remove('room-drag')
}
function distance(){
 const [a,b]=fingers.values();
 return Math.hypot(a.x-b.x,a.y-b.y)
}
area.addEventListener('pointerdown',e=>{
 if(!editing||e.button!==0)return;
 const r=area.getBoundingClientRect(),x=(e.clientX-r.left)*stageW/r.width,y=(e.clientY-r.top)*stageH/r.height;
 const touch=e.pointerType==='touch';
 if(touch){
  if(fingers.size>=2)return;
  e.preventDefault();area.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(fingers.size===2){
   const [a,b]=fingers.values(),mx=((a.x+b.x)/2-r.left)*stageW/r.width,my=((a.y+b.y)/2-r.top)*stageH/r.height;
   const [l,t,w,h]=positions[prior]||positions[active];
   if(prior&&!drag?.changed&&mx>=l&&mx<=l+w&&my>=t&&my<=t+h)active=prior;
   pinch={base:positions[active].slice(),distance:Math.max(4,distance()),changed:!!drag?.changed};
   drag=null;redraw();return
  }
  prior=active
 }else if(!e.isPrimary||fingers.size)return;
 const corner=e.target===box.firstChild;
 if(!corner){
  const target=matchSpot(e.clientX,e.clientY);
  const found=target?(target.dataset.room||'desk'):Object.keys(positions).filter(id=>{if(removed.has(id))return false;const [a,b,w,h]=positions[id];return x>=a&&x<=a+w&&y>=b&&y<=b+h}).sort((a,b)=>positions[b][4]-positions[a][4])[0];
  if(!found)return;
  active=found;redraw()
 }
 e.preventDefault();area.setPointerCapture(e.pointerId);
 drag={base:positions[active],px:e.clientX,py:e.clientY,unit:stageW/r.width,corner,id:e.pointerId}
});
area.addEventListener('pointermove',e=>{
 if(!editing)return;
 if(fingers.has(e.pointerId)){
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pinch){
   const d=distance();
   if(!pinch.changed){if(Math.abs(d-pinch.distance)<2)return;remember();pinch.changed=true}
   document.body.classList.add('room-drag');
   resizeFrom(pinch.base,d/pinch.distance,true);return
  }
 }
 if(!drag||drag.id!==e.pointerId)return;
 const [x,y,w,h,z]=drag.base,dx=(e.clientX-drag.px)*drag.unit,dy=(e.clientY-drag.py)*drag.unit;
 if(!drag.changed){if(Math.abs(dx)+Math.abs(dy)<1)return;remember();drag.changed=true;document.body.classList.add('room-drag')}
 if(drag.corner)resizeFrom(drag.base,1+(w*dx+h*dy)/(w*w+h*h),false);
 else{positions[active]=[limitAxis(Math.round(x+dx),w,stageW),limitAxis(Math.round(y+dy),h,stageH),w,h,z];redraw()}
});
for(const type of ['pointerup','pointercancel','lostpointercapture'])area.addEventListener(type,e=>{
 if(!fingers.delete(e.pointerId)&&drag?.id!==e.pointerId)return;
 if(!fingers.size)stopGesture();
 else{pinch=null;drag=null;prior=active}
});
window.addEventListener('blur',stopGesture);
area.addEventListener('click',e=>{if(editing){e.preventDefault();e.stopImmediatePropagation()}},true);
$('#undoRoom').onclick=()=>{if(undo.length){redo.push(snapshot());restore(undo.pop())}};
$('#again').onclick=()=>{if(redo.length){undo.push(snapshot());restore(redo.pop())}};
$('#center').onclick=()=>{remember();let p=positions[active];p[0]=Math.round((stageW-p[2])/2);p[1]=Math.round((stageH-p[3])/2);redraw()};
for(const [i,id] of ['#posX','#posY'].entries())$(id).onchange=e=>{
 remember();const p=positions[active];p[i]=limitAxis(Math.round(+e.target.value),p[i+2],i?stageH:stageW);redraw()
};
$('#findLayer').oninput=()=>refreshList(layerOrder());

$('#cancelRoom').textContent=t('kapat','close');
$('#cancelRoom').onclick=()=>{queueSave();flush();finish()};
$('#saveRoom').onclick=async()=>{
 dirty=true;queueSave();
 if(!await flush()){toolsOpen(true);note.textContent=t('kaydedilemedi · tekrar dene','save failed · retry');return}
 if(location.hash.startsWith('#room='))history.replaceState(null,'',location.pathname+location.search);
 finish()
};
$('#shareRoom').onclick=async()=>{
 if(Object.keys(extras).length){
  const a=document.createElement('a');a.download='oda.json';a.href=URL.createObjectURL(new Blob([encodeRoom()],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);note.textContent=t('fotoğraflı düzen dosya olarak indirildi','room with photos exported');return
 }
 const link=location.origin+location.pathname+'?v=room60#room='+encodeURIComponent(encodeRoom());
 try{await navigator.clipboard.writeText(link);note.textContent=t('bağlantı kopyalandı','link copied')}catch{prompt(t('bağlantı','link'),link)}
};
document.addEventListener('keydown',e=>{
 if(!editing)return;
 if(modal.open)return;
 if(e.key==='Escape')$('#cancelRoom').click();
 if(e.target.matches('input,select,textarea'))return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();$(e.shiftKey?'#again':'#undoRoom').click();return}
 const step=e.shiftKey?10:1,d={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]}[e.key];
 if(!d)return;e.preventDefault();remember();
 const p=positions[active];p[0]=limitAxis(p[0]+d[0],p[2],stageW);p[1]=limitAxis(p[1]+d[1],p[3],stageH);redraw()
});
for(const [sel,idx,max] of [['#rw',2,stageW],['#rh',3,stageH]]){
 $(sel).onchange=e=>{
  remember();const p=positions[active],v=clamp(Math.round(+e.target.value||p[idx]),12,max*3);
  p[idx-2]=limitAxis(Math.round(p[idx-2]+(p[idx]-v)/2),v,max);p[idx]=v;redraw()
 }
}
dest.onchange=async()=>{
 const id=active;if(!extras[id])return;
 let link=dest.value;
 if(link==='new'){
  link=await createPage();
  if(!link||!editing||!extras[id]){redraw();return}
 }
 remember();extras[id]={...extras[id],link};redraw()
};
$('#removePhoto').onclick=()=>{
 if(extras[active]&&!confirm(t('Bu görsel silinsin mi?','Delete image?')))return;
 remember();
 if(extras[active]){delete positions[active];delete extras[active];active=ids.find(id=>!removed.has(id))||'6'}
 else if(removed.has(active))removed.delete(active);
 else removed.add(active);
 redraw()
};
$('#addPhoto').onclick=()=>pickFile.click();
pickFile.onchange=async()=>{
 const file=pickFile.files[0];pickFile.value='';if(!file)return;
 try{
  const im=await createImageBitmap(file);if(!editing){im.close();return}
  const c=document.createElement('canvas'),s=Math.min(1,1440/Math.max(im.width,im.height));
  c.width=Math.max(1,Math.round(im.width*s));c.height=Math.max(1,Math.round(im.height*s));
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);im.close();
  const src=c.toDataURL('image/webp',.9);
  remember();active='pic'+Date.now();extras[active]={src,link:''};
  const w=clamp(Math.round(220*c.width/c.height),12,220),h=clamp(Math.round(w*c.height/c.width),12,220);
  positions[active]=[Math.round((stageW-w)/2),Math.round((stageH-h)/2),w,h,Math.max(...Object.values(positions).map(p=>p[4]))+4];redraw();
  note.textContent=t('fotoğraf eklendi · bağlantı listesinden sayfa seç','photo added · choose a destination')
 }catch{note.textContent=t('fotoğraf açılamadı','could not load photo')}
};
return startEditor

}

})();