(()=>{
// Ordered dithering: perturb each channel before palette quantization.
{
 const tile=document.createElement('canvas');tile.width=tile.height=4;
 const ctx=tile.getContext('2d'),pixels=ctx.createImageData(4,4);
 [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].forEach((v,i)=>{
  const n=v*16+8;pixels.data.set([n,n,n,255],4*i)
 });
 ctx.putImageData(pixels,0,0);
 document.querySelector('#thresholds').setAttribute('href',tile.toDataURL())
}

})();
(()=>{
 const nav=document.querySelector('#directory');
 const lang=document.documentElement.lang, query='?v=101&lang='+lang;
 const core=[['/enterprise.html','enterprise'],['/poligon.html#scores',t('skor tablosu','leaderboard')],
 ['/projeler.html',t('projeler','projects')],
 ['/sanat/begendiklerim.html',t('beğendiklerim','favorites')],
 ['/oda.html',t('harita','map')],
 ['/atlas.html',t('bilgisel','knowledge')],
 ['/sanat/yaptiklarim.html',t('yaptıklarım','my work')],
 ['/goodreads.html','goodreads'],['/letterboxd.html','letterboxd'],['/spotify.html','spotify']
 ];
 document.querySelector('#return').href='/'+query;
 function render(data){
  const entries=[...core,...Object.entries(data).filter(([key,value])=>/^(?:tabanca|page-[a-z0-9-]{1,65})$/.test(key)&&typeof value==='string'&&value.trim())];
  const links=[];
  for(const [id,name] of entries){
   if(data['off:'+id]===true)continue;
   const link=document.createElement('a');
   link.href=id.endsWith('#scores')?'/poligon.html'+query+'#scores':id==='tabanca'?'/poligon.html'+query:id.startsWith('/')?id+query:'/sayfa.html'+query+'&id='+encodeURIComponent(id);
   link.textContent=data['title:'+id]||name;
   links.push(link)
  }
  if(new URLSearchParams(location.search).has('admin')){
   const a=document.createElement('a');a.href='/'+query+'#login';a.textContent=t('yönetici','admin');links.push(a)
  }
  nav.replaceChildren(...links);
 }
 render({});
 roomAdmin.read('pages').then(({pages})=>render(pages||{})).catch(()=>{});
})();