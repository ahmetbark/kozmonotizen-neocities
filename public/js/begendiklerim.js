document.querySelector('h1').textContent=t('beğendiklerim','favorites');
document.title=t('beğendiklerim','favorites')+' · kozmonotizen';
const back=document.getElementById('back');
back.textContent=t('← odaya dön','← back to the study');
back.href='/?v=nav81&lang='+document.documentElement.lang;
const gallery=document.getElementById('gallery'),other=document.getElementById('other');
const query='?v=nav81&lang='+document.documentElement.lang;
other.href='yaptiklarim.html'+query;other.textContent=t('yaptıklarım →','my work →');
// Group by upload month (YYYY-MM, Istanbul), independent of artwork date.
const archive={
'2026-12':[
['','','sıfır bir','sıfır bir','sifirbir','/images/sifir-bir.webp'],
['1924','dziga vertov','sovyet oyuncakları','soviet toys','toys','/images/soviet-toys.webp'],
['1990','robert moore & douglas gillette','kral, savaşçı, büyücü, aşık','king, warrior, magician, lover','king','/images/king-warrior.webp'],
['','gennady golobokov','hedefte','at the destination','space'],
['1935','fortunato depero','a. xiii','a. xiii','depero'],
['1919–1920','el lissitzky','kızıl kamayla beyazları vur','beat the whites with the red wedge','wedge'],
['1981','georgi stoilov','buzluca anıtı','buzludzha monument','buz','https://i.pinimg.com/736x/34/b9/8d/34b98d3ed05fd75bbdd9dff8cd12bd15.jpg'],
['2014','akio takamori','ochre landscape','ochre landscape','hill','https://i.pinimg.com/736x/51/32/53/5132537ae531365e2706ca1a6d6d72b6.jpg'],
['1984','victor djorbenadze & vazha orbeladze','tiflis tören sarayı','palace of rituals, tbilisi','tbilisi','https://i.pinimg.com/736x/6d/37/96/6d3796b5ba24a7dfc83c44bd6a4aad7a.jpg']
]
};
const notes={
 sifirbir:t('suç draması. dizi, adana’nın hürriyet mahallesinde yaşayan bir grup arkadaşın hikâyesini anlatır.','crime drama. the series follows a group of friends living in the hürriyet neighborhood of adana.'),
 toys:t('sovyet animasyonu. vertov bu sessiz kısa filmde kesme animasyon tekniğiyle dönemin toplumsal sınıflarını hicveder.','soviet animation. in this silent short, vertov uses cutout animation to satirize the social classes of his time.'),
 king:t('jungcu psikoloji. yazarlar erkeklik üzerine geliştirdikleri modeli dört arketip üzerinden anlatır. türkçeye canberk şeref çevirdi.','jungian psychology. the authors explore masculinity through four archetypes. the turkish edition was translated by canberk şeref.'),
 buz:t('brütalizm. bulgaristan’da balkan dağları’nın bir zirvesinde yer alan anıt, disk biçiminde bir toplantı salonu ile yıldızlı bir kuleden oluşur.','brutalism. built on a summit in the balkan mountains of bulgaria, the monument combines a disc-shaped assembly hall with a tower bearing a star.'),
 hill:t('çağdaş seramik heykel. takamori, seramik yüzeye sır altı boyalarla tarlaları, ağaçları ve kıvrılan yolu resmetti. eser smithsonian amerikan sanat müzesi koleksiyonundadır.','contemporary ceramic sculpture. takamori painted fields, trees and a winding road on stoneware using underglazes. the work is in the collection of the smithsonian american art museum.'),
 tbilisi:t('sovyet modernizmi. tiflis’te sivil nikâh törenleri için inşa edilen yapı, gürcü kilise mimarisinden ve alman dışavurumculuğundan izler taşır.','soviet modernism. built for civil wedding ceremonies in tbilisi, the palace draws on georgian church architecture and german expressionism.'),
 space:t('sovyet kozmizmi. eserin özgün adı «у цели». dairesel bir kapağın önünde üç figür yer alıyor. soldaki figürün elindeki fener, kapağın ardındaki alanı aydınlatıyor.','soviet cosmism. the original title is «у цели». three figures stand in front of a circular hatch. the figure on the left directs a beam of light through the opening.'),
 depero:t('italyan fütürizmi. dişli çark, borular ve bayraklar metalik gri tonlarla resmedilmiş. alttaki xiii, faşist italya’nın kullandığı takvimin on üçüncü yılını gösterir.','italian futurism. the gear, pipes and flags are rendered in metallic grays. the numeral xiii at the bottom marks the thirteenth year of the calendar used in fascist italy.'),
 wedge:t('süprematizm. rus iç savaşı sırasında basılan bu litografide kırmızı üçgen kızıl ordu’yu, beyaz daire ise beyaz ordu’yu temsil eder.','suprematism. in this lithographic poster printed during the russian civil war, the red triangle represents the red army and the white circle represents the white army.')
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
const monthName=new Intl.DateTimeFormat(t('tr-TR','en-US'),{month:'long',timeZone:'UTC'});
for(const month of Object.keys(archive).sort().reverse()){
 const heading=document.createElement('h2');
 heading.textContent=monthName.format(new Date(month+'-01T00:00:00Z')).toLocaleLowerCase(document.documentElement.lang)+' - '+month.slice(0,4);
 gallery.append(heading);
 for(const [year,artist,tr,eng,id,source] of archive[month]){
 const url=source||"/images/"+id+".jpg";
 const title=t(tr,eng),fig=document.createElement('figure');
 fig.innerHTML='<a href="'+url+'"><img alt="'+title+(artist?' — '+artist:'')+'"></a><figcaption><div>'+title+'</div></figcaption>';
 const link=fig.querySelector('a');
 link.setAttribute('aria-haspopup','dialog');link.setAttribute('aria-expanded','false');link.setAttribute('aria-controls','piece');
 link.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 if(panel.matches(':popover-open'))panel.hidePopover();
 current=link;
 panel.innerHTML='<button aria-label="'+t('kapat','close')+'">×</button><i id="piece-title">'+title+'</i><div>'+[artist,year].filter(Boolean).join(' · ')+'</div><p>'+notes[id]+'</p><a href="'+url+'" target="_blank" rel="noopener">'+t('eseri incele','view artwork')+' ↗</a>';
 panel.querySelector('button').onclick=()=>{panel.hidePopover();link.focus({preventScroll:true})};
 panel.showPopover();link.setAttribute('aria-expanded','true');positionPanel();panel.querySelector('a').focus({preventScroll:true})
 };
 const img=fig.querySelector('img');
 img.src=url;gallery.append(fig)
}
}
