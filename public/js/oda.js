const get=s=>document.querySelector(s),content=get('#content');
get('#return').href='/?v=frame88&lang='+document.documentElement.lang;
get('#return').textContent=t('← ana sayfa','← home');
get('#lang').href='?v=frame88&lang='+t('en','tr');
document.body.classList.add('journey');
 document.title=(get('h1').textContent=t('gezdiğim yerler','my travels'))+' · kozmonotizen';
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
 content.innerHTML='<div class="scroll-map"><svg aria-hidden="true" viewBox="21 14 1358 972" preserveAspectRatio="none"><defs><filter id="gold" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="discrete" tableValues=".04 .15 .28 .42 .57 .72 .86 .98"/><feFuncG type="discrete" tableValues=".04 .15 .28 .42 .57 .72 .86 .98"/><feFuncB type="discrete" tableValues=".04 .15 .28 .42 .57 .72 .86 .98"/></feComponentTransfer></filter></defs><image href="/images/atlas-frame.webp" width="994" height="1398" transform="translate(0 994) rotate(-90)" filter="url(#gold)"/></svg><div id="map"></div></div><button id="reset">'+t('tümünü göster','show all')+'</button><div class="credit"><a href="https://www.naturalearthdata.com/">Natural Earth</a> · <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen Terrain · NOAA · USGS · Copernicus EU-DEM</a></div>';
 const leaflet=document.createElement('script');leaflet.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
 leaflet.onerror=()=>get('#map').textContent=places.map(p=>p[2]).join(' · ');
 leaflet.onload=()=>{
 const map=L.map('map',{zoomSnap:.1,minZoom:1,maxZoom:12,attributionControl:false,worldCopyJump:true});
 const bounds=L.latLngBounds(places.map(([lat,lng])=>[lat,lng]));
 let overview=true;
 function fit(){overview=true;map.fitBounds(bounds,{padding:[Math.max(43,map.getSize().x*.16),Math.max(42,map.getSize().y*.18)],animate:false})}
 fit();
 const base=map.createPane('fallback');base.style.zIndex=150;
 if(typeof atlasShapes!=='undefined')L.geoJSON(atlasShapes,{pane:'fallback',interactive:false,stroke:false,fillColor:'#dcc09d',fillOpacity:1}).addTo(map);
 const Relief=L.GridLayer.extend({
 createTile({x,y,z},done){
 const tile=document.createElement('canvas');tile.width=tile.height=256;
 const ctx=tile.getContext('2d'),img=new Image();
 img.crossOrigin='anonymous';
 img.onerror=()=>done(new Error('terrain unavailable'),tile);
 img.onload=()=>{
 try{
 ctx.drawImage(img,0,0,256,256);
 const pixels=ctx.getImageData(0,0,256,256),p=pixels.data,h=new Float32Array(65536);
 for(let i=0;i<h.length;i++)h[i]=p[4*i]*256+p[4*i+1]+p[4*i+2]/256-32768;
 const strength=0.0035*Math.pow(2,(z-6)*.63);
 for(let i=0;i<h.length;i++){
 const u=i%256,v=i>>8,a=h[i],sea=a<0;
 const dx=h[u===255?i:i+1]-h[u===0?i:i-1],dy=h[v===255?i:i+256]-h[v===0?i:i-256];
 const k=strength*(sea?.6:1),slope=Math.hypot(dx,dy)*k;
 const light=(.66+.57*dx*k+.49*dy*k)/Math.sqrt(1+slope*slope);
 const shade=(light-.66)*(sea?56:94);
 const d=sea?Math.min(1,Math.sqrt(-a/3500)):Math.min(1,Math.sqrt(a/3600));
 p[4*i]=(sea?102-57*d:244-54*d)+shade;
 p[4*i+1]=(sea?136-77*d:225-75*d)+shade;
 p[4*i+2]=(sea?145-78*d:198-85*d)+shade;
 p[4*i+3]=255;
 }
 ctx.putImageData(pixels,0,0);done(null,tile)
 }catch(err){ctx.clearRect(0,0,256,256);done(err,tile)}
 };
 img.src='https://s3.amazonaws.com/elevation-tiles-prod/terrarium/'+z+'/'+x+'/'+y+'.png';
 return tile
 }});
 new Relief({maxZoom:12,keepBuffer:1,updateWhenIdle:true}).addTo(map);
 const pins=places.map(([lat,lng,name,side])=>{
 const point=[lat,lng];
 const pin=L.circleMarker(point,{radius:5,weight:1.4,color:'#ffe3a3',fillColor:'#8e140e',fillOpacity:1}).addTo(map);
 pin.bindTooltip(name,{permanent:true,direction:innerWidth<640&&side==='right'?'top':side,opacity:1,offset:side==='bottom'?[0,8]:side==='top'?[0,-4]:[0,0]});
 const zoom=()=>{overview=false;map.setView(point,Math.max(9,map.getZoom()))};
 pin.on('click',zoom).on('mouseover',()=>pin.setRadius(9)).on('mouseout',()=>pin.setRadius(5));
 const el=pin.getElement();el.setAttribute('tabindex','0');el.setAttribute('role','button');el.setAttribute('aria-label',name);
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoom()}};
 return pin
 });
 function declutter(){
 const boxes=[];
 for(const pin of pins){
 const label=pin.getTooltip().getElement();if(!label)continue;
 const b=label.getBoundingClientRect(),hit=map.getZoom()>6&&boxes.some(a=>a.left<b.right+3&&a.right>b.left-3&&a.top<b.bottom&&a.bottom>b.top);
 label.style.visibility=hit?'hidden':'visible';if(!hit)boxes.push(b)
 }}
 map.on('moveend zoomend',declutter);map.on('dragstart',()=>overview=false);
 map.on('resize',()=>{if(overview)fit()});
 document.fonts.ready.then(declutter);
 get('#reset').onclick=fit
 };document.head.append(leaflet)
