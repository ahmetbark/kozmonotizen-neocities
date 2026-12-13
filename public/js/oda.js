const get=s=>document.querySelector(s),content=get('#content');
get('#return').href='/?v=nav81&lang='+document.documentElement.lang;
get('#return').textContent=t('← ana sayfa','← home');
get('#lang').href='?v=nav81&lang='+t('en','tr');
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
 content.innerHTML='<div id="map"></div><button id="reset">'+t('tümünü göster','show all')+'</button>';
 const leaflet=document.createElement('script');leaflet.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
 leaflet.onerror=()=>get('#map').textContent=places.map(p=>p[2]).join(' · ');
 leaflet.onload=()=>{
 const map=L.map('map',{zoomSnap:.1,minZoom:2,maxZoom:12,attributionControl:false,worldCopyJump:true});
 L.control.attribution({prefix:false}).addTo(map).addAttribution('<a href="https://goto.arcgisonline.com/maps/World_Shaded_Relief">Esri, USGS</a> · <a href="https://commons.wikimedia.org/wiki/File:Oldpapertexture01.jpg">Smartscrutiny</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>');
 const bounds=L.latLngBounds(places.map(([lat,lng])=>[lat,lng]));
 let overview=true;
 function fit(){overview=true;map.fitBounds(bounds,{padding:[Math.min(60,innerWidth*.09),55],animate:false})}
 fit();
 L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}',{maxNativeZoom:12,maxZoom:12}).addTo(map);
 const pins=places.map(([lat,lng,name,side])=>{
 const point=[lat,lng];
 const pin=L.circleMarker(point,{radius:6,weight:2,color:'#ffe3a3',fillColor:'#8e140e',fillOpacity:1}).addTo(map);
 pin.bindTooltip(name,{permanent:true,direction:side,opacity:1,offset:side==='bottom'?[0,4]:side==='top'?[0,-4]:[0,0]});
 const zoom=()=>{overview=false;map.setView(point,Math.max(9,map.getZoom()))};
 pin.on('click',zoom).on('mouseover',()=>pin.setRadius(9)).on('mouseout',()=>pin.setRadius(6));
 const el=pin.getElement();el.setAttribute('tabindex','0');el.setAttribute('role','button');el.setAttribute('aria-label',name);
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoom()}};
 return pin
 });
 function declutter(){
 const boxes=[];
 for(const pin of pins){
 const label=pin.getTooltip().getElement();if(!label)continue;
 const b=label.getBoundingClientRect(),hit=boxes.some(a=>a.left<b.right+3&&a.right>b.left-3&&a.top<b.bottom&&a.bottom>b.top);
 label.style.visibility=hit?'hidden':'visible';if(!hit)boxes.push(b)
 }}
 map.on('moveend zoomend',declutter);map.on('dragstart',()=>overview=false);
 map.on('resize',()=>{if(overview)fit()});
 document.fonts.ready.then(declutter);
 get('#reset').onclick=fit
 };document.head.append(leaflet)
