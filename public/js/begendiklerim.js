(()=>{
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
['2013','kuan','dem','dem','kuandem','/images/kuan-dem.webp'],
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
const pair=(tr,en)=>({tr,en});
const bilingual={
 kuandem:pair('29 ocak 2013’te yayımlanan albüm 10 parçadan oluşuyor. toplam süresi 1 saat 24 dakika.','released on january 29, 2013, the album contains 10 tracks and runs for 1 hour and 24 minutes.'),
 sifirbir:pair('suç draması. dizi, adana’nın hürriyet mahallesinde yaşayan bir grup arkadaşın hikâyesini anlatır.','crime drama. the series follows a group of friends living in the hürriyet neighborhood of adana.'),
 toys:pair('sovyet animasyonu. vertov bu sessiz kısa filmde kesme animasyon tekniğiyle dönemin toplumsal sınıflarını hicveder.','soviet animation. in this silent short, vertov uses cutout animation to satirize the social classes of his time.'),
 king:pair('jungcu psikoloji. yazarlar erkeklik üzerine geliştirdikleri modeli dört arketip üzerinden anlatır. türkçeye canberk şeref çevirdi.','jungian psychology. the authors explore masculinity through four archetypes. the turkish edition was translated by canberk şeref.'),
 buz:pair('brütalizm. bulgaristan’da balkan dağları’nın bir zirvesinde yer alan anıt, disk biçiminde bir toplantı salonu ile yıldızlı bir kuleden oluşur.','brutalism. built on a summit in the balkan mountains of bulgaria, the monument combines a disc-shaped assembly hall with a tower bearing a star.'),
 hill:pair('çağdaş seramik heykel. takamori, seramik yüzeye sır altı boyalarla tarlaları, ağaçları ve kıvrılan yolu resmetti. eser smithsonian amerikan sanat müzesi koleksiyonundadır.','contemporary ceramic sculpture. takamori painted fields, trees and a winding road on stoneware using underglazes. the work is in the collection of the smithsonian american art museum.'),
 tbilisi:pair('sovyet modernizmi. tiflis’te sivil nikâh törenleri için inşa edilen yapı, gürcü kilise mimarisinden ve alman dışavurumculuğundan izler taşır.','soviet modernism. built for civil wedding ceremonies in tbilisi, the palace draws on georgian church architecture and german expressionism.'),
 space:pair('sovyet kozmizmi. eserin özgün adı «у цели». dairesel bir kapağın önünde üç figür yer alıyor. soldaki figürün elindeki fener, kapağın ardındaki alanı aydınlatıyor.','soviet cosmism. the original title is «у цели». three figures stand in front of a circular hatch. the figure on the left directs a beam of light through the opening.'),
 depero:pair('italyan fütürizmi. dişli çark, borular ve bayraklar metalik gri tonlarla resmedilmiş. alttaki xiii, faşist italya’nın kullandığı takvimin on üçüncü yılını gösterir.','italian futurism. the gear, pipes and flags are rendered in metallic grays. the numeral xiii at the bottom marks the thirteenth year of the calendar used in fascist italy.'),
 wedge:pair('süprematizm. rus iç savaşı sırasında basılan bu litografide kırmızı üçgen kızıl ordu’yu, beyaz daire ise beyaz ordu’yu temsil eder.','suprematism. in this lithographic poster printed during the russian civil war, the red triangle represents the red army and the white circle represents the white army.')
};
const notes=Object.fromEntries(Object.entries(bilingual).map(([id,o])=>[id,t(o.tr,o.en)]));
const panel=document.createElement('dialog');
panel.id='inspect';
panel.setAttribute('aria-labelledby','piece-title');
panel.innerHTML=`<button class="dismiss" aria-label="${t('kapat','close')}">×</button>
<div class="stage" tabindex="0" aria-label="${t('sürükle veya yön tuşlarıyla döndür','drag or use arrow keys to rotate')}">
<div class="object"><div class="front"><img draggable="false" alt=""></div><div class="reverse"><strong></strong><em></em></div><div class="spine"></div><div class="edge"></div><div class="upper"></div><div class="lower"></div></div></div>
<div class="details"><h2 id="piece-title"></h2><div class="author"></div><p></p>
<button class="reset">${t('ön yüze dön','reset view')}</button> · <a target="_blank" rel="noopener">${t('görseli aç','open image')} ↗</a></div>`;
document.body.append(panel);
const find=s=>panel.querySelector(s),stage=find('.stage'),obj=find('.object'),cover=find('img');
let current,drag,x=0,y=0,ratio=1,depth=.04;
function turn(){
 obj.style.transform='rotateX('+x+'deg) rotateY('+y+'deg)';
 obj.style.setProperty('--shine',Math.min(.24,Math.abs(Math.sin(y*Math.PI/180))*.23)+'');
 obj.style.setProperty('--angle',(110+x/3+y/4)+'deg')
}
function size(){
 if(!panel.open)return;
 const w=Math.min(stage.clientWidth*.78,stage.clientHeight*.86*ratio,780),h=w/ratio,d=Math.max(3,Math.min(w,h)*depth);
 obj.style.width=w+'px';obj.style.height=h+'px';
 obj.style.setProperty('--d',d+'px');
 obj.style.setProperty('--z',d/2+'px');
 obj.style.setProperty('--spine',Math.min(d*.52,h/18)+'px');
 stage.style.perspective=Math.max(w,h)*2.7+'px'
}
new ResizeObserver(size).observe(stage);
function home(){x=0;y=0;turn()}
find('.reset').onclick=home;
find('.dismiss').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel)panel.close()};
panel.onclose=()=>{
 drag=null;current?.setAttribute('aria-expanded','false');find('audio')?.pause();
 current?.focus({preventScroll:true})
};
stage.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 stage.setPointerCapture(e.pointerId);
 drag={id:e.pointerId,left:e.clientX,top:e.clientY,x,y};
 obj.getAnimations().forEach(a=>a.cancel())
};
stage.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return;
 y=drag.y+(e.clientX-drag.left)*270/Math.min(610,stage.clientWidth);
 x=drag.x-(e.clientY-drag.top)*220/stage.clientHeight;
 turn()
};
stage.onlostpointercapture=stage.onpointercancel=()=>{drag=null};
stage.ondblclick=home;
panel.onkeydown=e=>{
 if(e.target.closest('textarea,input,button'))return;
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;
 e.preventDefault();
 obj.getAnimations().forEach(a=>a.cancel());if(e.key==='Home')return home();
 y+=e.key==='ArrowLeft'?-15:e.key==='ArrowRight'?15:0;
 x+=e.key==='ArrowUp'?15:e.key==='ArrowDown'?-15:0;
 turn()
};
function inspect(link,img,id,title,author){
 current=link;link.setAttribute('aria-expanded','true');
 find('#piece-title').textContent=find('strong').textContent=title;
 find('.author').textContent=find('em').textContent=author;
 openDetails(id);find('a').href=img.src;
 const cat=entries[id].kind;
 const kind=cat==='kitap'?'book':['dizi','film'].includes(cat)?'film':['heykel','mimari','fotograf'].includes(cat)?'photo':'canvas';
 obj.dataset.kind=kind;depth={book:.14,film:.085,photo:.014,canvas:.05}[kind];
 find('.spine').textContent=depth>.08?title:'';
 ratio=img.naturalWidth/img.naturalHeight||1;
 cover.onload=()=>{ratio=cover.naturalWidth/cover.naturalHeight;size()};
 cover.src=img.src;cover.alt=title;
 home();panel.showModal();size();stage.focus({preventScroll:true});
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
 obj.animate([{transform:'translateY(5%) rotateX(-10deg) rotateY(-34deg) scale(.72)'},{transform:'rotateX(0deg) rotateY(0deg) scale(1)'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'})
}
const reviewKey='kozmonotizen.reviews.1',lang=t('tr','en');
let reviews={},ready=false,legacy={};
try{legacy=JSON.parse(localStorage.getItem(reviewKey)||'{}')||{}}catch{}
const review=id=>reviews[id]||{};
async function loadReviews(){
 try{
 const rows=await roomAdmin.read('reviews');
 reviews=Object.fromEntries(Object.entries(rows).map(([k,v])=>[k.slice(7),v]));
 ready=true;refresh()
 }catch{notify(t('puanlar yüklenemedi','ratings unavailable'))}
}
let migrating=false;
async function migrate(){
 if(!ready||!admin()||migrating||!Object.keys(legacy).length)return;
 migrating=true;
 const changes={};
 for(const [id,v] of Object.entries(legacy))if(notes[id]&&!reviews[id])changes['review-'+id]=v;
 try{
 if(Object.keys(changes).length)await roomAdmin.save(changes);
 legacy={};localStorage.removeItem(reviewKey);await loadReviews()
 }catch{notify(t('eski puanlar aktarılamadı','import failed'))}finally{migrating=false}
}
function admin(){return roomAdmin.active}
const toolbar=document.createElement('div');toolbar.id='manage';document.querySelector('h1').after(toolbar);
const message=document.createElement('output');message.id='ratingMessage';document.body.append(message);
let toastTimer;
function notify(text){
 (panel.open?panel:document.body).append(message);
 message.textContent=text;clearTimeout(toastTimer);toastTimer=setTimeout(()=>message.textContent='',1700)
}
function action(label,fn){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;return b
}
let pending=Promise.resolve();
function writeReview(id,patch){
 const save=async()=>{
 if(!ready||!admin())return false;
 try{await roomAdmin.save({['review-'+id]:patch});reviews[id]={...review(id),...patch};return true}
 catch{notify(t('kaydedilemedi · tekrar dene','save failed · retry'));return false}
 };
 return pending=pending.then(save,save)
}
function stars(id){
 const el=document.createElement('div');el.className='score';el.dataset.score=id;
 const rating=Number(review(id).rating)||0;
 el.setAttribute('role',admin()?'group':'img');
 el.setAttribute('aria-label',rating?rating+' / 5':t('puanlanmadı','unrated'));
 for(let i=1;i<=5;i++){
 const star=document.createElement('span');star.className='unit';star.style.setProperty('--fill',Math.max(0,Math.min(1,rating-i+1))*100+'%');
 if(admin())for(const n of [i-.5,i]){
 const b=action('',async()=>{if(await writeReview(id,{rating:n})){replaceStars(id);arrange();notify(n+' / 5')}});
 b.title=n+t(' yıldız',' stars');b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(n===rating));star.append(b)
 }
 el.append(star)
 }
 return el
}
function replaceStars(id){
 document.querySelectorAll('[data-score="'+id+'"]').forEach(node=>node.replaceWith(stars(id)))
}
function openDetails(id){
 const details=find('.details'),p=find('p');
 details.querySelector('.score')?.remove();details.querySelector('.tools')?.remove();
 const r=entries[id];p.hidden=false;p.textContent=review(id)[lang]||r?.[lang]||review(id).tr||r?.tr||r?.en||'';p.before(stars(id));details.scrollTop=0;
 details.querySelectorAll('.logExtra').forEach(n=>n.remove());
 const extra=document.createElement('div');extra.className='logExtra';p.after(extra);
 if(r?.link){const a=document.createElement('a');a.href=r.link;a.rel='noopener';a.target='_blank';a.textContent=t('kaynak ↗','source ↗');extra.append(a)}
 if(r?.audio){const audio=document.createElement('audio');audio.controls=true;extra.append(audio);log.source(r.audio).then(url=>audio.src=url).catch(()=>audio.remove())}
 if(!admin())return;
 const tools=document.createElement('div');tools.className='tools';p.after(tools);
 const edit=action(t('açıklamayı düzenle','edit description'),()=>{
  const field=document.createElement('textarea');field.maxLength=4000;field.value=p.textContent;
  field.setAttribute('aria-label',t('açıklama','description')+' · '+lang);
  p.hidden=true;
  tools.replaceChildren(field,action(t('kaydet','save'),async()=>{
   if(await writeReview(id,{[lang]:field.value.trim()})){openDetails(id);notify(t('kaydedildi','saved'))}
  }),action(t('iptal','cancel'),()=>openDetails(id)));
  field.focus()
 });
 tools.append(edit,action(t('puanı kaldır','clear rating'),async()=>{
  if(await writeReview(id,{rating:0})){replaceStars(id);arrange()}
 }))
}
function refresh(){
 toolbar.hidden=true;migrate();
 for(const id of Object.keys(entries))replaceStars(id);
 arrange();if(panel.open&&current)openDetails(current.closest('figure').dataset.work)
}
const monthName=new Intl.DateTimeFormat(t('tr-TR','en-US'),{month:'long',timeZone:'UTC'});
const orderButtons=document.querySelectorAll('#order button');
orderButtons[0].textContent=t('kronolojik','chronological');
orderButtons.forEach((button,i)=>button.onclick=()=>{
 gallery.classList.toggle('flat',i===1);
 arrange();
 orderButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
});
const kinds=document.getElementById('kinds');
const groups=[['resim',t('resim','painting')],['heykel',t('heykel','sculpture')],['mimari',t('mimari','architecture')],['tasarim',t('tasarım','design')],['film',t('film','film')],['dizi',t('dizi','tv series')],['kitap',t('kitap','books')],['muzik',t('müzik','music')],['fotograf',t('fotoğraf','photography')],['diger',t('diğer','other')]];
const tags={space:'resim',depero:'resim',hill:'heykel',buz:'mimari',tbilisi:'mimari',wedge:'tasarim',toys:'film',sifirbir:'dizi',king:'kitap',kuandem:'muzik'};
const entries={};
for(const [ids,name] of [[null,t('tümü','all')],...groups]){
 const b=document.createElement('button');
 b.textContent=name;b.setAttribute('aria-pressed',String(!ids));
 b.onclick=()=>{
  for(const el of kinds.children)el.setAttribute('aria-pressed',String(el===b));
 selected=ids;arrange();
 };
 kinds.append(b)
}
let original=[];const filter=document.createElement('select');
let selected=null;
filter.setAttribute('aria-label',t('yıldız filtresi','filter by rating'));
filter.add(new Option(t('tüm puanlar','all ratings'),''));
for(let n=5;n>0;n-=.5)filter.add(new Option(n+' ★',n));
filter.add(new Option(t('puansız','unrated'),0));
kinds.after(filter);filter.onchange=arrange;
const empty=document.createElement('p');empty.textContent=t('eşleşen eser yok','no matches');gallery.after(empty);
function arrange(){
 const flat=gallery.classList.contains('flat'),score=node=>Number(review(node.dataset.work).rating)||0;
 const nodes=flat?original.filter(x=>x.tagName==='FIGURE').sort((a,b)=>score(b)-score(a)):original;
 let heading,count=0;
 for(const node of nodes){
 if(node.tagName==='H2'){heading=node;heading.style.display='none';continue}
 const show=(!selected||selected===node.dataset.kind)&&(filter.value===''||score(node)===Number(filter.value));
 node.style.display=show?'':'none';
 if(show){count++;if(heading)heading.style.display=''}
 }
 gallery.replaceChildren(...nodes);empty.hidden=!!count
}
function seed(){
 return Object.entries(archive).flatMap(([month,items])=>items.map(([year,artist,title,english,id,image])=>({id,year,artist,title,english,kind:tags[id],date:month+'-01',image:image||'/images/'+id+'.jpg',...bilingual[id]})))
}
function render(rows,reset){
 if(reset){kinds.firstChild.click();filter.value='';orderButtons[0].click()}
 gallery.replaceChildren();let last='';
 for(const r of rows){
  const {id,kind}=r;entries[id]=r;
  const month=r.date.slice(0,7);
  if(last!==month){
   last=month;const h=document.createElement('h2');
   h.textContent=monthName.format(new Date(month+'-01T00:00:00Z')).toLocaleLowerCase(document.documentElement.lang)+' - '+month.slice(0,4);
   gallery.append(h)
  }
  const title=log.label(r),fig=document.createElement('figure'),link=document.createElement('a'),img=new Image(),caption=document.createElement('figcaption'),titleNode=document.createElement('div');
  fig.dataset.work=id;fig.dataset.kind=kind;titleNode.textContent=title;caption.append(titleNode);
  link.href='#';link.setAttribute('aria-haspopup','dialog');link.setAttribute('aria-controls','inspect');link.setAttribute('aria-expanded','false');
  img.alt=[title,r.artist].filter(Boolean).join(' — ');img.onload=()=>link.href=img.src;log.picture(img,r.image);
  link.append(img);link.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();if(img.src)inspect(link,img,id,title,[r.artist,r.year,r.tech,r.date].filter(Boolean).join(' · '))};
  fig.append(link,caption,stars(id));log.controls(fig,r);gallery.append(fig)
 }
 original=[...gallery.children];arrange()
}
const log=galleryLog({section:'gallery-fav',categories:groups,seed,render,review:{get:review,set:(id,value)=>reviews[id]=value}});
loadReviews().then(()=>log.load());

window.addEventListener('pageshow',e=>{if(e.persisted)loadReviews()});
window.addEventListener('room-admin-change',refresh);

})();