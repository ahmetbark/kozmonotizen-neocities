document.querySelector('h1').textContent=t('beğendiklerim','favorites');
document.title=t('beğendiklerim','favorites')+' · kozmonotizen';
const back=document.getElementById('back');
back.textContent=t('← odaya dön','← back to the study');
back.href='/?lang='+document.documentElement.lang;
const nav=document.querySelector('nav'), gallery=document.getElementById('gallery'),other=document.getElementById('other');
const query='?lang='+document.documentElement.lang;
other.href='yaptiklarim.html'+query;other.textContent=t('yaptıklarım →','my work →');
nav.textContent=t('geçici seçki · 04 eser','temporary selection · 04 works');
const works=[["1669","johannes vermeer","coğrafyacı","the geographer","geographer","https://commons.wikimedia.org/wiki/File:Jan_Vermeer_-_The_Geographer.JPG"],["1884–86","georges seurat","grande jatte’ta bir pazar","a sunday on la grande jatte","27992","https://www.artic.edu/artworks/27992","https://www.artic.edu/iiif/2/2d484387-2509-5e8e-2c43-22f9981972eb/full/843,/0/default.jpg"],["1889","vincent van gogh","yatak odası","the bedroom","28560","https://www.artic.edu/artworks/28560","https://www.artic.edu/iiif/2/6644829f-f292-c5c4-a73c-0356a6fdbf0d/full/843,/0/default.jpg"],["1906","claude monet","nilüferler","water lilies","16568","https://www.artic.edu/artworks/16568","https://www.artic.edu/iiif/2/3c27b499-af56-f0d5-93b5-a7f2f1ad5813/full/843,/0/default.jpg"]];
for(const [year,artist,tr,eng,id,url,remote] of works){
 const title=t(tr,eng),fig=document.createElement('figure');
 fig.innerHTML='<a href="'+url+'"><img alt="'+title+' — '+artist+'"></a><figcaption><div>'+title+'<br><small>'+artist+'</small></div><time>'+year+'</time></figcaption>';
 const img=fig.querySelector('img');
 if(remote) img.onerror=()=>{img.onerror=null;img.src=remote};
 img.src='/images/'+id+'.jpg';gallery.append(fig)
}