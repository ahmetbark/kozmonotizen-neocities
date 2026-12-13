const all=document.querySelector('h1 button');
all.textContent=t('yaptıklarım','my work');
document.title=t('yaptıklarım','my work')+' · kozmonotizen';
const back=document.getElementById('back');
back.textContent=t('← odaya dön','← back to the study');
back.href='/?v=nav81&lang='+document.documentElement.lang;
const nav=document.querySelector('nav'), gallery=document.getElementById('gallery'),other=document.getElementById('other');
const query='?v=nav81&lang='+document.documentElement.lang;
other.href='begendiklerim.html'+query;other.textContent=t('← beğendiklerim','← favorites');
const types=[['boya',t('boya','painting')],['heykel',t('heykel','sculpture')],['muzik',t('müzik','music')],['fotograf',t('fotoğraf','photography')]];
nav.setAttribute('aria-label',t('kategoriler','categories'));
const panel=document.createElement('dialog');
panel.id='work-note';
panel.innerHTML='<form method="dialog"><button>×</button></form><i></i><p></p><a></a>';
panel.querySelector('button').setAttribute('aria-label',t('kapat','close'));
panel.onclick=e=>{if(e.target===panel)panel.close()};
document.body.append(panel);
// Placeholder sequence only. Real entries use ISO dates in date.
const previews={fotograf:["https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80","https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80","https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800&q=80"],"boya":["/images/geographer.jpg","/images/27992.jpg","/images/28560.jpg","/images/16568.jpg"],"heykel":["https://images.metmuseum.org/CRDImages/cl/web-large/DP345055.jpg","https://images.metmuseum.org/CRDImages/gr/web-large/DP337262.jpg","https://images.metmuseum.org/CRDImages/gr/web-large/DP345023.jpg","https://images.metmuseum.org/CRDImages/gr/web-large/DP333739.jpg"],"muzik":["https://images.metmuseum.org/CRDImages/mi/web-large/DP167848.jpg","https://images.metmuseum.org/CRDImages/mi/web-large/DP217184.jpg","https://images.metmuseum.org/CRDImages/mi/web-large/DP302551.jpg","https://images.metmuseum.org/CRDImages/mi/web-large/DP105130.jpg"]};
const works=['01','02','03','04'].flatMap(num=>types.map(([kind,label])=>({kind,label,num,date:null})));
works.sort((a,b)=>(b.date||'').localeCompare(a.date||''));
function render(){
 const key=types.find(([k])=>location.hash==='#'+k)?.[0]||'all';
 gallery.dataset.kind=key;gallery.replaceChildren();
 document.getElementById('lang').href='?v=nav81&lang='+t('en','tr')+(key==='all'?'':'#'+key);
 for(const b of [all,...nav.children])b.setAttribute('aria-pressed',String(b.dataset.key===key));
 for(const {kind,label,num} of works){
 if(key!=='all'&&kind!==key)continue;
 const f=document.createElement('figure');
 f.dataset.type=kind;
 const img=document.createElement('img');
 img.src=previews[kind][Number(num)-1];img.alt=label+' / '+num;
 img.onerror=()=>{img.onerror=null;img.src=kind==='fotograf'?img.src.split('?')[0]:img.src.replace('web-large','web-additional')};
 f.append(img);
 f.setAttribute('aria-label',label+' '+num);
 f.tabIndex=0;f.setAttribute('role','button');f.setAttribute('aria-haspopup','dialog');
 f.onclick=()=>{
 const title=label+' / '+num;
 panel.setAttribute('aria-label',title);panel.querySelector('i').textContent=title;
 panel.querySelector('p').textContent=t('geçici görsel. bu çalışma bana ait değil.','placeholder image. this is not my work.');
 const a=panel.querySelector('a');a.href=img.src;a.target='_blank';a.rel='noopener';a.textContent=t('görseli aç ↗','open image ↗');
 panel.showModal()
 };
 f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f.click()}};
 gallery.append(f)
 }
}
all.dataset.key='all';
all.onclick=()=>{if(location.hash){history.replaceState(null,'',location.pathname+location.search);render()}};
for(const [key,label] of types){const b=document.createElement('button');b.textContent=label;b.dataset.key=key;b.setAttribute('aria-controls','gallery');b.onclick=()=>{history.replaceState(null,"","#"+key);render()};nav.append(b)}
window.addEventListener('hashchange',render);render();