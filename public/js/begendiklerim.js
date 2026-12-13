document.querySelector('h1').textContent=t('beğendiklerim','favorites');
document.title=t('beğendiklerim','favorites')+' · kozmonotizen';
const back=document.getElementById('back');
back.textContent=t('← odaya dön','← back to the study');
back.href='/?lang='+document.documentElement.lang;
const nav=document.querySelector('nav'), gallery=document.getElementById('gallery'),other=document.getElementById('other');
const query='?lang='+document.documentElement.lang;
other.href='yaptiklarim.html'+query;other.textContent=t('yaptıklarım →','my work →');
nav.textContent=t('geçici seçki · 04 eser','temporary selection · 04 works');
const works=[["1669","johannes vermeer","coğrafyacı","the geographer","geographer","https://commons.wikimedia.org/wiki/File:Jan_Vermeer_-_The_Geographer.JPG"],["1884–86","georges seurat","grande jatte’ta bir pazar","a sunday on la grande jatte","27992","https://www.artic.edu/artworks/27992","https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Georges_Seurat_-_A_Sunday_on_La_Grande_Jatte_--_1884_-_Google_Art_Project.jpg/960px-Georges_Seurat_-_A_Sunday_on_La_Grande_Jatte_--_1884_-_Google_Art_Project.jpg"],["1889","vincent van gogh","yatak odası","the bedroom","28560","https://www.artic.edu/artworks/28560","https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Van_Gogh_-_The_Bedroom,_1889_Chicago.jpg/960px-Van_Gogh_-_The_Bedroom,_1889_Chicago.jpg"],["1906","claude monet","nilüferler","water lilies","16568","https://www.artic.edu/artworks/16568","https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Claude_Monet_-_Water_Lilies_-_1933.1157_-_Art_Institute_of_Chicago.jpg/960px-Claude_Monet_-_Water_Lilies_-_1933.1157_-_Art_Institute_of_Chicago.jpg"]];
const notes={
 geographer:t('coğrafyacı, pergeli elinde tutarken haritadan başını kaldırıp pencereye bakıyor.','the geographer looks up from his map toward the window, dividers still in hand.'),
 '27992':t('sen kıyısındaki kalabalığa yakından bakınca gölgeler bile küçük renk noktalarına ayrılıyor.','look closely at the crowd by the seine and even the shadows break into dots of color.'),
 '28560':t('arles’daki bu odada yatağın ve döşeme tahtalarının çizgileri birbirinden farklı yönlere kaçıyor.','in this room in arles, the bed and the floorboards pull the eye in different directions.'),
 '16568':t('ufuk çizgisi yok. gökyüzünü yalnızca nilüferlerin arasındaki yansımada görüyorsun.','there is no horizon. the sky appears only in the reflections between the lilies.')
};
const panel=document.createElement('div');
panel.id='piece';panel.popover='auto';panel.setAttribute('role','dialog');panel.setAttribute('aria-labelledby','piece-title');
document.body.append(panel);
let current;
panel.addEventListener('beforetoggle',e=>{if(e.newState==='closed'&&current)current.setAttribute('aria-expanded','false')});
function positionPanel(){
 if(!current||!panel.matches(':popover-open'))return;
 const r=current.getBoundingClientRect(),w=panel.offsetWidth,h=panel.offsetHeight;
 panel.style.left=Math.max(12,Math.min(innerWidth-w-12,r.left+(r.width-w)/2))+'px';
 panel.style.top=Math.max(12,Math.min(innerHeight-h-12,r.bottom-h-14))+'px'
}
window.addEventListener('resize',positionPanel);
window.addEventListener('scroll',()=>{if(panel.matches(':popover-open'))panel.hidePopover()},{passive:true});
for(const [year,artist,tr,eng,id,url,remote] of works){
 const title=t(tr,eng),fig=document.createElement('figure');
 fig.innerHTML='<a href="'+url+'"><img alt="'+title+' — '+artist+'"></a><figcaption><div>'+title+'<br><small>'+artist+'</small></div><time>'+year+'</time></figcaption>';
 const link=fig.querySelector('a');
 link.setAttribute('aria-haspopup','dialog');link.setAttribute('aria-expanded','false');link.setAttribute('aria-controls','piece');
 link.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 if(panel.matches(':popover-open'))panel.hidePopover();
 current=link;
 panel.innerHTML='<button aria-label="'+t('kapat','close')+'">×</button><i id="piece-title">'+title+' · '+year+'</i><p>'+notes[id]+'</p><a href="'+url+'" target="_blank" rel="noopener">'+t('eseri incele','view artwork')+' ↗</a>';
 panel.querySelector('button').onclick=()=>{panel.hidePopover();link.focus({preventScroll:true})};
 panel.showPopover();link.setAttribute('aria-expanded','true');positionPanel();panel.querySelector('a').focus({preventScroll:true})
 };
 const img=fig.querySelector('img');
 if(remote) img.onerror=()=>{img.onerror=null;img.src=remote};
 img.src='/images/'+id+'.jpg';gallery.append(fig)
}