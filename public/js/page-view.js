(()=>{
 const path=document.currentScript.dataset.id,custom=path==='/sayfa.html',id=custom?new URLSearchParams(location.search).get('id'):path;
 const badge=document.getElementById('roomAdmin'),manage=document.createElement('button');
 manage.textContent=t('sayfalar','pages');manage.onclick=()=>location.assign('/?lang='+document.documentElement.lang+'#pages');
 badge.firstChild.after(manage);
 const text=document.createElement('div');
 text.style.cssText='max-width:680px;margin:1.2em auto;padding:0 16px;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.55;font-size:20px';
 const heading=custom?document.getElementById('pageName'):document.querySelector('h1 button,h1');
 const anchor=custom?heading:document.querySelector('header');
 (custom?anchor:document.querySelector('main>h1')||anchor).after(text);
 async function refresh(){
  const data=(await roomAdmin.read('pages')).pages||{};
  const title=custom?(/^(tabanca|page-[a-z0-9-]+)$/.test(id)?(data[id]||(id==='page-cuzdan'&&roomAdmin.active?t('cüzdan','wallet'):null)):null):data['title:'+id];
  if(data['off:'+id]&&!roomAdmin.active){location.replace('/?lang='+document.documentElement.lang);return}
  const body=id==='/atlas.html'?'':data['text:'+id]||'';
  text.textContent=body;text.hidden=!body;
  if(title)document.title=title+' · ahmet';
  if(custom){
   if(id==='page-dante'){
    let box=document.getElementById('dante');
    if(!box&&title){
     box=document.createElement('section');box.id='dante';text.after(box);
     const script=document.createElement('script');script.src='/js/dante.js?v=82';document.body.append(script)
    }
    if(box)box.hidden=!title
   }
   heading.textContent=title||t('sayfa bulunamadı','page not found');
   document.getElementById('placeholder').style.display=title&&!body&&id!=='page-dante'?'grid':'none';
  }else if(path==='/oda.html'){
   let name=document.getElementById('mapName');
   if(!name){name=document.createElement('h1');name.id='mapName';text.before(name)}
   name.textContent=title||'';name.hidden=!title;
   heading.parentElement.style.display=body?'none':'grid'
  }else if(title&&heading){
   (heading.querySelector('button')||heading).textContent=title
  }
  const other=document.querySelector('#other');
  if(other){const key=new URL(other.href).pathname;other.hidden=!!data['off:'+key];if(data['title:'+key])other.textContent=data['title:'+key]+' →'}
 }
 const read=()=>refresh().catch(()=>{});
 read();window.addEventListener('pageshow',e=>{if(e.persisted)read()})
})();