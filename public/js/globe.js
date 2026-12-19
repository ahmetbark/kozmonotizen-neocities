(()=>{
const places=[
 [41.0082,28.9784,t('istanbul','istanbul'),'top'],
 [44.8125,20.4612,t('belgrad','belgrade'),'right'],
 [39.9334,32.8597,'ankara','bottom'],
 [39.7477,37.0179,'sivas','bottom'],
 [40.9175,38.3927,'giresun','top'],
 [37.0344,27.4305,'bodrum','left'],
 [35.1264,33.4299,t('kıbrıs','cyprus'),'bottom'],
 [36.8969,30.7133,'antalya','top']
 ];
 const root=document.querySelector('#content');
 root.innerHTML='<div id="planet"><div class="brass"></div><canvas tabindex="0" role="img"></canvas><div class="foot"></div></div><div id="towns"></div><div class="credit"><a href="https://www.naturalearthdata.com/">Natural Earth</a> · <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen Terrain · NOAA · USGS · Copernicus EU-DEM</a></div>';
 const globe=root.querySelector('canvas'),ctx=globe.getContext('2d'),towns=root.querySelector('#towns'),rad=Math.PI/180;
 globe.setAttribute('aria-label',t('döndürmek için sürükle veya yön tuşlarını kullan','drag or use the arrow keys to rotate'));
 const surface=document.createElement('canvas'),W=surface.width=2048,H=surface.height=1024,brush=surface.getContext('2d',{willReadFrequently:true});
 brush.fillStyle='#385965';brush.fillRect(0,0,W,H);brush.fillStyle='#e6cba2';brush.strokeStyle='#745739';brush.lineWidth=1;
 for(const polygon of worldLand){
  brush.beginPath();
  for(const ring of polygon){ring.forEach(([x,y],i)=>brush[i?'lineTo':'moveTo']((x+180)*W/360,(90-y)*H/180));brush.closePath()}
  brush.fill('evenodd');brush.stroke()
 }
 let pixels=brush.getImageData(0,0,W,H).data,lon=28*rad,lat=33*rad,zoom=1,active=-1,drag=null,queue=0;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const render=()=>{if(!queue)queue=requestAnimationFrame(paint)};
 function paint(){
  queue=0;
  const N=drag?340:Math.min(850,Math.max(420,Math.round(globe.clientWidth*devicePixelRatio)));
  if(globe.width!==N)globe.width=globe.height=N;
  const half=N/2,frame=ctx.createImageData(N,N),out=frame.data,cs=Math.cos(lat),sn=Math.sin(lat);
  for(let j=0;j<N;j++){
   const v=(half-j)/half,y=v/zoom,span=Math.sqrt(1-v*v);
   for(let i=Math.ceil(half*(1-span));i<half*(1+span);i++){
    const u=(i-half)/half,x=u/zoom,z=Math.sqrt(Math.max(0,1-x*x-y*y));
    const a=lon+Math.atan2(x,z*cs-y*sn),b=Math.asin(clamp(y*cs+z*sn,-1,1));
    const m=((a/(2*Math.PI)+1.5)*W|0)&(W-1),n=clamp((.5-b/Math.PI)*H|0,0,H-1),off=(n*W+m)*4,dst=(j*N+i)*4;
    const edge=Math.sqrt(Math.max(0,1-u*u-v*v));
    const lines=(Math.abs(a/rad/15-Math.round(a/rad/15))<.003/zoom||Math.abs(b/rad/15-Math.round(b/rad/15))<.003/zoom)?.83:1;
    const light=(.62+.43*edge-.16*u+.13*v)*lines;
    for(let k=0;k<3;k++)out[dst+k]=Math.round((pixels[off+k]*light+((i+j)%2)*5)/7)*7;
    out[dst+3]=255
   }
  }
  ctx.putImageData(frame,0,0);
  const dots=[];
  places.forEach(([p,q,name],i)=>{
   const b=p*rad,a=q*rad-lon;
   if(Math.sin(b)*sn+Math.cos(b)*cs*Math.cos(a)<=0)return;
   const x=Math.cos(b)*Math.sin(a)*zoom,y=(Math.sin(b)*cs-Math.cos(b)*sn*Math.cos(a))*zoom;
   if(x*x+y*y>.99)return;
   const px=half*(1+x),py=half*(1-y);dots.push([px,py,i]);
   ctx.beginPath();ctx.arc(px,py,N*(active===i?.014:.006),0,2*Math.PI);
   ctx.fillStyle=active===i?'#ffbc51':'#9a2017';ctx.fill();ctx.lineWidth=N*.002;ctx.strokeStyle='#fcecc6';ctx.stroke();
  });
  globe.dots=dots;
  const selected=dots.find(p=>p[2]===active);
  if(selected){ctx.textAlign='center';ctx.font='bold '+N*.04+'px Georgia';ctx.lineWidth=5;ctx.strokeStyle='#ffe2b6';ctx.fillStyle='#4b1910';const label=places[active][2];ctx.strokeText(label,selected[0],selected[1]-N*.06);ctx.fillText(label,selected[0],selected[1]-N*.06)}
 }
 function focus(i){
  active=i;lat=(i<0?33:places[i][0])*rad;lon=(i<0?28:places[i][1])*rad;zoom=i<0?1:5;
  towns.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i+1)));render()
 }
 [t('dünya','world'),...places.map(p=>p[2])].forEach((name,j)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>focus(j-1);towns.append(b)});
 globe.onpointerdown=e=>{if(!e.isPrimary)return;globe.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,lat,lon,id:e.pointerId}};
 globe.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const k=3/globe.getBoundingClientRect().width/zoom;
  lon=drag.lon-(e.clientX-drag.x)*k;lat=clamp(drag.lat+(e.clientY-drag.y)*k,-1.55,1.55);render()
 };
 globe.onpointerup=e=>{
  if(!drag)return;
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5){
   const r=globe.getBoundingClientRect(),x=(e.clientX-r.left)*globe.width/r.width,y=(e.clientY-r.top)*globe.height/r.height;
   const dist=p=>Math.hypot(x-p[0],y-p[1]),pt=globe.dots?.sort((a,b)=>dist(a)-dist(b))[0];
   if(pt&&dist(pt)<globe.width*.04)focus(pt[2])
  }
  drag=null;render()
 };
 globe.onlostpointercapture=globe.onpointercancel=()=>{drag=null;render()};
 globe.onwheel=e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.002),1,8);render()};
 globe.onkeydown=e=>{if(e.key==='Home')return focus(-1);if(!e.key.startsWith('Arrow'))return;e.preventDefault();lon+=.12*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));lat=clamp(lat+.12*((e.key==='ArrowUp')-(e.key==='ArrowDown')),-1.55,1.55);render()};
 window.addEventListener('resize',render);focus(-1);
 // Same Terrarium elevation and relief palette as the earlier paper map.
 const tile=document.createElement('canvas');tile.width=tile.height=256;
 const tc=tile.getContext('2d',{willReadFrequently:true});
 for(let ty=0;ty<4;ty++)for(let tx=0;tx<4;tx++){
  const img=new Image();img.crossOrigin='anonymous';
  img.onload=()=>{
   tc.drawImage(img,0,0);
   const p=tc.getImageData(0,0,256,256).data,h=new Float32Array(65536);
   for(let i=0;i<h.length;i++)h[i]=p[i*4]*256+p[i*4+1]+p[i*4+2]/256-32768;
   for(let row=0;row<H;row++){
    const phi=Math.PI*(.5-row/H);if(Math.abs(phi)>1.484)continue;
    const v=Math.floor(512-512*Math.asinh(Math.tan(phi))/Math.PI)-ty*256;if(v<0||v>=256)continue;
    for(let x=0;x<512;x++){
     const u=x>>1,i=256*v+u,a=h[i],sea=a<0;
     const dx=h[u===255?i:i+1]-h[u===0?i:i-1],dy=h[v===255?i:i+256]-h[v===0?i:i-256],k=sea?.00025:.00065;
     const shade=((.66+.57*dx*k+.49*dy*k)/Math.sqrt(1+(dx*dx+dy*dy)*k*k)-.66)*(sea?56:94);
     const d=Math.min(1,Math.sqrt(sea?-a/3500:a/3600)),idx=4*(row*W+512*tx+x);
     pixels[idx]=(sea?102-57*d:244-54*d)+shade;pixels[idx+1]=(sea?136-77*d:225-75*d)+shade;pixels[idx+2]=(sea?145-78*d:198-85*d)+shade
    }
   }
   render()
  };
  img.src='https://s3.amazonaws.com/elevation-tiles-prod/terrarium/2/'+tx+'/'+ty+'.png'
 }
})();