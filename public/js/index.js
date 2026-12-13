// johannes vermeer, the geographer (1669), public domain. https://commons.wikimedia.org/wiki/File:Jan_Vermeer_-_The_Geographer.JPG
const rooms=[
['pencere',4,17,19,53,'https://en.wikipedia.org/wiki/Special:Random'],
['kitaplık',38,10,17,18,'<p><a href="https://www.goodreads.com/user/show/171101400-kozmonotizen">goodreads</a></p><p><a href="https://letterboxd.com/kozmonotizen/">letterboxd</a></p>'],
['coğrafyacı',34,31,19,34,'<p>ben ahmet. Burası internetteki çalışma odam.</p><p>kitaplıkta okuduklarım ve izlediklerim, masada projelerim var. pencere ingilizce vikipedi’de rastgele bir maddeye açılıyor.</p>'],
['projeler',23,70,36,22,'<p><a href="https://wanderrealm.vercel.app/">wanderrealm</a> · fotoğrafla şehir keşfi</p>'],
['sanat',76,15,20,34,'<p><a href="/sanat/begendiklerim.html?lang='+document.documentElement.lang+'">beğendiklerim</a></p><p><a href="/sanat/yaptiklarim.html?lang='+document.documentElement.lang+'">yaptıklarım</a></p>'],
];
const $=s=>document.querySelector(s),area=$('section'),modal=$('dialog');
if(en){
 document.title='kozmonotizen • study';
 area.setAttribute('aria-label','study');
 area.querySelector('img').alt='johannes vermeer, the geographer, 1669';
 $('nav').setAttribute('aria-label','categories');
 $('dialog button').textContent='close ×';
 $('#hint').textContent='show objects';
 const names=['window','bookshelf','geographer','projects','art'];
 rooms[2][5]='<p>i’m ahmet. this is my study on the web.</p><p>the bookshelf holds my reading and film diaries. my projects are on the desk. the window opens a random article on english wikipedia.</p>';
 const words=[['fotoğrafla şehir keşfi','explore cities through photography'],['beğendiklerim','favorites'],['yaptıklarım','my work'],['coğrafyacı','the geographer'],['Tablonun renkli aslı','Original painting in color'],['kamu malı','public domain'],['Oda fikri','Room inspired by'],[' sitesinden esinlendi','']];
 rooms.forEach((r,i)=>{r[0]=names[i];for(const [a,b] of words)r[5]=r[5].replace(a,b)});
 document.querySelectorAll('[data-room]').forEach(b=>b.textContent=names[b.dataset.room]);
}
rooms[1][5]='<p>'+t('okuduklarım ve izlediklerim','my reading and film diaries')+'</p>'+rooms[1][5];
rooms[4][5]='<p>'+t('seçtiğim eserler ve kendi çalışmalarım','selected art and my own work')+'</p>'+rooms[4][5];
rooms[2][5]+='<p><a href="/sanat/yaptiklarim.html?lang='+document.documentElement.lang+'">'+t('yaptıklarım','my work')+' ↗</a></p>';
function openRoom(i){if(i===0){location.assign(rooms[i][5]);return}$('article').innerHTML='<h1>'+rooms[i][0]+'</h1>'+rooms[i][5];modal.setAttribute('aria-label',rooms[i][0]);modal.showModal()}
const glow=area.querySelector('img').cloneNode(false);
glow.id='glow';glow.alt='';area.append(glow);
function light(b){
 const r=b.getBoundingClientRect(),g=glow.getBoundingClientRect();
 glow.style.maskImage='radial-gradient(ellipse '+r.width*.78+'px '+r.height*.78+'px at '+(r.left-g.left+r.width/2)+'px '+(r.top-g.top+r.height/2)+'px, black 28%,transparent 100%)';
 glow.classList.add('lit')
}
function dim(){glow.classList.remove('lit')}
function wire(el,b,i){
 el.onpointerenter=el.onfocus=()=>light(b);
 el.onpointerleave=el.onblur=dim;
 el.onclick=()=>{dim();openRoom(i)}
}
rooms.forEach(([name,x,y,w,h],i)=>{
 const b=document.createElement('button');b.style.cssText='--x:'+x+'%;--y:'+y+'%;--w:'+w+'%;--h:'+h+'%';
 b.innerHTML='<span>'+name+'</span>';area.append(b);wire(b,b,i);const link=document.querySelector('[data-room="'+i+'"]');if(link)wire(link,b,i)
});
$('#hint').onclick=function(){let on=area.classList.toggle('show');this.setAttribute('aria-pressed',on);this.textContent=on?t('nesneleri gizle','hide objects'):t('nesneleri göster','show objects')};
modal.onclick=e=>{if(e.target===modal)modal.close()};
function clock(){$('time').textContent=new Date().toISOString().slice(11,19)+' utc'}
clock();setInterval(clock,1000)