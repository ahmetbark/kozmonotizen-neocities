// Purring cat, Mysid, public domain. https://commons.wikimedia.org/wiki/File:Purring_cat.oga
(async()=>{
 const box=document.getElementById('dante');
 box.style.cssText='position:fixed;left:50%;top:calc(48dvh + min(22vw,22dvh));transform:translate(-50%,-50%);width:min(88vw,88dvh);margin:0;text-align:center;color:#f4dbba';
 box.style.opacity=0;setTimeout(()=>box.style.removeProperty('opacity'),4500);box.innerHTML=`<div style="position:relative;aspect-ratio:238/137;isolation:isolate">
 <div style="position:absolute;inset:0;pointer-events:none;filter:drop-shadow(4px 6px 5px #19080788)">
 <canvas width="1190" height="3370" style="position:absolute;left:0;top:-364.6%;clip-path:inset(0 1% .32% 3.35%);width:100%;height:auto;max-height:none;filter:url(#roomTones)"></canvas>
 <img alt="dante" draggable="false" style="position:absolute;left:3.78%;top:-57%;width:92.44%;height:120.44%;max-height:none;filter:url(#roomTones) saturate(.32) brightness(1.58) contrast(.94) sepia(.32) hue-rotate(11deg) drop-shadow(0 2px 1px #270e05ad) drop-shadow(2px 5px 4px #19070466)">
 </div>
 <button disabled type="button" style="position:absolute;inset:-20% 14% 69% 12%;padding:0;background:none;border:0;touch-action:none;cursor:grab;user-select:none;-webkit-touch-callout:none"></button>
 </div><p style="font-size:1.15rem"></p>`;
 box.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><filter id="roomTones" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage id="thresholds" x="0" y="0" width="4" height="4" preserveAspectRatio="none" result="matrix"/><feTile in="matrix" result="grid"/><feColorMatrix in="SourceGraphic" type="saturate" values="1.18" result="photo"/><feComposite in="photo" in2="grid" operator="arithmetic" k2="1" k3=".20" k4="-.1"/><feComponentTransfer><feFuncR type="discrete" tableValues=".055 .22 .39 .56 .73 .91 1"/><feFuncG type="discrete" tableValues=".035 .17 .33 .50 .68 .84 .965"/><feFuncB type="discrete" tableValues=".09 .18 .30 .46 .61 .78 .885"/></feComponentTransfer><feComposite in2="SourceAlpha" operator="in"/></filter></defs></svg>`);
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


 const cat=box.querySelector('button'),hint=box.querySelector('p');
 const shelf=new Image(),ctx=box.querySelector('canvas').getContext('2d');
 shelf.onload=()=>{
  const S=shelf.width/300;
  for(let i=0;i<1190;i++){
   const x=i/1190,y=12+2*x;
   ctx.drawImage(shelf,(90+134*x)*S,y*S,Math.max(1,134*S/1190),(287-26*x-y)*S,i,0,1,3370)
  }
 };
 shelf.src='/images/room/shelves-41.avif';
 const sound=new Audio('data:audio/mpeg;base64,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');
 let last=-Infinity,down=null,x=0,y=0,voice=null;
 const context=window.AudioContext?new AudioContext():null;
 const decode=url=>fetch(url).then(r=>r.arrayBuffer()).then(data=>context.decodeAudioData(data)).catch(()=>null);
 const recording=context&&decode('https://upload.wikimedia.org/wikipedia/commons/d/db/Purring_cat.oga');
 const backup=context&&decode(sound.src);
 let full=null;
 if(recording)recording.then(buffer=>{full=buffer});
 async function playPurr(){
  if(voice||!context)return;
  const source=context.createBufferSource();
  voice=source;
  try{
   await context.resume();
   const take=full,buffer=take||await backup;
   if(voice!==source)return;
   if(!buffer){voice=null;return}
   source.buffer=buffer;
   source.playbackRate.value=.9;
   const bass=context.createBiquadFilter(),soft=context.createBiquadFilter(),gain=context.createGain();
   bass.type='lowshelf';bass.frequency.value=190;bass.gain.value=5;
   soft.type='lowpass';soft.frequency.value=680;soft.Q.value=.55;
   source.connect(bass).connect(soft).connect(gain).connect(context.destination);
   const t=context.currentTime;
   gain.gain.setValueAtTime(0,t);
   gain.gain.linearRampToValueAtTime(.48,t+.095);
   gain.gain.setValueAtTime(.48,t+.73);
   gain.gain.linearRampToValueAtTime(0,t+1);
   source.onended=()=>{source.disconnect();if(voice===source)voice=null};
   source.start(t,take?4.2:0);source.stop(t+1)
  }catch{if(voice===source)voice=null}
 }
 function stop(){
  const old=voice;voice=null;
  if(old?.buffer)old.stop()
 }

 window.addEventListener('pagehide',stop);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 function pet(px,py){
  const now=performance.now();
  if(now-last<380)return;
  last=now;x=px;y=py;
  if(!sound.muted){
   playPurr();

  }
  const rect=cat.parentElement.getBoundingClientRect();
  {
   const n=document.createElement('span');
   n.setAttribute('aria-hidden','true');n.textContent='purrr';
   n.style.cssText='position:absolute;pointer-events:none;user-select:none;text-shadow:1px 2px 3px #210909;font:italic bold clamp(19px,3vw,32px) Georgia;color:'+'#ffebc7';
   n.style.left=px-rect.left+(-18)+'px';n.style.top=py-rect.top-36+'px';
   cat.parentElement.append(n);
   const rise=matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.min(rect.height*.55,180);
   n.animate([{opacity:1},{opacity:0,transform:'translate('+18+'px,-'+rise+'px)'}],{duration:1350,delay:0,easing:'ease-out',fill:'forwards'}).onfinish=()=>n.remove()
  }
 }
 cat.setAttribute('aria-label',t('dante’yi sev','pet dante'));
 cat.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;down=e.pointerId;cat.setPointerCapture(down);pet(e.clientX,e.clientY)};
 cat.onlostpointercapture=cat.onpointercancel=cat.onpointerup=()=>{down=null};
 cat.onpointermove=e=>{
  if(e.pointerId!==down||Math.hypot(e.clientX-x,e.clientY-y)<7)return;
  const r=cat.getBoundingClientRect();
  if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)pet(e.clientX,e.clientY)
 };
 cat.onclick=e=>{if(!e.detail){const r=cat.getBoundingClientRect();pet(r.left+r.width*.64,r.top+r.height*.4)}};
 try{
  const img=box.querySelector('img');
  const room=await window.roomPhotos();
  img.src=room.photos.pic1797591061393.src;
  // Project the room's upper shelf into the same crop as the bookcase.
  const [sx,sy,sw,sh]=room.coords[9];
  function position(node,[x,y,w,h,z]){
   node.style.cssText='position:absolute;max-height:none;object-fit:fill;pointer-events:none;filter:url(#roomTones) drop-shadow(2px 3px 1px #19080780)';
   Object.assign(node.style,{left:(x-sx)*100/sw+'%',top:((y-sy)*67400/sh/137-364.6)+'%',width:w*100/sw+'%',height:h*67400/sh/137+'%',zIndex:String(z)});
   img.before(node)
  }
  const plant=room.photos.pic1797681103357;
  if(plant){
   const leaf=new Image();leaf.alt='';leaf.src=plant.src;leaf.className='leafProp';position(leaf,plant.rect)
  }
  if(!room.removed?.includes('9')){
   const screen=document.createElement('canvas'),w=screen.width=660,h=screen.height=558;
   screen.className='tvProp';position(screen,room.coords[6]);
   const sony=new Image();
   sony.onload=()=>{
    const img=sony,ctx=screen.getContext('2d'),mask=new Path2D();
    function cut(box,shapes=[],unit=300){
  const [l,t,r,b]=box;
  if(!shapes.length)mask.rect(0,0,w,h);
  for(const contour of shapes){
   contour.forEach(([a,b1],i)=>mask[i?'lineTo':'moveTo']((a-l)*w/(r-l),(b1-t)*h/(b-t)));mask.closePath()
  }
  ctx.clip(mask,'evenodd');
  ctx.drawImage(img,l*img.width/unit,t*img.height/unit,(r-l)*img.width/unit,(b-t)*img.height/unit,0,0,w,h)
 }

    cut([43,54,258,242],[[[44,63],[51,55],[255,55],[257,63],[255,223],[238,235],[221,241],[81,241],[52,225],[47,220]]]);
   };
   sony.src='/images/room/sony-39.avif'
  }
  await img.decode();await Promise.allSettled([shelf,...box.querySelectorAll("img")].map(i=>i.decode()));cat.disabled=false;
  document.body.dataset.kind='dante';
  const style=document.createElement('link');style.rel='stylesheet';style.href='/css/scene-editor.css?v=90';document.head.append(style);
  const editor=document.createElement('script');editor.src='/js/scene-editor.js?v=123';document.body.append(editor);
 }catch{box.style.removeProperty('opacity');hint.textContent=t('dante yüklenemedi','could not load dante')}
})();