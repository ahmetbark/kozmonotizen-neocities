document.querySelector('h1').textContent=t('beğendiklerim','favorites');
document.title=t('beğendiklerim','favorites')+' · kozmonotizen';
const back=document.getElementById('back');
back.textContent=t('← odaya dön','← back to the study');
back.href='/?lang='+document.documentElement.lang;
const nav=document.querySelector('nav'), gallery=document.getElementById('gallery'),other=document.getElementById('other');
const query='?lang='+document.documentElement.lang;
other.href='yaptiklarim.html'+query;other.textContent=t('yaptıklarım →','my work →');
nav.textContent=t('geçici sergi / odadan dışarı','temporary exhibition / out of the room');
const works=[["1669","johannes vermeer","coğrafyacı","the geographer","geographer","https://commons.wikimedia.org/wiki/File:Jan_Vermeer_-_The_Geographer.JPG"],["1884–86","georges seurat","grande jatte’ta bir pazar","a sunday on la grande jatte","27992","https://www.artic.edu/artworks/27992","https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Georges_Seurat_-_A_Sunday_on_La_Grande_Jatte_--_1884_-_Google_Art_Project.jpg/960px-Georges_Seurat_-_A_Sunday_on_La_Grande_Jatte_--_1884_-_Google_Art_Project.jpg"],["1889","vincent van gogh","yatak odası","the bedroom","28560","https://www.artic.edu/artworks/28560","https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Van_Gogh_-_The_Bedroom,_1889_Chicago.jpg/960px-Van_Gogh_-_The_Bedroom,_1889_Chicago.jpg"],["1906","claude monet","nilüferler","water lilies","16568","https://www.artic.edu/artworks/16568","https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Claude_Monet_-_Water_Lilies_-_1933.1157_-_Art_Institute_of_Chicago.jpg/960px-Claude_Monet_-_Water_Lilies_-_1933.1157_-_Art_Institute_of_Chicago.jpg"]];
works.push(works.splice(1,1)[0]);
for(const [year,artist,tr,eng,id,url,remote] of works){
 const title=t(tr,eng),fig=document.createElement('figure');
 fig.innerHTML='<a href="'+url+'"><img alt="'+title+' — '+artist+'"></a><figcaption><div>'+title+'<br><small>'+artist+'</small></div><time>'+year+'</time></figcaption>';
 fig.querySelector('a').onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();
 const d=document.createElement('dialog');
 d.innerHTML='<button autofocus>× '+t('kapat','close')+'</button><img alt="'+title+'" src="'+img.src+'"><a href="'+url+'">'+artist+' · '+title+', '+year+' ↗</a>';
 document.body.append(d);d.onclose=()=>d.remove();d.onclick=e=>{if(e.target.tagName!=='A')d.close()};d.showModal()
 };
 const img=fig.querySelector('img');
 if(remote) img.onerror=()=>{img.onerror=null;img.src=remote};
 img.src='/images/'+id+'.jpg';gallery.append(fig)
}