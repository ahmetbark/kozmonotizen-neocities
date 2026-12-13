const get=s=>document.querySelector(s),content=get('#content');
const pages={harita:t('harita','map'),defter:t('defter','notebook'),merak:t('merak kabinesi','cabinet of curiosities'),ziyaret:t('ziyaretçi defteri','guestbook')};
const home='/?v=journey1&lang='+document.documentElement.lang;
get('#return').href=home;get('#return').textContent=t('← odaya dön','← back to the study');
const key=location.hash.slice(1),page=Object.hasOwn(pages,key)?key:'merak';
get('#lang').href='?v=journey1&lang='+t('en','tr')+'#'+page;
get('h1').textContent=pages[page];document.title=pages[page]+' · kozmonotizen';
for(const id of Object.keys(pages))if(id!==page){const a=document.createElement('a');a.href='#'+id;a.textContent=pages[id];get('nav').append(a)}
window.addEventListener('hashchange',()=>location.reload());
const cabinet=[
 [t('sibernetik','cybernetics'),'cybersyn · chile','https://cybersyn.lat/en/'],
 [t('sibernetik','cybernetics'),'the cybernetics society','https://cybsoc.org/'],
 [t('uzay','space'),'gennady golobokov','https://golobokov.su/gallery/'],
 [t('uzay','space'),'nasa · astronomy picture of the day','https://apod.nasa.gov/apod/archivepix.html'],
 [t('haritalar','maps'),'david rumsey · map collection','https://www.davidrumsey.com/'],
 [t('haritalar','maps'),'old maps online','https://www.oldmapsonline.org/'],
 [t('bilgisayar tarihi','computing history'),'computer history museum','https://www.computerhistory.org/timeline/'],
 [t('bilgisayar tarihi','computing history'),'internet archive · software','https://archive.org/details/softwarelibrary_msdos_games'],
 [t('kişisel siteler','personal sites'),'shpeck','https://shpeck.neocities.org/main2'],
 [t('kişisel siteler','personal sites'),'altalenae','https://altalenae.neocities.org/']
];
if(page==='merak'){
 let previous=-1;
 content.innerHTML='<article class="center"><button id="pick">'+t('rastgele bir çekmece aç','open a random drawer')+'</button><p aria-live="polite" id="find"></p></article>';
 function pick(){let i;do{i=Math.floor(Math.random()*cabinet.length)}while(i===previous);previous=i;get('#find').innerHTML='<a href="'+cabinet[i][2]+'">'+cabinet[i][1]+' ↗</a>'}
 get('#pick').onclick=pick;if(key==='merak-random')pick();
 for(const category of new Set(cabinet.map(x=>x[0]))){
 const d=document.createElement('details');d.innerHTML='<summary>'+category+'</summary>'+cabinet.filter(x=>x[0]===category).map(x=>'<p><a href="'+x[2]+'">'+x[1]+' ↗</a></p>').join('');content.append(d)}
}
if(page==='ziyaret'){
 content.innerHTML='<article class="center"><p>'+t('mesajlar neocities profil duvarında herkese açık. yazmak için neocities hesabınla giriş yap.','messages are public on the neocities profile wall. sign in to neocities to write.')+'</p><p><a href="https://neocities.org/site/kozmonotizen">'+t('mesajları oku veya imzala ↗','read or sign the wall ↗')+'</a></p></article>'
}
const local=t('yalnızca bu tarayıcıya kaydedilir.','saved in this browser only.');
function element(tag,text){const e=document.createElement(tag);e.textContent=text;return e}
async function dbAction(method,data){
 const db=await new Promise((resolve,reject)=>{const req=indexedDB.open('kozmonotizen-journal',1);
 req.onupgradeneeded=()=>req.result.createObjectStore('items',{autoIncrement:true,keyPath:'id'});
 req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});
 return new Promise((resolve,reject)=>{const tx=db.transaction('items','readwrite'),s=tx.objectStore('items'),r=method==='getAll'?s.getAll():s[method](data);
 tx.oncomplete=()=>{db.close();resolve(r.result)};tx.onabort=()=>reject(tx.error)})
}
const failure=t('tarayıcı kaydı kullanılamıyor.','browser storage unavailable.');
async function editor(map){
 const details=document.createElement('details');content.append(details);
 const label=map?t('yer ekle','add place'):t('yeni not','new note');
 details.innerHTML='<summary>'+label+'</summary><form><input name="title" required maxlength="100"><textarea name="body" rows="5"></textarea><input name="photo" type="file" accept="image/jpeg,image/webp,image/png"><button>'+t('kaydet','save')+'</button><output></output></form>';
 const form=details.querySelector('form'),fields=form.elements;
 fields.namedItem("title").placeholder=map?t('şehir, ülke','city, country'):t('başlık','title');
 fields.body.placeholder=t('not','note');fields.body.required=!map;
 fields.photo.setAttribute('aria-label',t('fotoğraf','photo'));
 let point;
 const status=form.querySelector('output');status.textContent=local;
 if(map)map.on('click',e=>{point=e.latlng;details.open=true;status.textContent=point.lat.toFixed(3)+', '+point.lng.toFixed(3)+' · '+local;if(window.tempPin)window.tempPin.remove();window.tempPin=L.marker(point).addTo(map)});
 const list=document.createElement('div');content.append(list);
 function display(item){
 const a=document.createElement('article');a.append(element('h2',item.title),element('p',item.body));
 if(item.photo){let img=document.createElement('img');img.src=URL.createObjectURL(item.photo);img.alt=item.title;a.append(img)}
 let marker;
 if(map){marker=L.marker(item.coords).addTo(map).bindPopup(a.cloneNode(true));const locate=element('button',t('haritada göster','show on map'));locate.onclick=()=>{map.setView(item.coords,10);marker.openPopup();get('#map').scrollIntoView()};a.prepend(locate)}
 const del=element('button',t('sil','delete'));del.onclick=async()=>{if(confirm(t('bu yerel kaydı sil?','delete this local entry?'))){await dbAction('delete',item.id);marker?.remove();a.remove()}};
 a.append(element('p',new Date(item.time).toLocaleDateString(document.documentElement.lang)),del);list.prepend(a)}
 form.onsubmit=async e=>{e.preventDefault();if(map&&!point){status.textContent=t('haritada bir yer seç','select a point on the map');return}
 const item={title:fields.namedItem("title").value,body:fields.body.value,photo:fields.photo.files[0],time:Date.now(),page,coords:point?[point.lat,point.lng]:null};
 try{item.id=await dbAction('add',item);display(item);form.reset();point=null;window.tempPin?.remove();status.textContent=local;details.open=false}catch{status.textContent=failure}};
 try{for(const item of await dbAction('getAll'))if(item.page===page)display(item)}catch{status.textContent=failure}
}
if(page==='defter'){
 content.innerHTML='<article><h2>13.12.2026 · '+t('oda','study')+'</h2><p>'+t('vermeer’in 1669 tarihli coğrafyacı tablosundaki pencere, her tıklamada farklı bir manzaraya açılıyor.','the window in vermeer’s 1669 painting the geographer opens onto a different landscape with each click.')+'</p><a href="https://sammlung.staedelmuseum.de/en/work/the-geographer">städel museum ↗</a></article>';
 editor(null)
}
if(page==='harita'){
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
}