(()=>{
 const $=s=>document.querySelector(s),kind=document.body.dataset.kind,badge=$('#roomAdmin'),toggle=badge.firstElementChild;
 const mq=matchMedia('(max-aspect-ratio: 1/1)');
 const names=kind==='dante'?{main:'dante',lamp:t('bitki','plant'),cup:'tv',desk:t('kitaplık','bookcase')}:{main:{letterboxd:'tv',goodreads:t('kitap','book'),spotify:t('radyo','radio'),projeler:t('bilgisayar','computer'),atlas:t('defter','journal'),oda:t('küre','globe')}[kind],lamp:kind==='letterboxd'?t('bitki','plant'):t('lamba','lamp'),cup:kind==='atlas'?t('çay','tea'):kind==='spotify'?t('çerçeve','frame'):t('fincan','cup'),desk:document.body.classList.contains('case-view')?t('raf','shelf'):t('masa','desk')};
 const nodes=()=>kind==='dante'?{main:$('#dante img[alt=dante]'),lamp:$('#dante .leafProp'),cup:$('#dante .tvProp'),desk:$('#dante canvas')}:({main:$('#scene')||$('#planet'),lamp:$('.propA'),cup:$('.propB'),desk:$('.wood')});
 const panel=document.createElement('div'),veil=document.createElement('div'),outline=document.createElement('div');
 panel.id='layoutPanel';veil.id='dragArea';outline.id='selectionRect';veil.append(outline);
 document.body.append(veil,panel);panel.hidden=veil.hidden=true;
 const create=(tag,label)=>{const el=document.createElement(tag);el.textContent=label;panel.append(el);return el};
 const btn=(label,fn)=>{const el=create('button',label);el.onclick=fn;return el};
 const picker=create('select','');picker.setAttribute('aria-label',t('eşya','object'));
 for(const [id,label] of Object.entries(names))picker.add(new Option(label,id));
 const minus=btn('−',()=>scale(-5)),slider=create('input','');slider.type='range';slider.min=15;slider.max=275;slider.setAttribute('aria-label',t('ölçek','scale'));
 const plus=btn('+',()=>scale(5)),readout=create('output','');
 const coords=create('div','');coords.className='sceneCoords';
 const inputs=['x','y'].map(axis=>{
  const label=document.createElement('label'),input=document.createElement('input');
  label.textContent=axis.toUpperCase()+' %';input.type='number';input.step='.1';input.min=-120;input.max=120;
  input.onchange=()=>{remember();row(picker.value)[axis]=clamp(Number(input.value),-120,120);draw()};
  label.append(input);coords.append(label);return input
 });
 const past=[],future=[];
 function remember(){past.push(clone(layout));if(past.length>60)past.shift();future.length=0}
 function travel(from,to){if(!from.length)return;to.push(clone(layout));layout=from.pop();draw()}
 const undo=btn(t('geri al','undo'),()=>travel(past,future)),redo=btn(t('yinele','redo'),()=>travel(future,past));
 const reset=btn(t('sıfırla','reset'),()=>{remember();delete layout[picker.value];draw()});
 const save=btn(t('kaydet','save'),persist),cancel=btn(t('vazgeç','cancel'),close);
 const status=create('small','');status.setAttribute('role','status');
 let key,layout={},original={},drag=null,loaded=false,version=0,busy=false;
 const clone=v=>JSON.parse(JSON.stringify(v)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function row(id){return layout[id]??={x:0,y:0,s:100}}
 function draw(){
  const items=nodes();
  for(const [id,n] of Object.entries(items)){
   picker.querySelector('[value="'+id+'"]').disabled=!n;
   if(!n)continue;
   const {x=0,y=0,s=100}=layout[id]||{};
   n.style.translate=x+'vw '+y+'svh';n.style.scale=s/100;
   n.style.transformOrigin=id==='main'&&kind==='projeler'?'50% 96%':'center'
  }
  if(kind==='dante'&&items.main){const img=items.main,hit=$('#dante button');hit.style.translate=img.style.translate;hit.style.scale=img.style.scale;hit.style.transformOrigin='61% 45%'}
  if(panel.hidden)return;
  const n=items[picker.value];if(!n)return;
  const r=n.getBoundingClientRect();Object.assign(outline.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
  undo.disabled=!past.length;redo.disabled=!future.length;
  inputs.forEach((input,i)=>{if(input!==document.activeElement)input.value=+Number(row(picker.value)[i?'y':'x']||0).toFixed(2)});
  slider.value=row(picker.value).s;readout.textContent=slider.value+'%'
 }
 async function read(){
  const ticket=++version;key='media-scene-'+(kind==='atlas'?'journal92':kind)+(mq.matches?'-mobile':'-desktop');loaded=false;
  try{
   const data=await roomAdmin.read(key);if(ticket!==version)return;
   original=data[key]?.items||{};layout=clone(original);loaded=true;draw();status.textContent=''
  }catch{status.textContent=t('yüklenemedi · yeniden aç','load failed · reopen')}
 }
 function scale(amount){remember();const v=row(picker.value);v.s=clamp(v.s+amount,15,275);draw()}
 function close(){if(busy)return;drag=null;panel.hidden=veil.hidden=true;layout=clone(original);draw()}
 async function persist(){
  if(!roomAdmin.active||busy||!loaded)return;
  const id=key,snapshot=clone(layout);busy=true;save.disabled=true;status.textContent='…';
  try{
   await roomAdmin.save({[id]:{items:snapshot}});
   if(key===id){original=snapshot;status.textContent='';busy=false;close()}
  }catch{status.textContent=t('kaydedilemedi','save failed')}
  finally{busy=false;save.disabled=false}
 }
 toggle.textContent=t('düzen','layout');toggle.setAttribute('aria-label',t('sahneyi düzenle','edit scene'));
 toggle.onclick=async()=>{
  if(!roomAdmin.active||busy)return;
  if(!panel.hidden){close();return}
  past.length=future.length=0;panel.hidden=veil.hidden=false;picker.value='main';if(!loaded)await read();draw()
 };
 picker.onchange=draw;slider.onpointerdown=remember;slider.onkeydown=remember;slider.oninput=()=>{row(picker.value).s=Number(slider.value);draw()};
 veil.onpointerdown=e=>{
  if(!loaded||busy||e.button!==0)return;
  const items=nodes(),inside=n=>{if(!n)return false;const r=n.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom};
  if(!inside(items[picker.value]))picker.value=['main','lamp','cup'].find(id=>inside(items[id]))||picker.value;
  remember();const o=row(picker.value);drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:o.x,b:o.y};veil.setPointerCapture(e.pointerId);draw()
 };
 veil.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const o=row(picker.value);
  o.x=clamp(+(drag.a+(e.clientX-drag.x)*100/innerWidth).toFixed(2),-120,120);
  o.y=clamp(+(drag.b+(e.clientY-drag.y)*100/innerHeight).toFixed(2),-120,120);draw()
 };
 veil.onpointerup=veil.onpointercancel=veil.onlostpointercapture=()=>drag=null;
 veil.onwheel=e=>{e.preventDefault();scale(e.deltaY<0?3:-3)};
 window.addEventListener('keydown',e=>{
  if(panel.hidden)return;
  if(e.key==='Escape')return close();
  if(inputs.includes(e.target)||e.target===slider||e.target===picker)return;
  const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(!dir)return;
  remember();const o=row(picker.value);e.preventDefault();o.x+=100*dir[0]/innerWidth;o.y+=100*dir[1]/innerHeight;draw()
 });
 window.addEventListener('resize',draw);window.addEventListener('scene-items',draw);
 document.addEventListener('load',e=>{if(e.target.tagName==='IMG')draw()},true);
 window.addEventListener('close-layout',close);
 window.addEventListener('room-admin-change',()=>{if(!roomAdmin.active)close()});
 mq.addEventListener('change',()=>{close();read()});Promise.allSettled([read(),window.sceneAssets]).then(()=>requestAnimationFrame(()=>{draw();document.documentElement.classList.remove('waitScene');document.querySelector('#dante')?.style.removeProperty('opacity')}))
})();