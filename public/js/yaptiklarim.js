const all=document.querySelector('h1 button');
all.textContent=t('yaptıklarım','my work');
document.title=t('yaptıklarım','my work')+' · kozmonotizen';
const back=document.getElementById('back');
back.textContent=t('← odaya dön','← back to the study');
back.href='/?v=room03&lang='+document.documentElement.lang;
const nav=document.querySelector('nav'), gallery=document.getElementById('gallery'),other=document.getElementById('other');
const query='?v=room03&lang='+document.documentElement.lang;
other.href='begendiklerim.html'+query;other.textContent=t('← beğendiklerim','← favorites');
const types=[['boya',t('boya','painting')],['heykel',t('heykel','sculpture')],['muzik',t('müzik','music')]];
nav.setAttribute('aria-label',t('kategoriler','categories'));
const panel=document.createElement('dialog');
panel.id='work-note';
panel.innerHTML='<form method="dialog"><button>×</button></form><i></i><p></p><a></a>';
panel.querySelector('button').setAttribute('aria-label',t('kapat','close'));
panel.onclick=e=>{if(e.target===panel)panel.close()};
document.body.append(panel);
// Placeholder sequence only. Real entries use ISO dates in date.
const works=['01','02','03','04'].flatMap(num=>types.map(([kind,label])=>({kind,label,num,date:null})));
works.sort((a,b)=>(b.date||'').localeCompare(a.date||''));
function render(){
 const key=types.find(([k])=>location.hash==='#'+k)?.[0]||'all';
 gallery.dataset.kind=key;gallery.replaceChildren();
 document.getElementById('lang').href='?v=work04&lang='+t('en','tr')+(key==='all'?'':'#'+key);
 for(const b of [all,...nav.children])b.setAttribute('aria-pressed',String(b.dataset.key===key));
 for(const {kind,label,num} of works){
 if(key!=='all'&&kind!==key)continue;
 const f=document.createElement('figure');
 f.dataset.type=kind;
 f.textContent=label+' / '+num;
 f.setAttribute('aria-label',label+' '+num);
 f.tabIndex=0;f.setAttribute('role','button');f.setAttribute('aria-haspopup','dialog');
 f.onclick=()=>{
 const title=label+' / '+num;
 panel.setAttribute('aria-label',title);panel.querySelector('i').textContent=title;
 panel.querySelector('p').textContent=t('bu çalışma henüz yayımlanmadı.','this work has not been published yet.');
 const a=panel.querySelector('a');a.href=other.href;a.textContent=t('beğendiklerime göz at ↗','browse favorites ↗');
 panel.showModal()
 };
 f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f.click()}};
 gallery.append(f)
 }
}
all.dataset.key='all';
all.onclick=()=>{if(location.hash){history.pushState(null,'',location.pathname+location.search);render()}};
for(const [key,label] of types){const b=document.createElement('button');b.textContent=label;b.dataset.key=key;b.setAttribute('aria-controls','gallery');b.onclick=()=>{location.hash=key};nav.append(b)}
window.addEventListener('hashchange',render);render();