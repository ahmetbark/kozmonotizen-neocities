(()=>{
 const nav=document.querySelector('#directory');
 const lang=document.documentElement.lang, query='?v=101&lang='+lang;
 const core=[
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
   link.href=id.startsWith('/')?id+query:'/sayfa.html'+query+'&id='+encodeURIComponent(id);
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