const get=s=>document.querySelector(s),content=get('#content');
get('#return').href='/?v=atlas86&lang='+document.documentElement.lang;
get('#return').textContent=t('← ana sayfa','← home');
get('#lang').href='?v=atlas86&lang='+t('en','tr');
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
 content.innerHTML='<div class="scroll-map"><svg aria-hidden="true" viewBox="0 0 827 735" preserveAspectRatio="none"><defs><clipPath id="rim"><polygon points="32,76 35,51 45,34 53,33 60,41 76,43 81,23 89,29 95,17 116,27 148,34 339,40 550,36 622,27 652,16 661,38 692,36 703,27 713,38 719,61 718,99 710,119 701,122 690,110 667,105 656,144 659,209 653,214 659,232 653,247 656,287 654,340 659,373 646,431 652,469 657,482 653,609 657,694 665,705 696,702 706,718 711,754 706,781 696,790 663,783 651,805 608,797 416,790 202,795 75,804 68,795 53,800 39,805 27,795 23,767 25,731 37,707 70,717 75,709 90,709 89,671 99,644 89,625 91,599 84,553 92,475 85,403 96,395 110,357 84,324 80,273 93,239 86,208 94,200 86,188 86,143 77,105 59,110 49,118 39,106"/></clipPath><filter id="paper-alpha" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.84 0 0 0 0 0 .78 0 0 0 0 0 .68 0 0 0 0 0 1 0"/></filter></defs><image clip-path="url(#rim)" href="/images/scroll.webp" width="735" height="827" transform="translate(0 735) rotate(-90)" filter="url(#paper-alpha)"/></svg><div id="map"></div></div><button id="reset">'+t('tümünü göster','show all')+'</button><div class="credit"><a href="https://www.naturalearthdata.com/">Natural Earth</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a> · <a href="https://carto.com/attributions">© CARTO</a></div>';
 const leaflet=document.createElement('script');leaflet.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
 leaflet.onerror=()=>get('#map').textContent=places.map(p=>p[2]).join(' · ');
 leaflet.onload=()=>{
 const map=L.map('map',{zoomSnap:.1,minZoom:1,maxZoom:12,attributionControl:false,worldCopyJump:true});
 const bounds=L.latLngBounds(places.map(([lat,lng])=>[lat,lng]));
 let overview=true;
 function fit(){overview=true;map.fitBounds(bounds,{padding:[Math.max(43,map.getSize().x*.16),Math.max(42,map.getSize().y*.18)],animate:false})}
 fit();
 L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}.png',{subdomains:'abcd',maxZoom:12,opacity:.66}).addTo(map);
 if(typeof atlasShapes!=='undefined'){
 const renderer=L.canvas({padding:.25});
 const draw=(data,style)=>L.geoJSON(data,{renderer,interactive:false,smoothFactor:.18,lineJoin:'round',lineCap:'round',...style}).addTo(map);
 const land=draw(atlasShapes,{color:'#4e311e',weight:.72,opacity:.53,dashArray:'2 3',fill:true,fillColor:'#91592f',fillOpacity:.11});
 const wash=draw(shoreline,{color:'#613918',weight:4,opacity:.12});
 const edge=draw(shoreline,{color:'#452810',weight:1.15,opacity:.88});
 function ink(){
 const detail=map.getZoom()>8;
 land.setStyle({fillOpacity:detail?.02:.11,opacity:detail?.2:.53});
 wash.setStyle({opacity:detail?0:.12});
 edge.setStyle({opacity:detail?0:.88});
 }
 ink();map.on('zoomend',ink);
 }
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
