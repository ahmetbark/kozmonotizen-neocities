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
function render(){
 const [key,label]=types.find(([k])=>location.hash==='#'+k)||types[0];
 gallery.dataset.kind=key;gallery.replaceChildren();
 document.getElementById('lang').href='?lang='+t('en','tr')+'#'+key;
 for(const b of nav.children)b.setAttribute('aria-pressed',String(b.dataset.key===key));
 for(const num of ['01','02','03','04']){
 const f=document.createElement('figure'),note=t('yakında','coming soon');
 if(key==='muzik'){f.className='track';f.innerHTML='<span>'+num+'</span><span>'+t('parça','track')+' · '+note+'</span><small>--:--</small>'}
 else f.innerHTML='<div class="slot">'+num+'</div><figcaption>'+label+' / '+num+'<small>'+note+'</small></figcaption>';
 gallery.append(f)
 }
}
for(const [key,label] of types){const b=document.createElement('button');b.textContent=label;b.dataset.key=key;b.onclick=()=>{location.hash=key};nav.append(b)}
window.addEventListener('hashchange',render);render();