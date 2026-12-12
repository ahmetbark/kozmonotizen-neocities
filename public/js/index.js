const rooms=[
['pencere',4,17,19,53,'https://en.wikipedia.org/wiki/Special:Random'],
['kitaplık',38,10,17,18,'<p><a href="https://www.goodreads.com/user/show/171101400-kozmonotizen">Goodreads</a></p><p><a href="https://letterboxd.com/kozmonotizen/">Letterboxd</a></p>'],
['coğrafyacı',34,31,19,34,'<p>Ben Ahmet. Burası internetteki çalışma odam.</p><p>Kitaplıkta okuduklarım ve izlediklerim, masada projelerim var. Pencere İngilizce Vikipedi’de rastgele bir maddeye açılıyor.</p>'],
['Projeler',23,70,36,22,'<p><a href="https://wanderrealm.vercel.app/">Wanderrealm</a> · fotoğrafla şehir keşfi</p>'],
['Sanat',76,15,20,34,'<p><a href="/sanat/begendiklerim.html?lang='+document.documentElement.lang+'">Beğendiklerim</a></p><p><a href="/sanat/yaptiklarim.html?lang='+document.documentElement.lang+'">Yaptıklarım</a></p>'],
['künye',0,0,0,0,'<p>Johannes Vermeer, <i>Coğrafyacı</i>, 1669. Städel Museum, Frankfurt.</p><p><a href="https://commons.wikimedia.org/wiki/File:Jan_Vermeer_-_The_Geographer.JPG">Tablonun renkli aslı</a> · kamu malı</p><p>Oda fikri <a href="https://shpeck.neocities.org/main2">shpeck’s shack</a> sitesinden esinlendi.</p>']
];
const $=s=>document.querySelector(s),area=$('section'),modal=$('dialog');
if(en){
 document.title='kozmonotizen • study';
 area.setAttribute('aria-label','Study');
 area.querySelector('img').alt='Johannes Vermeer, The Geographer, 1669';
 $('nav').setAttribute('aria-label','Categories');
 $('dialog button').textContent='close ×';
 $('#credit').textContent='credits';
 $('#hint').textContent='show objects';
 const names=['window','bookshelf','geographer','Projects','Art','credits'];
 rooms[2][5]='<p>I’m Ahmet. This is my study on the web.</p><p>The bookshelf holds my reading and film diaries. My projects are on the desk. The window opens a random article on English Wikipedia.</p>';
 const words=[['fotoğrafla şehir keşfi','explore cities through photography'],['Beğendiklerim','Favorites'],['Yaptıklarım','My work'],['Coğrafyacı','The Geographer'],['Tablonun renkli aslı','Original painting in color'],['kamu malı','public domain'],['Oda fikri','Room inspired by'],[' sitesinden esinlendi','']];
 rooms.forEach((r,i)=>{r[0]=names[i];for(const [a,b] of words)r[5]=r[5].replace(a,b)});
 document.querySelectorAll('[data-room]').forEach(b=>b.textContent=names[b.dataset.room]);
}
function openRoom(i){if(i===0){location.assign(rooms[i][5]);return}$('article').innerHTML='<h1>'+rooms[i][0]+'</h1>'+rooms[i][5];modal.showModal()}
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
rooms.slice(0,5).forEach(([name,x,y,w,h],i)=>{
 const b=document.createElement('button');b.style.cssText='--x:'+x+'%;--y:'+y+'%;--w:'+w+'%;--h:'+h+'%';
 b.innerHTML='<span>'+name+'</span>';area.append(b);wire(b,b,i);const link=document.querySelector('[data-room="'+i+'"]');if(link)wire(link,b,i)
});
$('#hint').onclick=function(){let on=area.classList.toggle('show');this.setAttribute('aria-pressed',on);this.textContent=on?t('nesneleri gizle','hide objects'):t('nesneleri göster','show objects')};
$('#credit').onclick=()=>openRoom(5);
modal.onclick=e=>{if(e.target===modal)modal.close()};
function clock(){$('time').textContent=new Date().toISOString().slice(11,19)+' UTC'}
clock();setInterval(clock,1000)