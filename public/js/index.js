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

const $=s=>document.querySelector(s),modal=$('dialog'),area=$('section');
$('#lang').href='?v=room55&lang='+t('en','tr');
$('form button').setAttribute('aria-label',t('kapat','close'));

const query='?v=room55&lang='+document.documentElement.lang;
function show(title,html){
 $('article').innerHTML='<h1>'+title+'</h1>'+html;
 modal.setAttribute('aria-label',title);modal.showModal()
}
modal.onclick=e=>{if(e.target===modal)modal.close()};
const places=[
 [t('projeler','projects'),'/projeler.html'+query,1,'room/terminal.webp',false],
 [t('beğendiklerim','favorites'),'/sanat/begendiklerim.html'+query,2,'studio/gagarin.webp',false],
 [t('pencere','window'),openLandscape,4,'',false],
 [t('harita','map'),'/oda.html?v=forge91&lang='+document.documentElement.lang,5,'',true],
 [t('bilgisel','knowledge'),'/atlas.html'+query,6,'',false],
 [t('yaptıklarım','my work'),'/sanat/yaptiklarim.html'+query,7,'',false],
 ['goodreads','https://www.goodreads.com/user/show/171101400-kozmonotizen',8,'',false],
 ['letterboxd','https://letterboxd.com/kozmonotizen/',9,'',false],
 ['spotify','https://open.spotify.com/user/21vmivdyyzsuog7dige5e6p4y',10,'',false],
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
let editing=false;
const hoverTargets=new Map();
function matchSpot(x,y){
 return [...area.children].reverse().filter(b=>b.hit?.(x,y)).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0]
}
let current;
area.onpointermove=e=>{
 if(editing||e.pointerType==='touch')return;
 if(login.open)return;
 const next=hoverTargets.get(matchSpot(e.clientX,e.clientY));
 if(next!==current){current?.clear();next?.showLight();current=next}
};
area.onpointerleave=()=>{current?.clear();current=null};
area.onclick=e=>{if(!editing&&e.target===area)matchSpot(e.clientX,e.clientY)?.click()};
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
 finger.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-52%)';
 const next=hoverTargets.get(matchSpot(x,y));
 if(next!==lit){lit?.clear();lit=next;lit?.showLight();finger.firstChild.textContent=lit?.name||""}
 const label=finger.firstChild,edge=label.offsetWidth/2+6;
 label.style.left=(finger.offsetWidth/2+Math.max(edge,Math.min(innerWidth-edge,x))-x)+"px";
 label.style.bottom=y<72?"-44px":"100%";
}
function release(){
 if(!contact)return;
 finger.firstChild.textContent='';finger.classList.remove('visible');lit?.clear();lit=null;contact=null;
}
document.addEventListener('touchstart',e=>{
 if(e.target.closest('#roomAdmin,header'))return;
 if(editing)return;
 if(login.open||e.touches.length!==1||modal.open||viewer.open){release();return}
 const t=e.touches[0];
 if(t.clientX<9||t.clientX>innerWidth-9){release();return}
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
 if(login.open)login.close();if(editing)$('#cancelRoom').click();if(modal.open)modal.close();
 if(viewer.open)viewer.close();
 for(const hit of hoverTargets.values())hit.clear();
}
window.addEventListener('pagehide',resetStudy);
window.addEventListener('pageshow',e=>{if(e.persisted&&!editing)resetStudy()});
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
const portraitMedia=matchMedia('(orientation:portrait) and (max-width:1024px)');
const portrait=portraitMedia.matches;
const compact=portrait||matchMedia('(any-pointer:coarse)').matches||CSS.supports('-webkit-touch-callout','none');
document.body.classList.toggle('portrait',portrait);
document.body.classList.toggle('compact',compact);
function adaptScreen(){
 if(portraitMedia.matches!==portrait&&!editing&&!login.open&&!modal.open&&!viewer.open)location.reload()
}
portraitMedia.addEventListener('change',adaptScreen);
for(const el of [modal,viewer])el.addEventListener('close',adaptScreen);
const layout=portrait?{
 desk:[6,647,528,271,2],case:[40,232,163,349,1],
 1:[335,561,150,131,4],2:[51,9,145,201,1],4:[278,9,218,245,0],
 5:[76,581,89,112,4],6:[233,657,74,33,5],7:[302,222,162,341,6],
 8:[59,267,105,53,3],10:[85,403,99,52,3],9:[65,514,83,59,3]
}:{
 desk:[228,280,744,387,2],case:[2,47,219,620,1],
 1:[715,182,190,166,4],2:[515,26,170,235,1],4:[946,9,223,287,0],
 5:[331,183,124,157,4],6:[562,292,76,48,5],7:[989,247,198,420,6],
 8:[26,119,140,72,3],10:[48,358,139,74,3],9:[42,556,110,93,3]
};
const localPhotos={"4":"room/mountain-39.png","5":"room/globe-39.avif","6":"room/journal-41.avif","7":"room/easel-39.jpg","8":"room/books-39.jpg","9":"room/sony-39.avif","10":"room/tivoli-39.avif","case":"room/shelves-41.avif"};
const photos={
 "4": "https://wallpapers.com/images/hd/window-with-mountain-view-png-pnl-vyaxggvae8dczqti.png",
 "5": "https://globestore.com/cdn/shop/files/replogle-compass-rose-12-inch-antique-ocean-raised-relief-desktop-globe-desk-globes-36518-4528439.jpg?crop=center&height=1200&v=1768348628&width=1200",
 "6": "https://www.griersonstudio.com.au/cdn/shop/products/Horween-English-Tan_Inside_Pioneer-Journal_Frame-of-Mind_06823e3a-3629-4240-95b8-9dbe62ea4bb5.jpg?v=1611649565&width=1946",
 "7": "https://www.jerrysartarama.com/media/catalog/product/cache/ecb49a32eeb5603594b082bd5fe65733/m/i/mirage-all-media-adjustable-studio-easel-w-canvas-horizontal-62304.jpg",
 "8": "https://a.1stdibscdn.com/collection-of-ten-french-18th-century-leather-books-for-sale/1121189/f_191966821590483874641/19196682_master.jpg",
 "9": "https://www.gilandroyprops.tv/cdn/shop/files/1N9A3074.jpg?v=1732128726",
 "10": "https://tivoliaudio.com/cdn/shop/products/m1-walnut-beige-1_2048x.jpg?v=1762526226",
 "desk": "https://a.1stdibscdn.com/traditional-vintage-hekman-oak-tooled-leather-top-executive-office-desk-60-for-sale/f_53432/f_283283121650520827559/f_28328312_1650520829694_bg_processed.jpg",
 "case": "https://www.mocka.com.au/cdn/shop/files/T04796_deepetch_Low_01.jpg?v=1779889655&width=2040"
};
Object.assign(photos,{"6":"https://cdn.shopify.com/s/files/1/0799/5428/0729/files/SM-3468BK_B_FR_3367.jpg?v=1779896266","7":"https://unistframe.ru/upload/iblock/53b/53b3769644e7cc4ac88ad52ffaa6a657.jpg","case":"https://dutchcraftfurniture.com/cdn/shop/files/36x60ShakerBookcase-Cherry-Michael_sCherry.jpg?v=1706650145&width=5760"});

photos[7]='https://www.jerrysartarama.com/media/catalog/product/cache/ecb49a32eeb5603594b082bd5fe65733/m/i/mirage-all-media-adjustable-studio-easel-w-canvas-horizontal-62304.jpg';
const pc=[[4,76],[25.8,61.8],[26.5,15.7],[86.2,2.6],[96,34],[95.7,63],[82,95.5],[76.5,96.5],[4,80]];
function loadPhoto(path){
 const img=new Image();img.referrerPolicy='no-referrer';img.src=path.startsWith('https:')?path:'/images/'+path;return img.decode().then(()=>img).catch(()=>{if(img.naturalWidth)return img;throw Error(path)})
}
async function mount(parent,src){
 await Promise.resolve();
 const node=parent.closest('button')||parent;
 const id=node.tagName==='BUTTON'?node.className.slice(1):node.className;
 node.dataset.room=id;
 const [x,y,w,h,z]=layout[id];
 place(node,positions[id]);
 let img;
 try{img=await loadPhoto(localPhotos[id]||photos[id]||src)}
 catch(error){if(!photos[id])throw error;img=await loadPhoto(photos[id])}
 const scale=compact?2:Math.min(4,Math.max(3,Math.ceil(devicePixelRatio*area.clientWidth/1200)));
 const c=document.createElement('canvas');c.width=w*scale;c.height=h*scale;
 const ctx=c.getContext('2d');ctx.scale(scale,scale);ctx.imageSmoothingQuality='high';
 const mask=new Path2D();
 function cut(box,shapes=[],unit=300){
  const [l,t,r,b]=box;
  if(!shapes.length)mask.rect(0,0,w,h);
  for(const contour of shapes){
   contour.forEach(([a,b1],i)=>mask[i?'lineTo':'moveTo']((a-l)*w/(r-l),(b1-t)*h/(b-t)));mask.closePath()
  }
  ctx.clip(mask,'evenodd');
  ctx.drawImage(img,l*img.width/unit,t*img.height/unit,(r-l)*img.width/unit,(b-t)*img.height/unit,0,0,w,h)
 }
 if(id==='desk'){
  cut([7,71,293,229],[[[8,104],[42,72],[256,73],[292,104],[291,107],[284,108],[271,208],[280,216],[278,226],[201,226],[196,220],[185,165],[192,160],[192,140],[105,140],[105,159],[112,163],[103,222],[99,227],[21,228],[18,217],[26,208],[15,108],[8,106]]])
 }else if(id==='case'){
  // Rectify the photographed front, keeping the rear panel and original wood grain.
  mask.rect(0,0,w,h);
  const S=img.width/300;
  for(let i=0;i<c.width;i++){
   const t=i/c.width, a=12+2*t, b=287-26*t;
   ctx.drawImage(img,(90+134*t)*S,a*S,Math.max(1,134*S/c.width),(b-a)*S,i/scale,0,1/scale,h)
  }
 }else if(id==='1')cut([4,2.6,96,96.5],[pc],100);
 else if(id==='2'){
  const frame=await loadPhoto('room/woodframe.webp');
  ctx.drawImage(frame,18,15,687,990,0,0,w,h);
  ctx.drawImage(img,12,13,w-24,h-26);mask.rect(0,0,w,h)
 }else if(id==='4')cut([29,7,272,215],[[[30,8],[270,8],[270,204],[271,205],[271,214],[30,212]]]);
 else if(id==='5'){
  mask.ellipse(w*.53,h*.394,w*.464,h*.372,0,0,2*Math.PI);
  mask.moveTo(w*.33,h*.045);mask.bezierCurveTo(-w*.13,h*.21,-w*.09,h*.68,w*.49,h*.78);
  mask.lineTo(w*.51,h*.76);mask.bezierCurveTo(-w*.04,h*.65,-w*.07,h*.24,w*.36,h*.073);mask.closePath();
  for(const shape of [[[148,225],[170,225],[170,253],[202,281],[158,291],[116,281],[149,254]],[[100,8],[113,4],[122,12],[105,19]]]){
   shape.forEach(([u,v],i)=>mask[i?'lineTo':'moveTo']((u-35)*w/231,(v-3)*h/294));mask.closePath()
  }
  mask.moveTo(w*.835,h*.93);mask.ellipse(w*.54,h*.93,w*.295,h*.053,0,0,Math.PI*2);
  mask.moveTo(w*.81,h*.93);mask.ellipse(w*.54,h*.93,w*.27,h*.039,0,0,Math.PI*2,true);
  ctx.clip(mask);ctx.drawImage(img,35*img.width/300,3*img.height/300,231*img.width/300,294*img.height/300,0,0,w,h)
 }else if(id==='6')cut([35,3,264,296],[[[45,4],[258,5],[263,11],[260,286],[254,295],[45,294],[42,287],[42,9]]].concat(Array.from({length:22},(_,i)=>[[35,13+i*13],[42,13+i*13],[42,15+i*13],[35,15+i*13]])));
 else if(id==='7'){
  const parts=[[[148,5],[152,5],[152,27],[168,27],[168,34],[173,34],[173,38],[219,38],[219,131],[174,131],[174,155],[176,155],[176,225],[181,278],[184,278],[184,295],[180,295],[179,285],[120,285],[116,295],[112,295],[113,279],[117,279],[123,225],[123,155],[126,155],[126,131],[81,131],[81,38],[125,38],[125,34],[131,34],[131,27],[148,27]]];
  for(const [l,r,t,b] of [[130,142,143,175],[158,170,143,175],[132,142,189,210],[158,168,189,210],[131,142,223,244],[158,169,223,244],[125,173,270,279]])parts.push([[l,t],[r,t],[r,b],[l,b]]);
  cut([80,4,220,296],parts)
 }else if(id==='8')cut([14,80,285,221],[[[15,84],[284,84],[278,219],[21,219]]]);
 else if(id==='9')cut([43,54,258,242],[[[44,63],[51,55],[255,55],[257,63],[255,223],[238,235],[221,241],[81,241],[52,225],[47,220]]]);
 else if(id==='10')cut([1,1,299,211]);
 // Remove neutral studio backdrops remaining inside the cut lines.
 if(['desk','case','7','5','9','8'].includes(id)&&img.src.startsWith(location.origin+'/')){
  const data=ctx.getImageData(0,0,c.width,c.height),p=data.data;
  for(let i=0;i<p.length;i+=4){
   if(!p[i+3])continue;
   const row=(i/4/c.width)/c.height;
   if(id==='7'&&row<.438&&row>.11)continue;
   const low=Math.min(p[i],p[i+1],p[i+2]);
   if(low>185&&Math.max(p[i],p[i+1],p[i+2])-low<25)p[i+3]*=Math.max(0,(226-low)/41)
  }
  ctx.putImageData(data,0,0)
 }
 if(compact&&img.src.startsWith(location.origin+'/')){
  const bitmap=ctx.getImageData(0,0,c.width,c.height),pixels=bitmap.data;
  const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  const tones=[[14,56,99,143,186,232,255],[9,43,84,128,173,214,246],[23,46,77,117,156,199,226]];
  for(let i=0;i<pixels.length;i+=4){
   if(!pixels[i+3])continue;
   const n=i/4,dx=Math.floor((n%c.width)/scale),dy=Math.floor(n/c.width/scale);
   const offset=(bayer[(dy%4)*4+dx%4]-7.5)*3.1;
   const lum=pixels[i]*.213+pixels[i+1]*.715+pixels[i+2]*.072;
   for(let a=0;a<3;a++){
    const value=pixels[i+a]*1.18-lum*.18+offset;
    pixels[i+a]=tones[a][Math.max(0,Math.min(6,Math.floor(value*7/256)))]
   }
  }
  ctx.putImageData(bitmap,0,0)
 }
 parent.append(c);
 if(id==='desk')drawers(c);
 node.hit=(px,py)=>{
  const r=node.getBoundingClientRect();
  return ctx.isPointInPath(mask,(px-r.left)*c.width/r.width,(py-r.top)*c.height/r.height,id==='7'?'evenodd':'nonzero')
 }
}
function decor(cls,src){
 const el=document.createElement('div');el.className=cls;area.append(el);mount(el,src)
}
mount($('.desk'),'');
decor('case','');
function drawers(source){
 // Photographs cropped and dithered. Credits and licenses: /drawer-credits.txt
 const common='https://upload.wikimedia.org/wikipedia/commons/';
 for(const [left,x] of [[true,.300],[false,.511]]){
  const b=document.createElement('button'),name=left?t('sol çekmece','left drawer'):t('sağ çekmece','right drawer');
  b.className='drawer';b.drawer=[x,.249,.189,.092];b.setAttribute('aria-label',name);b.setAttribute('aria-expanded','false');
  alignDrawer(b);
  const label=document.createElement('span');label.textContent=name;
  const face=document.createElement('canvas');face.width=Math.round(.189*source.width);face.height=Math.round(.092*source.height);
  face.getContext('2d').drawImage(source,-Math.round(source.width*x),-Math.round(source.height*.249));
  const inside=document.createElement('div');inside.className='inside';inside.setAttribute('aria-hidden','true');
  const tray=new Image(),item=new Image();tray.className='tray';item.className=left?'wallet':'prop';
  tray.alt='';item.alt=left?t('cüzdan','wallet'):t('tabanca','revolver');
  for(const photo of [tray,item])photo.referrerPolicy='no-referrer';
  const loadInside=()=>{if(tray.src)return;tray.src=common+'8/8f/Wooden_Tray.jpg';item.src=common+(left?'c/ce/Leather_bi-fold_wallet_by_Eugene_Pik_%282021%29_04.jpg':'b/b8/Colt_Police_Positive_Special.png')};
  inside.append(tray,item);b.append(label,inside,face);area.append(b);
  b.hit=(x,y)=>{const r=b.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom+(b.classList.contains('open')?2.35*r.height:0)};
  const showLight=()=>b.classList.add('lit'),clear=()=>b.classList.remove('lit');
  b.onfocus=showLight;b.onblur=clear;
  let wallet;
  if(left){
   wallet=document.createElement('button');wallet.className='walletEntry';wallet.hidden=true;
   const title=t('cüzdan','wallet');
   wallet.setAttribute('aria-label',title);wallet.innerHTML='<span>'+title+'</span>';wallet.style.zIndex=100003;area.append(wallet);
   const clear=()=>{wallet.classList.remove('lit');item.classList.remove('turn')};
   const showLight=()=>{wallet.classList.add('lit');item.classList.add('turn')};
   wallet.onfocus=showLight;wallet.onblur=clear;wallet.onclick=()=>{clear();askPassword()};
   wallet.hit=(x,y)=>{if(wallet.hidden||!b.classList.contains('open'))return false;
    const r=inside.getBoundingClientRect();return x>=r.left+r.width*.15&&x<=r.right-r.width*.15&&y>=r.top+r.height*.14&&y<=r.bottom-r.height*.14};
   hoverTargets.set(wallet,{name:title,button:wallet,clear,showLight})
  }
  b.onclick=()=>{const open=b.classList.toggle('open');
   if(wallet){wallet.hidden=!open;const [dx,dy,dw,dh]=positions.desk;
    place(wallet,[dx+dw*(x+.029),dy+dh*.279,dw*.132,dh*.156,100003])}
  if(open)loadInside();b.style.zIndex=open?100002:positions.desk[4]+1;b.setAttribute('aria-expanded',String(open));inside.setAttribute('aria-hidden',String(!open))};
  hoverTargets.set(b,{button:b,name,showLight,clear})
 }
}
const stageW=portrait?540:1344,stageH=portrait?960:784;
if(!portrait)for(const p of Object.values(layout)){p[0]+=72;p[1]+=42}
const key=portrait?'ahmet-room-portrait-1':'ahmet-room-43',ids=Object.keys(layout),copy=o=>JSON.parse(JSON.stringify(o));
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const destinations=[['','—'],['/projeler.html',t('projeler','projects')],['/sanat/begendiklerim.html',t('beğendiklerim','favorites')],['/sanat/yaptiklarim.html',t('yaptıklarım','my work')],['/oda.html',t('harita','map')],['/atlas.html',t('bilgisel','knowledge')],['/',t('ana sayfa','home')]];
const limitAxis=(n,w,end)=>clamp(n,Math.min(24,w)-w,end-Math.min(w,24));
function decodeRoom(s){
 try{
  const parsed=JSON.parse(s),legacy=Array.isArray(parsed),list=legacy?parsed:parsed.coords;
  if(list.length!==ids.length||Boolean(parsed.portrait)!==portrait)return;
  const next=copy(layout);
  function check(a){
   if(!Array.isArray(a)||![4,5].includes(a.length)||!a.every(Number.isFinite))throw Error();
   const [x,y,w,h]=a;
   if(w<12||h<12||w>stageW*3||h>stageH*3||x+w<1||y+h<1||x>=stageW||y>=stageH||(a.length===5&&(!Number.isInteger(a[4])||a[4]<0||a[4]>100000)))throw Error()
  }
  ids.forEach((id,i)=>{const a=list[i];if(legacy){a[0]+=72;a[1]+=42}check(a);next[id]=a.length===5?a:[...a,layout[id][4]]});
  const extra={};
  for(const [id,o] of Object.entries(parsed.photos||{})){
   if(!/^pic[0-9]+$/.test(id)||!/^data:image\/(webp|png|jpeg);base64,[a-zA-Z0-9+/=]+$/.test(o.src)||!destinations.some(d=>d[0]===o.link))return;
   check(o.rect);next[id]=o.rect.length===5?o.rect:[...o.rect,10];extra[id]={src:o.src,link:o.link}
  }return {pos:next,extra}
 }catch{}
}
function savedRoom(){try{return decodeRoom(localStorage.getItem(key))}catch{}}
const initial=decodeRoom(new URLSearchParams(location.hash.slice(1)).get('room'))||savedRoom();
let positions=initial?.pos||copy(layout),extras=initial?.extra||{};
const encodeRoom=()=>JSON.stringify({portrait,coords:ids.map(id=>positions[id].slice(0,5)),photos:Object.fromEntries(Object.entries(extras).map(([id,o])=>[id,{...o,rect:positions[id].slice(0,5)}]))});
function place(el,[x,y,w,h,z]){
 Object.assign(el.style,{left:x*100/stageW+'%',top:y*100/stageH+'%',width:w*100/stageW+'%',height:h*100/stageH+'%',zIndex:z})
}
function alignDrawer(el){
 const [x,y,w,h]=positions.desk,[a,b,c,d]=el.drawer;
 place(el,[x+a*w,y+b*h,c*w,d*h,el.classList.contains('open')?100002:positions.desk[4]+1])
}

function syncPhotos(picker){
 for(const b of area.querySelectorAll('.added')){
  if(extras[b.dataset.room])continue;
  hoverTargets.delete(b);picker?.querySelector('[value="'+b.dataset.room+'"]')?.remove();b.remove()
 }
 Object.entries(extras).forEach(([id,o],i)=>{
  let b=area.querySelector('[data-room="'+id+'"]');
  const title=t('fotoğraf ','photo ')+(i+1);
  if(!b){
   
   b=document.createElement('button');b.dataset.room=id;b.className='added';
   const img=new Image();img.alt='';img.className='photo';img.src=o.src;
   b.append(document.createElement('span'),img);area.append(b);
   b.hit=(x,y)=>{const r=b.getBoundingClientRect();return !!(editing||extras[id]?.link)&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom};
   b.onclick=()=>{if(!editing&&extras[id]?.link)location.assign(extras[id].link+query)};
   const clear=()=>b.classList.remove('lit'),showLight=()=>b.classList.add('lit');
   b.onfocus=showLight;b.onblur=clear;hoverTargets.set(b,{button:b,clear,showLight})
  }
  const name=destinations.find(d=>d[0]===o.link)?.[1];
  if(picker){
   if(!picker.querySelector('[value="'+id+'"]'))picker.add(new Option(title,id));
   picker.querySelector('[value="'+id+'"]').textContent=title
  }
  b.firstChild.textContent=o.link?name:'';b.setAttribute('aria-label',o.link?name:title);
  b.tabIndex=o.link?0:-1;hoverTargets.get(b).name=o.link?name:''
 })
}

const sectionKey=portrait?'portrait':'desktop';
let legacy=savedRoom(),loaded=false;
async function loadShared(){
 if(location.hash.includes('room=')||editing)return;
 try{
 const remote=(await roomAdmin.read(sectionKey))[sectionKey];
 loaded=true;
 if(editing)return;
 if(!remote){
 if(legacy&&roomAdmin.active){await roomAdmin.save({[sectionKey]:JSON.parse(localStorage.getItem(key))});legacy=null}
 return
 }
 legacy=null;
 const s=decodeRoom(JSON.stringify(remote));if(!s)return;
 positions=s.pos;extras=s.extra;
 area.querySelectorAll('.added').forEach(b=>{hoverTargets.delete(b);b.remove()});
 syncPhotos();
 for(const el of area.querySelectorAll('[data-room]'))place(el,positions[el.dataset.room]);
 area.querySelectorAll('.drawer').forEach(alignDrawer)
 }catch(e){console.warn('room sync',e)}
}
loadShared();
window.addEventListener('room-admin-change',()=>{if(loaded&&legacy&&roomAdmin.active)loadShared()});
window.addEventListener('pageshow',e=>{if(e.persisted)loadShared()});
syncPhotos();
for(const el of area.querySelectorAll('.added'))place(el,positions[el.dataset.room]);
const login=document.createElement('dialog');
login.id='walletLogin';login.setAttribute('aria-labelledby','walletTitle');
login.innerHTML='<form><h2 id="walletTitle">'+t('yönetici girişi','admin login')+'</h2><input type="password" required autocomplete="off" aria-label="'+t('şifre','password')+'" placeholder="'+t('şifre','password')+'"><output role="status"></output><button type="button">'+t('iptal','cancel')+'</button><button type="submit">'+t('giriş','sign in')+'</button></form>';
document.body.append(login);
const form=login.querySelector('form'),field=form.querySelector('input'),feedback=form.querySelector('output'),submit=form.querySelector('[type=submit]');
let openEditor,attempt=0;
function launchRoom(){
 if(!roomAdmin.active||editing)return;
 openEditor??=setupEditor(roomAdmin.toolbar);openEditor()
}
function adminChange(){
 if(!roomAdmin.active){if(editing)$('#cancelRoom').click();return}
 if(location.hash==='#editor'){history.replaceState(null,'',location.pathname+location.search);launchRoom()}
}
window.addEventListener('room-admin-change',adminChange);
window.addEventListener('edit-room',launchRoom);
adminChange();
function askPassword(){
 if(roomAdmin.active)return launchRoom();
 if(editing||login.open)return;
 release();current?.clear();current=null;feedback.textContent='';form.reset();submit.disabled=false;login.showModal();field.focus()
}
form.querySelector('[type=button]').onclick=()=>login.close();
login.onclose=()=>{attempt++;form.reset()};
form.onsubmit=async e=>{
 e.preventDefault();if(submit.disabled)return;
 const n=++attempt;

 const pass=new TextEncoder().encode(field.value);field.value='';submit.disabled=true;feedback.textContent='…';
 let html;
 try{
  const material=await crypto.subtle.importKey('raw',pass,'PBKDF2',false,['deriveKey']);
  const k=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:roomAdmin.salt},material,{name:'AES-GCM',length:256},false,['decrypt']);
  if(!login.open||n!==attempt)return;
  await roomAdmin.login(k);html=roomAdmin.toolbar
 }catch(err){
  if(login.open&&n===attempt){feedback.textContent=err.name==='OperationError'?t('şifre yanlış','incorrect password'):t('giriş açılamadı','login unavailable');submit.disabled=false;field.focus()}
  return
 }finally{pass.fill(0)}
 if(!login.open||n!==attempt)return;
 login.close();
 openEditor??=setupEditor(html);openEditor()
};
function setupEditor(toolbar){
const bar=document.createElement('aside'),box=document.createElement('aside');
box.id='bounds';box.innerHTML='<i></i>';box.hidden=true;area.append(box);
bar.hidden=true;bar.id='editor';document.body.append(bar);
bar.innerHTML=toolbar;
 $('#rw').max=stageW*3;$('#rh').max=stageH*3;
const fave=document.createElement('button');
fave.textContent=t('beğendiklerim ★','favorites ★');
fave.onclick=()=>{
 if(undo.length&&!confirm(t('kaydedilmemiş oda değişiklikleri silinsin mi?','discard unsaved room edits?')))return;
 location.assign('/sanat/begendiklerim.html'+query)
};
bar.prepend(fave);

const picker=bar.querySelector('select'),size=bar.querySelector('input[type=range]'),note=bar.querySelector('output');
for(const id of ids)picker.add(new Option(id==='case'?t('kitaplık','shelves'):id==='desk'?t('masa','desk'):places.find(p=>p[2]==id)[0],id));
let active='6',before,drag,undo=[];
const layers=document.createElement('span'),rank=document.createElement('span');
layers.id='layers';picker.after(layers);
function layerOrder(){
 return [...area.querySelectorAll('[data-room]')].map(el=>el.dataset.room).filter(id=>positions[id]).sort((a,b)=>positions[a][4]-positions[b][4])
}
for(const [delta,title] of [[-1,t('geriye','backward')],[1,t('öne','forward')]]){
 const btn=document.createElement('button');btn.type='button';btn.textContent=title;
 btn.onclick=()=>{
  const order=layerOrder(),i=order.indexOf(active);
  if(i<0||!order[i+delta])return;
  remember();order.splice(i,1);order.splice(i+delta,0,active);
  order.forEach((id,n)=>positions[id][4]=(n+1)*4);redraw()
 };
 layers.append(btn)
}
layers.insertBefore(rank,layers.lastChild);
const dest=$('#toRoom'),pickFile=$('#fileRoom');
for(const [url,title] of destinations)dest.add(new Option(title,url));
const snapshot=()=>({pos:copy(positions),extra:{...extras},active});
function restore(s){positions=s.pos;extras=s.extra;active=s.active;redraw()}
function redraw(){
 syncPhotos(picker);
 $('#shareRoom').textContent=Object.keys(extras).length?t('düzeni indir','export room'):t('bağlantıyı kopyala','copy link');
 $('#rw').value=positions[active][2];$('#rh').value=positions[active][3];
 $('#targetLabel').hidden=$('#removePhoto').hidden=!extras[active];
 dest.value=extras[active]?.link||'';

 for(const el of area.querySelectorAll('[data-room]'))place(el,positions[el.dataset.room]);
 area.querySelectorAll('.drawer').forEach(alignDrawer);
 place(box,[...positions[active].slice(0,4),100010]);
 const order=layerOrder(),idx=order.indexOf(active);
 rank.textContent=t('katman ','layer ')+(idx+1)+'/'+order.length;
 layers.firstChild.disabled=idx<=0;layers.lastChild.disabled=idx>=order.length-1;
 const [bw,bh]=layout[active]?.slice(2,4)||[180,180];
 size.max=Math.ceil(300*Math.min(stageW/bw,stageH/bh));size.min=1;
 size.value=100*positions[active][2]/(layout[active]?.[2]||180);picker.value=active;
 $('#undoRoom').disabled=!undo.length;dockTools()
}
function remember(){undo.push(snapshot());if(undo.length>80)undo.shift()}
const fold=document.createElement('button');
fold.type='button';fold.id='foldTools';fold.hidden=true;document.body.append(fold);
const quick=document.createElement('button');
quick.type='button';quick.id='quickSave';quick.hidden=true;quick.textContent=t('kaydet','save');
quick.onclick=()=>$('#saveRoom').click();fold.after(quick);
function dockTools(){
 if(!editing||bar.hidden)return;
 const r=box.getBoundingClientRect();
 bar.classList.toggle('dockTop',r.top+r.bottom>innerHeight+46)
}
window.addEventListener('resize',dockTools);
function toolsOpen(open){
 quick.hidden=open||!editing;
 bar.hidden=!open;dockTools();
 fold.textContent=open?t('gizle','hide'):t('araçlar','tools');
 fold.setAttribute('aria-expanded',String(open));
 fold.setAttribute('aria-controls','editor')
}
fold.onclick=()=>toolsOpen(bar.hidden);
function startEditor(){
 if(editing)return;
 editing=true;release();current=null;before=snapshot();undo=[];
 for(const h of hoverTargets.values())h.clear();
 area.querySelectorAll('.drawer.open').forEach(b=>b.onclick());
 document.body.classList.add('editing');fold.hidden=box.hidden=false;toolsOpen(false);
 note.textContent=(portrait?t('mobil · ','mobile · '):t('masaüstü · ','desktop · '))+t('sürükle · iki parmakla boyutlandır','drag · pinch to resize');
 redraw()
}
function finish(){
 editing=false;stopGesture();quick.hidden=fold.hidden=bar.hidden=box.hidden=true;document.body.classList.remove('editing');redraw();adaptScreen()
}
picker.onchange=()=>{active=picker.value;redraw()};
function resizeFrom(base,factor,center){
 const [x,y,w,h,z]=base;
 factor=clamp(factor,Math.max(12/w,12/h),Math.min(stageW*3/w,stageH*3/h));
 const W=Math.round(w*factor),H=Math.round(h*factor);
 positions[active]=[limitAxis(Math.round(x+(center?(w-W)/2:0)),W,stageW),limitAxis(Math.round(y+(center?(h-H)/2:0)),H,stageH),W,H,z];redraw()
}
let sliding;
size.oninput=()=>{if(!sliding){remember();sliding=positions[active]}resizeFrom(sliding,size.value/100*(layout[active]?.[2]||180)/sliding[2],true)};
size.onchange=()=>sliding=null;
const fingers=new Map();
let pinch=null,prior=null;
function stopGesture(){
 fingers.clear();pinch=null;drag=null;prior=null;
 document.body.classList.remove('room-drag')
}
function distance(){
 const [a,b]=fingers.values();
 return Math.hypot(a.x-b.x,a.y-b.y)
}
area.addEventListener('pointerdown',e=>{
 if(!editing||e.button!==0)return;
 const r=area.getBoundingClientRect(),x=(e.clientX-r.left)*stageW/r.width,y=(e.clientY-r.top)*stageH/r.height;
 const touch=e.pointerType==='touch';
 if(touch){
  if(fingers.size>=2)return;
  e.preventDefault();area.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(fingers.size===2){
   const [a,b]=fingers.values(),mx=((a.x+b.x)/2-r.left)*stageW/r.width,my=((a.y+b.y)/2-r.top)*stageH/r.height;
   const [l,t,w,h]=positions[prior]||positions[active];
   if(prior&&!drag?.changed&&mx>=l&&mx<=l+w&&my>=t&&my<=t+h)active=prior;
   pinch={base:positions[active].slice(),distance:Math.max(4,distance()),changed:!!drag?.changed};
   drag=null;redraw();return
  }
  prior=active
 }else if(!e.isPrimary||fingers.size)return;
 const corner=e.target===box.firstChild;
 if(!corner){
  const target=matchSpot(e.clientX,e.clientY);
  const found=target?(target.dataset.room||'desk'):Object.keys(positions).filter(id=>{const [a,b,w,h]=positions[id];return x>=a&&x<=a+w&&y>=b&&y<=b+h}).sort((a,b)=>positions[b][4]-positions[a][4])[0];
  if(!found)return;
  active=found;redraw()
 }
 e.preventDefault();area.setPointerCapture(e.pointerId);
 drag={base:positions[active],px:e.clientX,py:e.clientY,unit:stageW/r.width,corner,id:e.pointerId}
});
area.addEventListener('pointermove',e=>{
 if(!editing)return;
 if(fingers.has(e.pointerId)){
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pinch){
   const d=distance();
   if(!pinch.changed){if(Math.abs(d-pinch.distance)<2)return;remember();pinch.changed=true}
   toolsOpen(false);document.body.classList.add('room-drag');
   resizeFrom(pinch.base,d/pinch.distance,true);return
  }
 }
 if(!drag||drag.id!==e.pointerId)return;
 const [x,y,w,h,z]=drag.base,dx=(e.clientX-drag.px)*drag.unit,dy=(e.clientY-drag.py)*drag.unit;
 if(!drag.changed){if(Math.abs(dx)+Math.abs(dy)<1)return;remember();drag.changed=true;toolsOpen(false);document.body.classList.add('room-drag')}
 if(drag.corner)resizeFrom(drag.base,1+(w*dx+h*dy)/(w*w+h*h),false);
 else{positions[active]=[limitAxis(Math.round(x+dx),w,stageW),limitAxis(Math.round(y+dy),h,stageH),w,h,z];redraw()}
});
for(const type of ['pointerup','pointercancel','lostpointercapture'])area.addEventListener(type,e=>{
 if(!fingers.delete(e.pointerId)&&drag?.id!==e.pointerId)return;
 if(!fingers.size)stopGesture();
 else{pinch=null;drag=null;prior=active}
});
window.addEventListener('blur',stopGesture);
area.addEventListener('click',e=>{if(editing){e.preventDefault();e.stopImmediatePropagation()}},true);
$('#undoRoom').onclick=()=>{if(undo.length)restore(undo.pop())};
$('#resetRoom').onclick=()=>{remember();restore({pos:copy(layout),extra:{},active:'6'})};
$('#cancelRoom').onclick=()=>{restore(before);finish()};
$('#saveRoom').onclick=async()=>{
 const data=encodeRoom();
 try{await roomAdmin.save({[sectionKey]:JSON.parse(data)})}catch{toolsOpen(true);note.textContent=t('kaydedilemedi · tekrar dene','save failed · retry');return}
 try{localStorage.setItem(key,data)}catch{}
 if(location.hash.startsWith('#room='))history.replaceState(null,'',location.pathname+location.search);
 finish()
};
$('#shareRoom').onclick=async()=>{
 if(Object.keys(extras).length){
  const a=document.createElement('a');a.download=portrait?'oda-mobil.json':'oda.json';a.href=URL.createObjectURL(new Blob([encodeRoom()],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);note.textContent=t('fotoğraflı düzen dosya olarak indirildi','room with photos exported');return
 }
 const link=location.origin+location.pathname+'?v=room55#room='+encodeURIComponent(encodeRoom());
 try{await navigator.clipboard.writeText(link);note.textContent=t('bağlantı kopyalandı','link copied')}catch{prompt(t('bağlantı','link'),link)}
};
document.addEventListener('keydown',e=>{
 if(!editing)return;
 if(e.key==='Escape')$('#cancelRoom').click();
 if(e.target.matches('input,select'))return;
 const step=e.shiftKey?10:1,d={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]}[e.key];
 if(!d)return;e.preventDefault();remember();
 const p=positions[active];p[0]=limitAxis(p[0]+d[0],p[2],stageW);p[1]=limitAxis(p[1]+d[1],p[3],stageH);redraw()
});
for(const [sel,idx,max] of [['#rw',2,stageW],['#rh',3,stageH]]){
 $(sel).onchange=e=>{
  remember();const p=positions[active],v=clamp(Math.round(+e.target.value||p[idx]),12,max*3);
  p[idx-2]=limitAxis(Math.round(p[idx-2]+(p[idx]-v)/2),v,max);p[idx]=v;redraw()
 }
}
dest.onchange=()=>{remember();extras[active]={...extras[active],link:dest.value};redraw()};
$('#removePhoto').onclick=()=>{remember();delete positions[active];delete extras[active];active='6';redraw()};
$('#addPhoto').onclick=()=>pickFile.click();
pickFile.onchange=async()=>{
 const file=pickFile.files[0];pickFile.value='';if(!file)return;
 try{
  const im=await createImageBitmap(file);if(!editing){im.close();return}
  const c=document.createElement('canvas'),s=Math.min(1,1440/Math.max(im.width,im.height));
  c.width=Math.max(1,Math.round(im.width*s));c.height=Math.max(1,Math.round(im.height*s));
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);im.close();
  const src=c.toDataURL('image/webp',.9);
  remember();active='pic'+Date.now();extras[active]={src,link:''};
  const w=clamp(Math.round(220*c.width/c.height),12,220),h=clamp(Math.round(w*c.height/c.width),12,220);
  positions[active]=[Math.round((stageW-w)/2),Math.round((stageH-h)/2),w,h,Math.max(...Object.values(positions).map(p=>p[4]))+4];redraw();
  note.textContent=t('fotoğraf eklendi · bağlantı listesinden sayfa seç','photo added · choose a destination')
 }catch{note.textContent=t('fotoğraf açılamadı','could not load photo')}
};
return startEditor

}

})();