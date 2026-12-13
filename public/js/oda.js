const get=s=>document.querySelector(s),content=get('#content');
const pages={harita:t('harita','map'),defter:t('defter','notebook'),merak:t('merak kabinesi','cabinet of curiosities'),ziyaret:t('ziyaretçi defteri','guestbook')};
const home='/?v=atlas1&lang='+document.documentElement.lang;
get('#return').href=home;get('#return').textContent=t('← odaya dön','← back to the study');
const key=location.hash.slice(1),page=Object.hasOwn(pages,key)?key:'merak';
get('#lang').href='?v=atlas1&lang='+t('en','tr')+'#'+page;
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
 content.innerHTML='<div id="map"></div><p id="places"></p><p class="center">'+t('gezi notu için haritada bir nokta seç.','choose a spot on the map for a travel note.')+'</p>';
 const leaflet=document.createElement('script');leaflet.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
 leaflet.onerror=()=>get('#map').textContent=t('harita yüklenemedi','map unavailable');
 leaflet.onload=()=>{
 const map=L.map('map',{minZoom:2}).setView([42.3,34],5);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
 const sites=[
 [[42.7358,25.3934],t('buzluca anıtı','buzludzha monument'),'https://i.pinimg.com/736x/34/b9/8d/34b98d3ed05fd75bbdd9dff8cd12bd15.jpg'],
 [[41.685,44.8278],t('tiflis tören sarayı','palace of rituals, tbilisi'),'https://i.pinimg.com/736x/6d/37/96/6d3796b5ba24a7dfc83c44bd6a4aad7a.jpg']
 ];
 map.fitBounds(sites.map(x=>x[0]),{padding:[38,38]});
 for(const [coords,name,img] of sites){
 const marker=L.marker(coords,{title:name}).addTo(map).bindPopup('<a href="/sanat/begendiklerim.html?v=atlas1&lang='+document.documentElement.lang+'"><img width="140" height="140" src="'+img+'" alt="">'+name+'</a>');
 const b=element('button',name);b.onclick=()=>{map.setView(coords,10);marker.openPopup()};get('#places').append(b)}
 editor(map)
 };document.head.append(leaflet)
}
