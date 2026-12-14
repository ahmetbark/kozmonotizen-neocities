const all=document.querySelector('h1 button');
all.textContent=t('yaptıklarım','my work');
document.title=t('yaptıklarım','my work')+' · kozmonotizen';
const back=document.getElementById('back');
back.textContent=t('← odaya dön','← back to the study');
back.href='/?v=nav81&lang='+document.documentElement.lang;
const nav=document.querySelector('nav'), gallery=document.getElementById('gallery'),other=document.getElementById('other');
const query='?v=nav81&lang='+document.documentElement.lang;
other.href='begendiklerim.html'+query;other.textContent=t('← beğendiklerim','← favorites');
const types=[['boya',t('boya','painting')],['heykel',t('heykel','sculpture')],['muzik',t('müzik','music')],['fotograf',t('fotoğraf','photography')]];
nav.setAttribute('aria-label',t('kategoriler','categories'));
const panel=document.createElement('dialog');
panel.id='inspect';
panel.setAttribute('aria-labelledby','piece-title');
panel.innerHTML=`<button class="dismiss" aria-label="${t('kapat','close')}">×</button>
<div class="stage" tabindex="0" aria-label="${t('sürükle veya yön tuşlarıyla döndür','drag or use arrow keys to rotate')}">
<div class="object"><div class="front"><img draggable="false" alt=""></div><div class="reverse"><strong></strong><em></em></div><div class="spine"></div><div class="edge"></div><div class="upper"></div><div class="lower"></div></div></div>
<div class="details"><h2 id="piece-title"></h2><div class="author"></div><p></p>
<button class="reset">${t('ön yüze dön','reset view')}</button> · <a target="_blank" rel="noopener">${t('görseli aç','open image')} ↗</a></div>`;
document.body.append(panel);
const find=s=>panel.querySelector(s),stage=find('.stage'),obj=find('.object'),cover=find('img');
let current,drag,x=0,y=0,ratio=1,depth=.04;
function turn(){
 obj.style.transform='rotateX('+x+'deg) rotateY('+y+'deg)';
 obj.style.setProperty('--shine',Math.min(.24,Math.abs(Math.sin(y*Math.PI/180))*.23)+'');
 obj.style.setProperty('--angle',(110+x/3+y/4)+'deg')
}
function size(){
 if(!panel.open)return;
 const w=Math.min(stage.clientWidth*.78,stage.clientHeight*.86*ratio,780),h=w/ratio,d=Math.max(3,Math.min(w,h)*depth);
 obj.style.width=w+'px';obj.style.height=h+'px';
 obj.style.setProperty('--d',d+'px');
 obj.style.setProperty('--z',d/2+'px');
 obj.style.setProperty('--spine',Math.min(d*.52,h/18)+'px');
 stage.style.perspective=Math.max(w,h)*2.7+'px'
}
new ResizeObserver(size).observe(stage);
function home(){x=0;y=0;turn()}
find('.reset').onclick=home;
find('.dismiss').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel)panel.close()};
panel.onclose=()=>{
 drag=null;current?.setAttribute('aria-expanded','false');
 current?.focus({preventScroll:true})
};
stage.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 stage.setPointerCapture(e.pointerId);
 drag={id:e.pointerId,left:e.clientX,top:e.clientY,x,y};
 obj.getAnimations().forEach(a=>a.cancel())
};
stage.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return;
 y=drag.y+(e.clientX-drag.left)*270/Math.min(610,stage.clientWidth);
 x=drag.x-(e.clientY-drag.top)*220/stage.clientHeight;
 turn()
};
stage.onlostpointercapture=stage.onpointercancel=()=>{drag=null};
stage.ondblclick=home;
panel.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;
 e.preventDefault();
 obj.getAnimations().forEach(a=>a.cancel());if(e.key==='Home')return home();
 y+=e.key==='ArrowLeft'?-15:e.key==='ArrowRight'?15:0;
 x+=e.key==='ArrowUp'?15:e.key==='ArrowDown'?-15:0;
 turn()
};
const audio=document.createElement('audio'),pick=document.createElement('button'),file=document.createElement('input');
audio.controls=true;audio.preload='metadata';file.type='file';file.accept='audio/*';file.hidden=true;
pick.className='pick';pick.textContent=t('ses dosyası seç','choose audio file');
find('.details').insertBefore(audio,find('.reset'));find('.details').append(pick,file);
pick.onclick=()=>file.click();
audio.onplaying=()=>obj.classList.add('playing');
audio.onpause=audio.onwaiting=audio.onended=()=>obj.classList.remove('playing');
audio.onerror=()=>{if(audio.hasAttribute('src')) find('p').textContent=t('ses açılamadı','audio unavailable')};
function stopAudio(){
 audio.pause();obj.classList.remove('playing');audio.removeAttribute('src');audio.load();
}
panel.addEventListener('close',stopAudio);
const localTracks=new Map();
file.onchange=()=>{
 const track=file.files[0];file.value='';
 if(!track||!panel.open)return;
 const slot=current.dataset.slot;
 stopAudio();
 if(localTracks.has(slot))URL.revokeObjectURL(localTracks.get(slot).url);
 const entry={title:track.name.replace(/\.[^.]+$/,''),url:URL.createObjectURL(track)};
 localTracks.set(slot,entry);
 current.setAttribute('aria-label',entry.title);
 setTrack(entry,true);
};
function setTrack(track,local){
 audio.hidden=!track;
 find('p').textContent=local?t('yalnızca bu sekmede','only in this tab'):track?'':t('seçtiğin dosya yalnızca bu sekmede çalar','selected files play only in this tab');
 if(track?.demo){
 find('p').innerHTML=t('örnek parça','sample track')+' · <a href="https://incompetech.com/music/royalty-free/" target="_blank" rel="noopener">Kevin MacLeod</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>';
 }
 if(track){pick.textContent=t('yerel dosya seç','choose local file');find('#piece-title').textContent=track.title;audio.src=track.url}
}
function inspect(link,img,category,title,author){
 current=link;link.setAttribute('aria-expanded','true');
 find('#piece-title').textContent=find('strong').textContent=title;
 find('.author').textContent=find('em').textContent=author;
 find('p').textContent=t('geçici görsel. bu çalışma bana ait değil.','placeholder image. this is not my work.');find('.details > a').href=img.src;
 const music=category==='muzik';
 pick.hidden=!music;pick.textContent=t('ses dosyası seç','choose audio file');find('.details > a').hidden=music;audio.hidden=true;
 if(music){
 const local=localTracks.get(link.dataset.slot);
 setTrack(local||published[Number(link.dataset.slot)-1],!!local);
 }
 const kind=music?'record':category==='boya'?'canvas':'photo';
 obj.dataset.kind=kind;depth={record:.003,book:.14,film:.085,photo:.014,canvas:.05}[kind];
 find('.spine').textContent=depth>.08?title:'';
 ratio=music?1:img.naturalWidth/img.naturalHeight||1;
 cover.onload=()=>{ratio=music?1:cover.naturalWidth/cover.naturalHeight;size()};
 cover.src=img.src;cover.alt=title;
 home();panel.showModal();size();stage.focus({preventScroll:true});
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
 obj.animate([{transform:'translateY(5%) rotateX(-10deg) rotateY(-34deg) scale(.72)'},{transform:'rotateX(0deg) rotateY(0deg) scale(1)'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'})
}

// Placeholder sequence only. Real entries use ISO dates in date.
const previews={fotograf:["https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80","https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80","https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800&q=80"],"boya":["/images/geographer.jpg","/images/27992.jpg","/images/28560.jpg","/images/16568.jpg"],"heykel":["https://images.metmuseum.org/CRDImages/cl/web-large/DP345055.jpg","https://images.metmuseum.org/CRDImages/gr/web-large/DP337262.jpg","https://images.metmuseum.org/CRDImages/gr/web-large/DP345023.jpg","https://images.metmuseum.org/CRDImages/gr/web-large/DP333739.jpg"],"muzik":Array(4).fill('/images/red-vinyl.webp')};
const works=['01','02','03','04'].flatMap(num=>types.map(([kind,label])=>({kind,label,num,date:null})));
works.sort((a,b)=>(b.date||'').localeCompare(a.date||''));
const demos=['Darkest Child','Dreams Become Real','Long Note One','Lightless Dawn'].map(title=>({title,demo:true,url:'https://incompetech.com/music/royalty-free/mp3-royaltyfree/'+encodeURIComponent(title)+'.mp3'}));
let published=demos.slice();
function render(){
 const key=types.find(([k])=>location.hash==='#'+k)?.[0]||'all';
 gallery.dataset.kind=key;gallery.replaceChildren();
 document.getElementById('lang').href='?v=nav81&lang='+t('en','tr')+(key==='all'?'':'#'+key);
 for(const b of [all,...nav.children])b.setAttribute('aria-pressed',String(b.dataset.key===key));
 for(const {kind,label,num} of works){
 if(key!=='all'&&kind!==key)continue;
 const f=document.createElement('figure');
 f.dataset.type=kind;f.dataset.slot=num;
 const img=document.createElement('img');
 img.src=kind==='muzik'?'/images/red-vinyl.webp':previews[kind][Number(num)-1];img.alt=label+' / '+num;
 img.onerror=()=>{img.onerror=null;img.src=kind==='fotograf'?img.src.split('?')[0]:img.src.replace('web-large','web-additional')};
 f.append(img);
 f.setAttribute('aria-label',(kind==='muzik'&&(localTracks.get(num)||published[Number(num)-1])?.title)||label+' '+num);
 f.tabIndex=0;f.setAttribute('role','button');f.setAttribute('aria-haspopup','dialog');
 f.setAttribute('aria-expanded','false');
 f.onclick=()=>inspect(f,img,kind,img.alt,'');
 f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f.click()}};
 gallery.append(f)
 }
}
all.dataset.key='all';
all.onclick=()=>{if(location.hash){history.replaceState(null,'',location.pathname+location.search);render()}};
for(const [key,label] of types){const b=document.createElement('button');b.textContent=label;b.dataset.key=key;b.setAttribute('aria-controls','gallery');b.onclick=()=>{history.replaceState(null,"","#"+key);render()};nav.append(b)}
window.addEventListener('hashchange',render);render();
fetch('https://api.github.com/repos/ahmetbark/kozmonotizen-neocities/contents/music?ref=main')
.then(r=>r.ok?r.json():[]).then(files=>{
 published=files.filter(f=>f.type==='file'&&/\.(mp3|wav|m4a|oga|ogg|flac|aac|opus|webm)$/i.test(f.name)&&f.download_url)
 .sort((a,b)=>a.name.localeCompare(b.name,'tr',{numeric:true}))
 .map(f=>({title:f.name.replace(/\.[^.]+$/,''),url:f.download_url}));
 published=published.concat(demos.slice(published.length));
 for(let i=4;i<published.length;i++)works.push({kind:'muzik',label:types[2][1],num:String(i+1).padStart(2,'0')});
 if(published.length){
 if(panel.open)panel.addEventListener('close',render,{once:true});else render();
 }
}).catch(()=>{});
