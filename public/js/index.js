
const $=s=>document.querySelector(s),modal=$('dialog'),area=$('section');
$('#lang').href='?v=room38&lang='+t('en','tr');
$('form button').setAttribute('aria-label',t('kapat','close'));

const query='?v=room38&lang='+document.documentElement.lang;
function show(title,html){
 $('article').innerHTML='<h1>'+title+'</h1>'+html;
 modal.setAttribute('aria-label',title);modal.showModal()
}
modal.onclick=e=>{if(e.target===modal)modal.close()};
const places=[
 [t('projeler','projects'),'/projeler.html'+query,1,'room/terminal.webp',false],
 [t('beğendiklerim','favorites'),'/sanat/begendiklerim.html'+query,2,'studio/gagarin.webp',false],
 [t('pencere','window'),openLandscape,4,'room/window.webp',false],
 [t('harita','map'),'/oda.html?v=forge91&lang='+document.documentElement.lang,5,'studio/brass-earth.webp',true],
 [t('bilgisel','knowledge'),'/atlas.html'+query,6,'room/note.png',false],
 [t('yaptıklarım','my work'),'/sanat/yaptiklarim.html'+query,7,'https://serranoaustralia.com.au/cdn/shop/products/f22d38fb34d2179b8c08dc9499fbb7aa_1400x.jpg?v=1738056727',false],
 ['goodreads','https://www.goodreads.com/user/show/171101400-kozmonotizen',8,'shelf/books.webp',false],
 ['letterboxd','https://letterboxd.com/kozmonotizen/',9,'shelf/tv.webp',false],
 ['spotify','https://open.spotify.com/user/21vmivdyyzsuog7dige5e6p4y',10,'room/radio.png',false],
];
const sitemap=$('#sitemap');
sitemap.textContent='sitemap';
sitemap.onclick=()=>{
 show(sitemap.textContent,'<div id="directory"></div>');
 for(const [name,target] of places){
  const item=document.createElement(typeof target==='string'?'a':'button');
  item.textContent=name;
  if(typeof target==='string')item.href=target;
  else item.onclick=()=>{modal.close();target()};
  $('#directory').append(item)
 }
};
const hoverTargets=new Map();
function matchSpot(x,y){
 return [...hoverTargets.keys()].filter(b=>b.hit?.(x,y)).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0]
}
let current;
area.onpointermove=e=>{
 if(e.pointerType==='touch')return;
 const next=hoverTargets.get(matchSpot(e.clientX,e.clientY));
 if(next!==current){current?.clear();next?.showLight();current=next}
};
area.onpointerleave=()=>{current?.clear();current=null};
area.onclick=e=>{if(e.target===area)matchSpot(e.clientX,e.clientY)?.click()};
places.forEach(([name,target,i,src,cut])=>{
 const spot=document.createElement('button');
 spot.className='n'+i;

 spot.setAttribute('aria-label',name);spot.append(document.createElement('span'));spot.firstChild.textContent=name;
 const frame=document.createElement('div');frame.className='photo';
 spot.append(frame);
 mount(frame,src,cut);
 area.append(spot);
 function clear(){spot.classList.remove('lit')}
 for(const b of [spot]){
 const showLight=()=>{
 spot.classList.add('lit')
 };
 hoverTargets.set(b,{showLight,clear,name,button:b});

 b.onfocus=showLight;b.onblur=clear;
 b.onclick=()=>{clear();typeof target==='function'?target():location.assign(target)}
 }
});
const finger=$('#finger');
let contact=null,lit=null;
function point(touch){
 const x=touch.clientX,y=touch.clientY;
 finger.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-100%)';
 const next=hoverTargets.get(matchSpot(x,y));
 if(next!==lit){lit?.clear();lit=next;lit?.showLight();finger.firstChild.textContent=lit?.name||""}
 const label=finger.firstChild,edge=label.offsetWidth/2+6;
 label.style.left=(28+Math.max(edge,Math.min(innerWidth-edge,x))-x)+"px";
 label.style.bottom=y<84?"-78px":"100%";
}
function release(){
 if(!contact)return;
 finger.firstChild.textContent='';finger.classList.remove('visible');lit?.clear();lit=null;contact=null;
}
document.addEventListener('touchstart',e=>{
 if(e.touches.length!==1||modal.open||viewer.open){release();return}
 const t=e.touches[0];
 if(t.clientX<22||t.clientX>innerWidth-22){release();return}
 if(document.activeElement?.matches('button'))document.activeElement.blur();
 contact={x:t.clientX,y:t.clientY,drag:false};
 finger.classList.add('visible');point(t)
},{passive:true});
document.addEventListener('touchmove',e=>{
 if(!contact)return;
 const t=e.touches[0];
 if(Math.hypot(t.clientX-contact.x,t.clientY-contact.y)>7)contact.drag=true;
 if(contact.drag&&e.cancelable)e.preventDefault();
 point(t)
},{passive:false});
document.addEventListener('touchend',e=>{
 if(!contact)return;
 if(!e.cancelable||(!contact.drag&&!lit)){release();return}
 if(e.cancelable)e.preventDefault();
 const end=e.changedTouches[0];
 const button=matchSpot(end.clientX,end.clientY);
 const hit=hoverTargets.get(button);
 release();
 hit?.button.click()
},{passive:false});
document.addEventListener('touchcancel',release);
window.addEventListener('blur',release);
function resetStudy(){
 release();
 if(modal.open)modal.close();
 if(viewer.open)viewer.close();
 for(const hit of hoverTargets.values())hit.clear();
}
window.addEventListener('pagehide',resetStudy);
window.addEventListener('pageshow',resetStudy);
// Wikimedia Commons featured landscapes
const views=[
 "96/01-พระที่นั่งคูหาคฤหาสน์.jpg",
 "61/2013_Cogden_Bridge.jpg",
 "ad/2013_Rainbow_over_Washfold.jpg",
 "b1/2014_Track_on_Fremington_Edge.jpg",
 "06/2014_Yorkshire_Dales_country_road_Swaledale_Askrigg.jpg",
 "f2/2015_Ribblehead_Viaduct_1.jpg",
 "13/2015_Swaledale_from_Kisdon_Hill.jpg",
 "3b/2019_-_Parc_national_des_Pyrenees_-_Vallée_de_Gavarnie.jpg",
 "f4/2909_vallon_moy_res.jpg",
 "30/AB_BDe_4-4_Jakobsbad_-_Urnäsch.jpg",
 "8a/Aguarales_de_Valpalmas,_Zaragoza,_España,_2015-01-06,_DD_26.JPG",
 "79/Albeck_Benesirnitz_Leonhard-Kapelle_06052015_3266.jpg",
 "c9/Albeck_Seebachern_Fahrweg_zum_Weissen_Kreuz_22112017_2052.jpg",
 "28/Algar_do_Carvao,_isla_de_Terceira,_Azores,_Portugal,_2020-07-25,_DD_68-70_HDR.jpg",
 "01/Alone_in_the_unspoilt_wilderness_(Unsplash).jpg",
 "35/Amanecer_en_el_lago_Titicaca,_Puno,_Perú,_2015-08-01,_DD_01.JPG",
 "87/Amanhecer_no_Hercules_--.jpg",
 "cc/Andiast-Breil-Brigels._24-09-2025._(d.j.b.)_08.jpg",
 "1f/Anfiteatro,_Valle_de_la_Luna,_San_Pedro_de_Atacama,_Chile,_2016-02-01,_DD_149.JPG",
 "53/Araucárias_ao_fundo_Parque_Nacional_da_Serra_da_Bocaina_-_denoise.jpg",
 "77/ARG-2016-Aerial-Tierra_del_Fuego_(Ushuaia)–Valle_Carbajal_01.jpg",
 "9b/Austerdalen_LC0364.jpg",
 "0d/Baobab_(Adansonia_digitata),_parque_nacional_Makgadikgadi_Pans,_Botsuana,_2018-07-30,_DD_03-08_PAN.jpg",
 "c6/Barranco_Valle_de_la_Fuente_-_Fuerteventura.jpg",
 "20/Berchtesgaden_02.jpg",
 "02/Berdorf_(LU),_Hohllay_--_2015_--_6097-101.jpg",
 "b0/Bergtocht_van_Gimillan_(1805m.)_naar_Colle_Tsa_Sètse_in_Cogne_Valley_(Italië)._Waterval_boven_Gimillan_gedeeltelijk_in_de_mist_03.jpg",
 "bc/Bergtocht_van_Prasüras,_door_het_Val_Trupchun_naar_Alp_Purcher_18-09-2019._(actm.)_07.jpg",
 "1c/Bergtocht_van_Vens_naar_Bettex_in_Valle_d'Aosta_(Italië)._Bomen_langs_bergpad_in_dichte_mist_04.jpg",
 "ba/Bergtocht_van_Vens_naar_Bettex_in_Valle_d'Aosta_(Italië)._Bomen_langs_bergpad_in_dichte_mist_09.jpg",
 "c3/Bieszczady_-_sunrise_from_Chatka_Puchatka_(2).jpg",
 "25/Blassenstein_Erlauftal_mit_Nebel_02_Panorama.JPG",
 "25/Bosque_de_Piedra,_provincia_de_Varna,_Bulgaria,_2016-05-27,_DD_73.jpg",
 "a6/Breil-Brigels,_Lag_da_Breil-_Flem._23-09-2022._(d.j.b)_04.jpg",
 "fa/Breil-Brigels._(actm)_02.jpg",
 "1f/Cabaña_subterránea_en_la_región_de_Búðahraun,_Vesturland,_Islandia,_2014-08-14,_DD_046.JPG",
 "0a/Caldeira,_isla_de_Fayal,_Azores,_Portugal,_2020-07-28,_DD_25-30_PAN.jpg",
 "34/Caldera_Las_Cañadas_mit_Roques_de_García_und_TF-21.jpg",
 "4f/Casal_de_turistas_caminha_em_uma_duna,_enquanto_o_dia_morre_nos_Lençóis_Maranhenses_(edited).jpg",
 "4c/Caseta_cerca_de_Hvolsvöllur,_Suðurland,_Islandia,_2014-08-16,_DD_213.JPG",
 "d3/Catedrales_de_Tara,_Chile,_2016-02-07,_DD_62.JPG",
 "7a/Cavalos_nas_dunas_de_Jericoacora_(edited).jpg",
 "a3/Cañón_Silfra,_Parque_Nacional_de_Þingvellir,_Suðurland,_Islandia,_2014-08-16,_DD_055.JPG",
 "ef/Cerro_Aucanquilcha,_Chile,_2016-02-10,_DD_15.JPG",
 "7a/Cirque_de_Gavarnie,_Haute-Pyrénées,_France.jpg",
 "92/Crepuscular_rays_at_Sunset_near_Waterberg_Plateau.jpg",
 "0e/Crest_dil_Cut_and_Crest_Ault_as_seen_from_Präzer_Höhi_2.jpg",
 "01/Dawn_on_Sète_and_the_Étang_de_Thau.jpg",
 "d4/Dead_Vlei_Tree_central.jpg",
 "f1/Dead_Vlei,_Sossusvlei,_Namibia,_2018-08-06,_DD_086.jpg",
 "00/Desierto_de_Dalí,_Bolivia,_2016-02-02,_DD_107.JPG",
 "f2/Dike_in_Frontignan.jpg",
 "4f/Dry-sand_Zen_garden_made_of_beige_stripes_a_sunny_day_at_Higashiyama_Jisho-ji_Buddhist_temple_Ginkaku-ji_Kyoto_Japan.jpg",
 "6e/Duna_Mayor,_Valle_de_la_Luna,_San_Pedro_de_Atacama,_Chile,_2016-02-01,_DD_173-175_HDR.JPG",
 "44/Dune_de_sable_au_parc_Culturel_De_l'Ahaggar_crop.jpg",
 "84/Dwellings_and_pirogues_on_the_Mekong_bank_of_Don_Det_Laos_at_sunrise_with_pink_clouds.jpg",
 "40/Isla_del_Pescado,_Salar_de_Uyuni,_Bolivia,_2016-02-04,_DD_42.JPG",
 "38/Eisriesenwelt,_Macizos_de_Tennen,_Austria,_2019-05-18,_DD_58.jpg",
 "ad/Ermita_de_la_Virgen_de_la_Mencalilla,_Almazul,_Soria,_España,_2015-12-29,_DD_33.JPG",
 "da/Ermita_de_la_Virgen_de_la_Peña,_LIC_Sierras_de_Santo_Domingo_y_Caballera,_Aniés,_Huesca,_España,_2015-01-06,_DD_08-09_PAN.JPG",
 "58/ET_Afar_asv2018-01_img11_Lake_Karum_area.jpg",
 "cc/Falu_gruva_(by_Pudelek).JPG",
 "29/FCAB_GT22CU_2401_and_2402_with_Cerro_Ascotan.jpg",
 "7e/FCAB_GT22CU_2401,_GT22CU_2501_and_Clyde_GL26C_2005_crossing_Salar_de_Carcote.jpg",
 "5d/Ferrocarril_en_el_salar_de_Carcote,_Chile,_2016-02-09,_DD_70.JPG",
 "0b/Field_of_Iceland_poppies_in_the_flower_garden_near_Cheomseongdae_Observatory_in_Gyeongju_South_Korea.jpg",
 "77/Fiordo_de_Geiranger_desde_Flydalsjuvet,_Noruega,_2019-09-07,_DD_59.jpg",
 "d7/Fisherman_and_pirogue_sailing_on_the_Mekong_a_sunny_afternoon_in_Don_Det_Laos.jpg",
 "a5/Four_dogs_running_at_golden_hour_in_the_countryside_of_Don_Det_Laos.jpg",
 "2d/From_O_Pupers_last_light-3_crop.jpg",
 "5c/Front_view_of_a_stream_with_a_tree_as_vanishing_point,_mountains_and_mist_in_the_countryside_of_Vang_Vieng.jpg",
 "91/Front_view_of_a_wooden_footbridge_over_a_lagoon,_trees_and_mountains_in_Vang_Vieng,_Laos.jpg",
 "d3/Fucus_vesiculosus_at_Lyngen_fjord,_Troms,_Norway,_2015_September.jpg",
 "41/Gasoducto_junto_a_la_B-145,_Chile,_2016-02-09,_DD_32.JPG",
 "2d/Giant_tarpaulin_covering_a_road_under_construction_at_sunrise_with_a_colorful_sky_in_Don_Det_Laos.jpg",
 "92/Glen_Coe_Rainbow.jpg",
 "6d/Granite_boulder_formations_near_the_Monsanto_Castle_at_sunrise,_Aldeia_de_Monsanto,_Portugal_(2)_julesvernex2-3.jpg",
 "f2/Green_and_luminous_paddy_fields_under_dark_clouds,_in_Don_Det.jpg",
 "d4/Grey_clouds_over_the_luminous_paddy_fields_in_Don_Det.jpg",
 "33/Grose_Valley,_NSW,_Australia_-_April_2013.jpg",
 "5c/Guaratiba_morning.jpg",
 "81/Gullfoss,_Suðurland,_Islandia,_2014-08-16,_DD_119.JPG",
 "89/Gullfoss,_Suðurland,_Islandia,_2014-08-16,_DD_123.JPG",
 "5a/Géiseres_del_Tatio,_Atacama,_Chile,_2016-02-01,_DD_36-38_HDR.JPG",
 "cb/Géiseres_Sol_de_Mañana,_Bolivia,_2016-02-02,_DD_56.JPG",
 "0a/Hadrian's_Wall_on_Housesteads_Crags_-_06.jpg",
 "ab/Haut-Languedoc,_Rosis_cf06.jpg",
 "5a/Hills_and_vineyards,_Roquebrun.jpg",
 "b9/Himalayas,_Nepal.jpg",
 "c8/Hvannhagi_9.jpg",
 "6c/Hverarönd_July_2014.JPG",
 "9b/Hverfjall_July_2014.JPG",
 "19/Hydrangea_macrophylla_in_front_of_Seongsan_Ilchulbong_volcano_at_blue_hour_in_Jeju_Island_South_Korea.jpg",
 "e6/Iceberg_in_North_Star_Bay,_Greenland.jpg",
 "1f/Icelandic_Landscape_near_Neskaupstaður_July_2014.JPG",
 "a9/Israel-2013-Aerial_00-Negev-Makhtesh_Ramon.jpg",
 "b6/IT_Pforzheimer_Huette.jpg",
 "af/Khone_Phapheng_Falls,_Si_Phan_Don,_Laos,_widest_waterfall_in_the_world.jpg",
 "13/Klagenfurt_Annabichl_Waltendorfer_Strasse_Hochsitz_im_Morgendunst_04022016_2686.jpg",
 "e4/Kleinarl_Jägersee_20180209.jpg",
 "5c/Komargorod_pond_2013_G3.jpg",
 "b6/Komargorod_pond_2013_G5.jpg",
 "fd/Kosiak_-_Wertatscha_20230714.jpg",
 "30/Kranj_-_panorama_03.jpg",
 "60/Kreta_-_Panorama_bei_Kerá.jpg",
 "05/Kuang_Si_Falls_and_a_turquoise_water_pool_in_Luang_Prabang_province_Laos.jpg",
 "1f/Kuang_Si_Falls_and_its_emerald_water_pools_in_Luang_Prabang_province_Laos.jpg",
 "64/Kuang_Si_Falls_with_submerged_tree_in_turquoise_water_near_Luang_Prabang_Laos.jpg",
 "84/Lac_de_Montriond_06.jpg",
 "a4/Lac_de_Montriond_07.jpg",
 "68/Lac_de_Roy_10.jpg",
 "c9/Lac_des_Mines_d'Or_02.jpg",
 "f4/Lac_des_Mines_d'Or_14.jpg",
 "27/Lagangarbh_cottage_with_Buachaille_Etive_Mòr.jpg",
 "64/Laguna_Honda,_Bolivia,_2016-02-03,_DD_34.JPG",
 "d5/Laguna_Honda,_Bolivia,_2016-02-03,_DD_42.JPG",
 "4c/Laguna_Miscanti,_Chile,_2016-02-08,_DD_32.JPG",
 "33/Lake_Sylvester_during_the_sunrise,_Kahurangi,_New_Zealand.jpg",
 "fb/Landscape_during_Laugavegur_hiking_trail_2-CA_reduced.jpg",
 "8f/Landscape_of_Luang_Prabang_with_a_temporary_wooden_footbridge.jpg",
 "8e/Landscape_with_rainbow_and_the_Old_Bridge_over_the_Nam_Khan_river_in_Luang_Prabang_Laos.jpg",
 "e1/Landscape_with_stormy_clouds_and_a_pirogue_on_the_Mekong_at_golden_hour_in_Si_Phan_Don.jpg",
 "02/Latzfonser_Kreuz_mit_Dolomiten.jpg",
 "85/Le_Ngauruhoe_et_le_Ruapehu_vus_du_sommet_du_Tongariro.jpg",
 "db/Leaning_trees_over_the_grassy_hillock_of_Nodong-ri_tombs_clouds_and_blue_sky_in_Gyeongju_South_Korea.jpg",
 "19/Lech_-_Bürstegg_-_Sitzbank_01.jpg",
 "47/Lech_-_Rauher-Kopf-Scharte_01.jpg",
 "95/Lech_dl_Mandl_sun_Mastle_cun_Secëda.jpg",
 "b4/Lençóis_de_Areia.JPG",
 "bf/Li_Phi_falls_at_dusk_with_colorful_sky_and_clouds_in_Don_Khon_Laos.jpg",
 "c3/Li_Phi_falls_at_dusk_with_colorful_sky_in_Don_Khon_Laos.jpg",
 "81/Li_Phi_falls_at_dusk_with_yellow_sky_in_Don_Khon_Si_Phan_Don_Laos.jpg",
 "bd/Li_Phi_falls_at_sunrise_with_colorful_clouds_in_Don_Khon_Laos.jpg",
 "9d/Li_Phi_falls_at_sunrise_with_white_and_grey_clouds_in_Don_Khon_Laos.jpg",
 "e4/Li_Phi_falls_at_sunset_with_orange_sky_and_a_fishing_boat_in_Don_Khon_Si_Phan_Don_Laos.jpg",
 "8d/Li_Phi_falls_with_colorful_sky_from_elevated_zip_line_platform_at_sunset_in_Don_Khon_Si_Phan_Don_Laos.jpg",
 "49/Lift_Seceda_Gherdëina.jpg"
];
const viewer=$('#windowView'),photo=$('#casement img'),statusText=$('#casement span');
viewer.setAttribute('aria-label',t('manzara','landscape'));
viewer.querySelector('button').setAttribute('aria-label',t('kapat','close'));
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
let request=0;
async function openLandscape(){
 if(viewer.open)return;
 const id=++request;
 photo.removeAttribute('src');photo.parentElement.removeAttribute('href');
 statusText.textContent='…';viewer.showModal();
 let last;
 try{last=sessionStorage.getItem('lastView')}catch{}
 const pool=views.filter(v=>v!==last);
 for(let attempt=0;attempt<5;attempt++){
  const [entry]=pool.splice(Math.floor(Math.random()*pool.length),1);
  const hash=entry.slice(0,2),file=encodeURIComponent(entry.slice(3));
  const url='https://upload.wikimedia.org/wikipedia/commons/thumb/'+hash[0]+'/'+hash+'/'+file+'/1280px-'+file;
  const ok=await new Promise(resolve=>{
   const img=new Image(),timer=setTimeout(()=>resolve(false),5000);
   img.onload=()=>{clearTimeout(timer);resolve(true)};
   img.onerror=()=>{clearTimeout(timer);resolve(false)};
   img.src=url;
  });
  if(!viewer.open||id!==request)return;
  if(ok){
   try{sessionStorage.setItem('lastView',entry)}catch{}
   photo.src=url;photo.parentElement.href=url;
   photo.alt=t('manzara','landscape');statusText.textContent='';return;
  }
 }
 statusText.textContent=t('manzara yüklenemedi','could not load landscape');
}

// Coordinates use one 1200 × 700 stage, including touch targets.
const layout={
 desk:[230,302,740,365,2],case:[3,68,225,599,1],
 1:[712,188,196,167,4],2:[516,37,168,245,1],4:[931,48,247,338,0],
 5:[341,200,98,158,4],6:[524,314,152,44,5],7:[986,337,211,330,6],
 8:[39,108,110,80,3],10:[81,286,117,82,3],9:[38,459,92,92,3]
};
const traces={"1":[[4,76],[25.8,61.8],[26.5,15.7],[86.2,2.6],[96,34],[95.7,63],[82,95.5],[76.5,96.5],[4,80]],"7":[[29,81.1],[44.5,42.9],[42.5,42.5],[46.5,15.7],[54.5,15],[56,8.2],[58.5,8.2],[59,14.6],[65.5,13.9],[62,43.9],[58,43.9],[71,75.4],[69,75.7],[58.5,52.1],[60,91.8],[58,91.8],[56.5,52.9],[55.5,61.4],[53,62.1],[55.5,43.6],[50,43.2],[30,81.4]],"8":[[8.58,8.32],[15,7.91],[24.08,8.32],[24.58,9.95],[38,9.71],[39.58,15.09],[51.42,15.01],[51.83,19.49],[60.33,19.49],[60.5,21.94],[71.67,21.94],[71.92,24.14],[84.67,24.06],[84.83,36.05],[90.92,37.11],[88.5,86.38],[85.83,87.03],[82.5,86.46],[76.92,87.28],[70.08,86.22],[62.5,86.87],[58.33,86.3],[49.92,86.46],[46.33,87.52],[36.92,87.03],[34.25,87.93],[25.83,87.93],[24.42,86.87],[13.67,88.09],[9.58,87.44]],"9":[[7.37,26.66],[12.59,22.81],[22.11,19.38],[31.18,17.56],[29.93,11.88],[30.05,6.96],[59.64,6.85],[69.05,4.82],[78.8,3.75],[84.92,4.6],[87.87,6.32],[89.68,15.63],[90.48,26.87],[89.91,36.4],[87.19,49.57],[86.96,59.42],[85.26,63.49],[79.48,69.91],[70.29,77.09],[50.45,88.54],[43.42,88.54],[39.23,87.26],[28.34,81.48],[12.36,64.78],[9.86,54.5],[7.71,40.47]]};
const matrix=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function loadPhoto(path){
 const img=new Image();img.src=path.startsWith('https:')?path:'/images/'+path;return img.decode().then(()=>img)
}
async function mount(parent,src,cut){

 await Promise.resolve();
 const node=parent.closest('button')||parent;
 const id=node.tagName==='BUTTON'?node.className.slice(1):node.className;
 const [x,y,w,h,z]=layout[id];
 node.style.cssText='left:'+x/12+'%;top:'+y/7+'%;width:'+w/12+'%;height:'+h/7+'%;z-index:'+z;

 let img;
 try{img=await loadPhoto(src)}catch(error){
  if(id!=='7')throw error;
  img=await loadPhoto('room/stand.jpg');cut=true
 }
 const scale=id==='5'?4:Math.min(4,Math.max(2,Math.ceil(devicePixelRatio*area.clientWidth/1200)));
 const c=document.createElement('canvas');c.width=w*scale;c.height=h*scale;
 const ctx=c.getContext('2d',{willReadFrequently:true});
 ctx.scale(scale,scale);
 ctx.imageSmoothingQuality='high';
 function draw(sx,sy,sw,sh,dx=0,dy=0,dw=w,dh=h){ctx.drawImage(img,sx,sy,sw,sh,dx,dy,dw,dh)}
 function clip(points){
  ctx.beginPath();for(const [u,v] of points)ctx.lineTo(u,v);ctx.closePath();ctx.clip()
 }
 if(id==='7'&&!cut){
  const mask=new Path2D();
  for(const contour of [
   [[111,86],[387,83],[388,289],[111,289]],
   [[146,289],[345,289],[345,297],[146,297]],
   [[220,84],[229,32],[264,32],[273,84],[261,84],[253,33],[251,33],[251,84],[241,84],[241,33],[232,84]],
   [[181,296],[192,296],[161,469],[149,469]],
   [[301,296],[312,296],[343,469],[331,469]],
   [[244,296],[252,296],[252,377],[244,377]]
  ]){
   contour.forEach(([a,b],i)=>mask[i?'lineTo':'moveTo']((a-110)*w/280,(b-31)*h/439));mask.closePath()
  }
  ctx.clip(mask);ctx.filter='brightness(.9) sepia(.13) contrast(1.05)';
  draw(img.width*.22,img.height*.062,img.width*.56,img.height*.878);
  parent.append(c);
  node.hit=(x,y)=>{const r=node.getBoundingClientRect();return ctx.isPointInPath(mask,(x-r.left)*c.width/r.width,(y-r.top)*c.height/r.height)};
  return
 }
 if(id==='desk'){
  // Stretch the photographed top separately from the drawer fronts.
  draw(10,111,380,20,0,0,w,68);draw(10,131,380,159,0,68,w,h-68)
 }else if(id==='case'){
  draw(4,6,502,983)
 }else if(id==='2'){
  const frame=await loadPhoto('room/woodframe.webp');
  ctx.drawImage(frame,18,15,687,990,0,0,w,h);
  draw(0,0,img.width,img.height,12,13,w-24,h-26)
 }else if(id==='4')draw(47,113,581,668);
 else if(id==='5')draw(10,24,594,962);
 else if(id==='6')draw(0,0,img.width,img.height);
 else if(id==='10')draw(0,0,img.width,img.height,0,-18,w,h+37);
 else {
  const pts=traces[id],xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
  const u=Math.min(...xs),v=Math.min(...ys),a=Math.max(...xs)-u,b=Math.max(...ys)-v;
  clip(pts.map(([px,py])=>[(px-u)*w/a,(py-v)*h/b]));
  draw(u*img.width/100,v*img.height/100,a*img.width/100,b*img.height/100);
 }
 const W=c.width,H=c.height,data=ctx.getImageData(0,0,W,H),p=data.data;
 for(let k=0;k<W*H;k++){
  const a=k*4,ix=(k%W)/scale,iy=Math.floor(k/W)/scale,lo=Math.min(p[a],p[a+1],p[a+2]),hi=Math.max(p[a],p[a+1],p[a+2]);
  if(((id==='desk'&&(ix<68||ix>w-68||iy>h-102||iy<3))||id==='case')&&lo>105&&hi-lo<40)p[a+3]=0;
  if(id==='5'&&lo>223&&hi-lo<20)p[a+3]=0;
  if(id==='7'&&iy>h*.426&&lo>214&&hi-lo<24)p[a+3]=0;
  if(!p[a+3])continue;
  const l=p[a]*.26+p[a+1]*.62+p[a+2]*.12;
  const light=(id==='desk'?1.26:id==='case'?1.08:id==='7'||id==='4'?.87:1.02)*(1.055-.09*ix/w);
  const d=(matrix[(Math.floor(iy*2)%4)*4+(Math.floor(ix*2)%4)]+.5)/16;
  for(let n=0;n<3;n++){
   const tone=(l+(p[a+n]-l)*.94)*light*[1.04,1,.95][n]+[3,1,2][n];
   p[a+n]=tone*.36+(.64*24)*Math.floor(tone/24+d)
  }
 }
 // Edge-limited luminance sharpening. Ignore transparent neighbours.
 const radius=scale*(id==='desk'?2:1),stride=W*radius;
 const lum=new Uint8Array(W*H);
 for(let i=0;i<lum.length;i++)lum[i]=(p[i*4]+2*p[i*4+1]+p[i*4+2])>>2;
 for(let i=stride+radius;i<lum.length-stride-radius;i++){
  if(i%W<radius||i%W>=W-radius||!p[i*4+3]||!p[(i-radius)*4+3]||!p[(i+radius)*4+3]||!p[(i-stride)*4+3]||!p[(i+stride)*4+3])continue;
  const delta=lum[i]-(lum[i-radius]+lum[i+radius]+lum[i-stride]+lum[i+stride])*.25;
  const gain=Math.max(-20,Math.min(20,delta*(id==='desk'?1.03:.48)));
  for(let n=0;n<3;n++)p[i*4+n]+=gain
 }
 ctx.putImageData(data,0,0);parent.append(c);
 if(id==='desk')drawers(c);
 // Pointer hit testing uses the processed photo's alpha, including the holes in the easel.
 if(node.tagName==='BUTTON'){
  node.hit=(px,py)=>{
   const r=node.getBoundingClientRect(),u=Math.floor((px-r.left)*w/r.width),v=Math.floor((py-r.top)*h/r.height);
   return u>=0&&v>=0&&u<w&&v<h&&p[4*(v*scale*W+u*scale)+3]>60
  }
 }
}
function decor(cls,src){
 const el=document.createElement('div');el.className=cls;area.append(el);mount(el,src)
}
mount($('.desk'),'studio/mahogany-desk.webp');
decor('case','studio/case.webp');

function drawers(source){
 for(const [side,x,width] of [['left',.052,.221],['right',.727,.221]]){
  const b=document.createElement('button'),name=side==='left'?t('sol çekmece','left drawer'):t('sağ çekmece','right drawer');
  b.className='drawer';b.setAttribute('aria-label',name);b.setAttribute('aria-expanded','false');
  b.style.cssText='left:'+(230+740*x)/12+'%;top:'+(302+365*.46)/7+'%;width:'+740*width/12+'%;height:'+365*.275/7+'%;z-index:5';
  const label=document.createElement('span');label.textContent=name;
  const face=document.createElement('canvas');face.width=Math.round(width*source.width);face.height=Math.round(.275*source.height);
  face.getContext('2d').drawImage(source,-Math.round(source.width*x),-Math.round(source.height*.46));
  b.append(label,face);area.append(b);
  b.hit=(x,y)=>{const r=b.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom+(b.classList.contains('open')?.34*r.height:0)};
  const showLight=()=>b.classList.add('lit'),clear=()=>b.classList.remove('lit');
  b.onfocus=showLight;b.onblur=clear;
  b.onclick=()=>b.setAttribute('aria-expanded',String(b.classList.toggle('open')));
  hoverTargets.set(b,{button:b,name,showLight,clear})
 }
}
