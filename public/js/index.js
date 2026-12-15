
const $=s=>document.querySelector(s),modal=$('dialog'),area=$('section');
$('#lang').href='?v=ready18&lang='+t('en','tr');
$('form button').setAttribute('aria-label',t('kapat','close'));

const query='?v=ready18&lang='+document.documentElement.lang;
function show(title,html){
 $('article').innerHTML='<h1>'+title+'</h1>'+html;
 modal.setAttribute('aria-label',title);modal.showModal()
}
modal.onclick=e=>{if(e.target===modal)modal.close()};
const places=[
 [t('yaptıklarım','my work'),'/sanat/yaptiklarim.html'+query],
 [t('projeler','projects'),'/projeler.html'+query],
 [t('bilgisel','knowledge'),'/atlas.html'+query],
 [t('beğendiklerim','favorites'),'/sanat/begendiklerim.html'+query,'studio/gagarin.webp'],
 [t('harita','map'),'/oda.html'+query,'studio/brass-earth.webp'],
 ['goodreads','https://www.goodreads.com/user/show/171101400-kozmonotizen','shelf/books.webp'],
 ['letterboxd','https://letterboxd.com/kozmonotizen/','shelf/tv.webp'],
 ['spotify','https://open.spotify.com/user/21vmivdyyzsuog7dige5e6p4y','shelf/vinyl.webp'],
];
const sitemap=$('#sitemap'),hoverTargets=new Map();
sitemap.onclick=()=>{
 show('sitemap','<div id="directory"></div>');
 for(const [name,target] of places){
 const a=document.createElement('a');a.href=target;a.textContent=name;$('#directory').append(a)
 }
};
places.forEach(([name,target,img],i)=>{
 const b=document.createElement('button');b.className='n'+i;b.setAttribute('aria-label',name);
 b.innerHTML='<i></i><span>'+name+'</span>';
 if(img)mount(b.firstChild,img,i===4);
 (i>=5?$('.shelf'):area).append(b);
 const clear=()=>b.classList.remove('lit'),showLight=()=>b.classList.add('lit');
 hoverTargets.set(b,{showLight,clear,name,button:b});
 b.onpointerenter=e=>{if(e.pointerType!=='touch')showLight()};
 b.onpointerleave=clear;b.onfocus=showLight;b.onblur=clear;
 b.onclick=()=>{clear();location.assign(target)}
});
const finger=$('#finger');
let contact=null,lit=null;
function point(touch){
 const x=touch.clientX,y=touch.clientY;
 finger.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-100%)';
 const next=hoverTargets.get(document.elementFromPoint(x,y)?.closest('button'));
 if(next!==lit){lit?.clear();lit=next;lit?.showLight();finger.firstChild.textContent=lit?.name||""}
 const label=finger.firstChild,edge=label.offsetWidth/2+6;
 label.style.left=(28+Math.max(edge,Math.min(innerWidth-edge,x))-x)+"px";
 label.style.bottom=y<84?"-78px":"100%";
}
function release(){
 if(!contact)return;
 finger.firstChild.textContent='';finger.classList.remove('visible');lit?.clear();lit=null;contact=null;
}
document.addEventListener('touchstart',e=>{
 if(e.touches.length!==1||modal.open){release();return}
 const t=e.touches[0];
 if(t.clientX<22||t.clientX>innerWidth-22){release();return}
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
 if(!contact.drag||!e.cancelable){release();return}
 if(e.cancelable)e.preventDefault();
 const end=e.changedTouches[0];
 const button=document.elementFromPoint(end.clientX,end.clientY)?.closest('button');
 const hit=hoverTargets.get(button);
 release();
 hit?.button.click()
},{passive:false});
document.addEventListener('touchcancel',release);
window.addEventListener('blur',release);
function resetStudy(){
 release();
 if(modal.open)modal.close();
 
 for(const hit of hoverTargets.values())hit.clear();
}
window.addEventListener('pagehide',resetStudy);
window.addEventListener('pageshow',resetStudy);
function mount(parent,src,cut){
 const img=new Image();
 img.alt='';img.draggable=false;
 img.onload=()=>{
 if(!cut){parent.append(img);renderPrint(img,img);return}
 const c=document.createElement('canvas'),ctx=c.getContext('2d');
 const w=c.width=img.naturalWidth,h=c.height=img.naturalHeight;
 ctx.drawImage(img,0,0);
 const data=ctx.getImageData(0,0,w,h),p=data.data;
 let x0=w,x1=0,y0=h,y1=0;
 for(let i=0;i<w*h;i++){
 const a=i*4,lo=Math.min(p[a],p[a+1],p[a+2]),hi=Math.max(p[a],p[a+1],p[a+2]);
 if(lo>238&&hi-lo<14)p[a+3]=Math.min(255,Math.max(0,(252-lo)*18));
 if(p[a+3]>100){const x=i%w,y=Math.floor(i/w);x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1)}
 }
 if(src.includes('desk')||src.includes('earth')){
 const alpha=p.slice();
 for(let i=w+1;i<w*h-w-1;i++){
 const a=i*4+3;
 p[a]=Math.min(alpha[a],alpha[a-4],alpha[a+4],alpha[a-w*4],alpha[a+w*4])
 }
 }
 const out=document.createElement('canvas');out.width=x1-x0+1;out.height=y1-y0+1;
 out.getContext('2d').putImageData(data,-x0,-y0);parent.prepend(out);renderPrint(out,out);
 };
 img.src='/images/'+src;
}

// Quantize at a common scale so smaller shelf objects keep the same grain as the room.
function renderPrint(source,target,variable){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 const box=target.getBoundingClientRect(),scale=960/area.getBoundingClientRect().width;
 if(!box.width||!Number.isFinite(scale))return;
 const w=canvas.width=Math.max(1,Math.round(box.width*scale)),h=canvas.height=Math.max(1,Math.round(box.height*scale));
 ctx.imageSmoothingQuality='high';ctx.drawImage(source,0,0,w,h);
 const pixels=ctx.getImageData(0,0,w,h),d=pixels.data;
 const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const k=(y*w+x)*4;
  if(!d[k+3])continue;
  const l=.2126*d[k]+.7152*d[k+1]+.0722*d[k+2];
  const mid=4*l*(255-l)/65025,shadow=Math.max(0,1-l/100);
  const offset=(bayer[(y%4)*4+x%4]+.5)/16;
  for(let ch=0;ch<3;ch++){
   const tone=l+(d[k+ch]-l)*.92+mid*(ch===0?13:ch===1?10:6)+shadow*(ch===0?1:ch===1?5:9);
   d[k+ch]=17*Math.floor(tone/17+offset);
  }
 }
 ctx.putImageData(pixels,0,0);
 if(target.tagName==='CANVAS'){target.replaceWith(canvas);return}
 canvas.toBlob(blob=>{
  if(!blob)return;
  const url=URL.createObjectURL(blob);
  if(variable)area.style.setProperty(variable,'url("'+url+'")');
  if(target.tagName==='IMG'){target.onload=null;target.src=url}
 });
}
for(const [node,key] of [[$('.room'),'--room'],[$('.shelf>img'),null]]){
 const apply=()=>renderPrint(node,node,key);
 if(node.naturalWidth)apply();else node.addEventListener('load',apply,{once:true});
}
const gilt=new Image();
gilt.onload=()=>renderPrint(gilt,$('.n3 i'),'--gilt');
gilt.src='/images/studio/gilt.webp';
