const entries=[["Buzludzha_monument","buzluca anıtı","buzludzha monument","bulgaristan · 1981","bulgaria · 1981","Balkan Dağları’ndaki bu yapıda dairesel toplantı salonu ile yıldızlı kule yan yana durur. Salonun iç duvarlarını Bulgaristan’ın siyasi tarihinden sahneler içeren mozaikler kaplar.","A circular assembly hall stands beside a star-topped tower in the Balkan Mountains. Mosaics depicting scenes from Bulgarian political history line the hall."],["Habitat_67","habitat 67","habitat 67","montreal · 1967","montreal · 1967","Moshe Safdie, Expo 67 için tasarladığı konutlarda 354 prefabrik beton birimi üst üste ve kaydırarak yerleştirdi. Bir birimin çatısı üst kattaki dairenin bahçesine dönüşür.","Moshe Safdie staggered 354 prefabricated concrete units for this Expo 67 housing complex. The roof of one unit becomes a garden for an apartment above."],["Axolotl","aksolotl","axolotl","ambystoma mexicanum","ambystoma mexicanum","Meksika’daki Xochimilco kanallarında yaşayan bu semender, erişkinliğinde de tüylü dış solungaçlarını korur. Larva özelliklerini taşıyarak üreme olgunluğuna ulaşmasına neoteni denir.","This salamander from the canals of Xochimilco in Mexico keeps its feathery external gills into adulthood. Reaching reproductive maturity while retaining juvenile traits is called neoteny."],["Mycorrhiza","mikoriza","mycorrhiza","mantar ve kök","fungus and root","Mantarın ince iplikleri bitki köklerinin erişemediği toprak gözeneklerine uzanır. Birçok mikoriza ortaklığında bitki mantara karbon, mantar ise bitkiye fosfor gibi besinler sağlar.","Fine fungal threads reach into soil pores beyond the reach of roots. In many mycorrhizal partnerships the plant supplies carbon and the fungus supplies nutrients such as phosphorus."],["Neuron","nöron","neuron","sinir hücresi","nerve cell","Tipik bir nöronun dallanmış dendritleri başka hücrelerden sinyal alır. Akson boyunca ilerleyen elektriksel uyarı, kimyasal sinapsta haberci moleküllerin salınmasını tetikleyebilir.","The branching dendrites of a typical neuron receive signals from other cells. An electrical impulse travelling down its axon can trigger the release of messenger molecules at a chemical synapse."],["Corpus_callosum","korpus kallozum","corpus callosum","beyin anatomisi","brain anatomy","Beynin iki yarımküresini birbirine bağlayan geniş bir sinir lifi demetidir. Beyni ortadan ikiye ayıran bir kesitte, karıncıkların üzerinde kıvrılan açık renkli bir yay olarak görülür.","This broad bundle of nerve fibres connects the two cerebral hemispheres. In a midline section of the brain it appears as a pale arch above the ventricles."],["Project_Cybersyn","cybersyn projesi","project cybersyn","şili · 1971–1973","chile · 1971–1973","Salvador Allende döneminde fabrikalardaki üretim verilerini teleks ağıyla Santiago’ya ulaştıran bir sistem geliştirildi. Projenin en tanınan parçası, verileri duvar ekranlarında göstermek için tasarlanan yedi koltuklu operasyon odasıydı.","Under Salvador Allende, a telex network carried factory production data to Santiago. The best-known part of the project was its seven-seat operations room, designed to display information on wall screens."],["Çatalhöyük","çatalhöyük","çatalhöyük","konya · neolitik dönem","konya · neolithic period","Birbirine bitişik kerpiç evlerin çoğuna çatıdaki bir açıklıktan merdivenle giriliyordu. Çatılar aynı zamanda yerleşim içinde dolaşmak için kullanılıyordu.","Many of the closely packed mudbrick houses were entered by ladder through an opening in the roof. The rooftops also served as paths through the settlement."],["Antikythera_mechanism","antikithira düzeneği","antikythera mechanism","ege denizi · antik çağ","aegean sea · antiquity","Antikithira açıklarındaki bir batıktan çıkarılan bronz dişliler, gök cisimlerinin döngülerini mekanik olarak temsil ediyordu. Arka kadranlardan biri Güneş ve Ay tutulmalarının olası tarihlerini gösteriyordu.","Recovered from a shipwreck off Antikythera, these bronze gears modelled astronomical cycles. One rear dial indicated possible dates of solar and lunar eclipses."],["Jacquard_machine","jakarlı dokuma tezgâhı","jacquard loom","fransa · 19. yüzyıl","france · 19th century","Delikli kartların her sırası, dokuma sırasında hangi çözgü ipliklerinin kalkacağını belirler. Aynı kart dizisini yeniden kullanarak karmaşık bir deseni tekrarlamak mümkündür.","Rows of holes in punched cards determine which warp threads rise during weaving. Running the same sequence of cards again reproduces a complex pattern."],["Venera_9","venera 9","venera 9","venüs · 1975","venus · 1975","Sovyet uzay aracının iniş modülü, başka bir gezegenin yüzeyinden Dünya’ya fotoğraf gönderen ilk araç oldu. Panorama, aracın çevresindeki köşeli kayaları gösteriyordu.","The Soviet lander became the first spacecraft to transmit photographs from the surface of another planet. Its panorama showed angular rocks around the lander."],["Mir","mir","mir","alçak dünya yörüngesi · 1986–2001","low earth orbit · 1986–2001","Mir’in çekirdek modülü 1986’da fırlatıldı. Sonraki on yılda yörüngede eklenen modüllerle istasyona laboratuvarlar ve yeni yaşam alanları kazandırıldı.","Mir’s core module launched in 1986. Over the following decade, additional modules docked in orbit to provide laboratories and living space."]],cats=t(['mimari','doğa','bilim','tarih','teknoloji','uzay'],['architecture','nature','science','history','technology','space']);
const el=id=>document.getElementById(id),language=document.documentElement.lang;
const day=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Istanbul'}).format(new Date());
const today=(Date.parse(day)/86400000)%entries.length;
let category=-1;
const label=t('bilgisel','knowledge');
document.querySelector('h1').textContent=label;
function essays(){
 history.replaceState(null,'','#denemeler');
 el('lang').href='?lang='+t('en','tr')+'#denemeler';
 document.title=t('denemeler','essays')+' · '+label;
 el('list').replaceChildren();
 el('title').textContent=t('denemeler','essays');
 el('body').textContent=t('henüz deneme yok.','no essays yet.');
 el('meta').textContent='';
 el('photo').dataset.slug='';el('photo').replaceChildren();
 for(const id of ['photo','source'])el(id).style.display='none';
 for(const b of el('cats').children)b.setAttribute('aria-pressed',String(b===el('cats').lastChild))
}
const hash=i=>'#'+encodeURIComponent(entries[i][0]);
el('back').href='/?v=atlas1&lang='+language;
el('back').textContent=t('← odaya dön','← back to the study');
el('day').textContent=t('günün maddesi','entry of the day');
el('day').href=hash(today);
el('source').textContent=t('kaynak ↗','source ↗');
function select(i){
 history.replaceState(null,'',hash(i));draw(i);
}
function draw(i){
 for(const id of ['photo','source'])el(id).style.display='';
 const [slug,tr,eng,sub,subEn,body,bodyEn]=entries[i],name=t(tr,eng);
 const url='https://en.wikipedia.org/wiki/'+encodeURIComponent(slug);
 el('lang').href='?lang='+t('en','tr')+hash(i);
 el('title').textContent=name;document.title=name+' · '+label;
 el('meta').textContent=cats[Math.floor(i/2)]+' · '+t(sub,subEn);
 el('body').textContent=t(body,bodyEn);el('source').href=url;
 el('photo').replaceChildren();
 const img=new Image();img.alt=name;
 img.onload=()=>{if(el('photo').dataset.slug===slug)el('photo').replaceChildren(img)};
 el('photo').dataset.slug=slug;
 el('photo').href=url;
 fetch('https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=thumbnail%7Coriginal&pithumbsize=700&pilicense=free&format=json&formatversion=2&redirects=1&origin=*&titles='+encodeURIComponent(slug)).then(r=>r.json()).then(json=>{
 const d=json.query.pages[0];
 if(el('photo').dataset.slug!==slug||!d.thumbnail)return;
 const file=d.original?.source?.split('/').pop();
 if(file)el('photo').href='https://commons.wikimedia.org/wiki/File:'+file;
 img.src=d.thumbnail.source;
 }).catch(()=>{});
 el('list').replaceChildren();
 for(const [n,item] of entries.entries()){
 if(category>=0&&Math.floor(n/2)!==category)continue;
 const a=document.createElement('a');a.href=hash(n);a.textContent=t(item[1],item[2]);
 if(i===n)a.setAttribute('aria-current','page');
 a.onclick=e=>{if(!e.ctrlKey&&!e.metaKey){e.preventDefault();select(n)}};
 el('list').append(a);
 }
 const selected=el('list').querySelector('[aria-current]');
 if(selected&&el('list').scrollWidth>el('list').clientWidth)el('list').scrollLeft=selected.offsetLeft-el('list').offsetLeft-10;
 Array.from(el('cats').children).forEach((b,n)=>b.setAttribute('aria-pressed',String(n===category+1)));
}
[t('tümü','all'),...cats,t('denemeler','essays')].forEach((label,n)=>{
 const b=document.createElement('button');b.textContent=label;b.onclick=()=>{if(n>cats.length)return essays();category=n-1;select(category<0?today:category*2)};el('cats').append(b)
});
el('day').onclick=e=>{e.preventDefault();category=-1;select(today)};
function init(){if(location.hash==='#denemeler')return essays();category=-1;const i=entries.findIndex((_,n)=>hash(n)===location.hash);draw(i<0?today:i)}
window.addEventListener('hashchange',init);init();