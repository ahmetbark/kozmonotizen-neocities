document.querySelector('h1').textContent=t('yaptıklarım','my work');
document.title=t('yaptıklarım','my work')+' · kozmonotizen';
const back=document.getElementById('back');
back.textContent=t('← odaya dön','← back to the study');
back.href='/?lang='+document.documentElement.lang;
const nav=document.querySelector('nav'), gallery=document.getElementById('gallery'),other=document.getElementById('other');
const query='?lang='+document.documentElement.lang;
other.href='begendiklerim.html'+query;other.textContent=t('← beğendiklerim','← favorites');
const types=[['boya',t('boya','painting')],['heykel',t('heykel','sculpture')],['muzik',t('müzik','music')]];
nav.setAttribute('aria-label',t('kategoriler','categories'));
const panel=document.createElement('dialog');
panel.id='work-note';
panel.innerHTML='<form method="dialog"><button>×</button></form><i></i><p></p><a></a>';
panel.querySelector('button').setAttribute('aria-label',t('kapat','close'));
panel.onclick=e=>{if(e.target===panel)panel.close()};
document.body.append(panel);
function render(){
 const [key,label]=types.find(([k])=>location.hash==='#'+k)||types[0];
 gallery.dataset.kind=key;gallery.replaceChildren();
 document.getElementById('lang').href='?lang='+t('en','tr')+'#'+key;
 for(const b of nav.children)b.setAttribute('aria-pressed',String(b.dataset.key===key));
 for(const num of ['01','02','03','04']){
 const f=document.createElement('figure'),note=t('yakında','coming soon');
 if(key==='muzik'){f.className='track';f.innerHTML='<span>'+num+'</span><span>'+t('parça','track')+' · '+note+'</span><small>--:--</small>'}
 else f.innerHTML='<div class="slot">'+num+'</div><figcaption>'+label+' / '+num+'<small>'+note+'</small></figcaption>';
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
for(const [key,label] of types){const b=document.createElement('button');b.textContent=label;b.dataset.key=key;b.onclick=()=>{location.hash=key};nav.append(b)}
window.addEventListener('hashchange',render);render();