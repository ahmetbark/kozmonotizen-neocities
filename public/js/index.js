// johannes vermeer, the geographer (1669), public domain. https://commons.wikimedia.org/wiki/File:Jan_Vermeer_-_The_Geographer.JPG
const rooms=[
['pencere',4,17,19,53,''],
['kitaplık',38,10,17,18,'<p><a href="https://www.goodreads.com/user/show/171101400-kozmonotizen">goodreads</a></p><p><a href="https://letterboxd.com/kozmonotizen/">letterboxd</a></p>'],
['coğrafyacı',34,31,19,34,''],
['projeler',23,70,36,22,'<p><a href="https://wanderrealm.vercel.app/">wanderrealm</a> · fotoğrafla şehir keşfi</p>'],
['sanat',76,15,20,34,'<p><a href="/sanat/begendiklerim.html?v=atlas1&lang='+document.documentElement.lang+'">beğendiklerim</a></p><p><a href="/sanat/yaptiklarim.html?v=atlas1&lang='+document.documentElement.lang+'">yaptıklarım</a></p>'],
];
const $=s=>document.querySelector(s),area=$('section'),modal=$('dialog');
if(en){
 document.title='kozmonotizen • study';
 area.setAttribute('aria-label','study');
 area.querySelector('img').alt='johannes vermeer, the geographer, 1669';
 $('nav').setAttribute('aria-label','categories');
 $('dialog button').textContent='close ×';
 const names=['window','bookshelf','geographer','projects','art'];
 const words=[['fotoğrafla şehir keşfi','explore cities through photography'],['beğendiklerim','favorites'],['yaptıklarım','my work'],['coğrafyacı','the geographer'],['Tablonun renkli aslı','Original painting in color'],['kamu malı','public domain'],['Oda fikri','Room inspired by'],[' sitesinden esinlendi','']];
 rooms.forEach((r,i)=>{r[0]=names[i];for(const [a,b] of words)r[5]=r[5].replace(a,b)});
 document.querySelectorAll('[data-room]').forEach(b=>b.textContent=names[b.dataset.room]);
}
rooms[2][5]='<p>johannes vermeer · 1669</p><p>'+t('hollanda baroğu. vermeer, bir haritanın üzerine eğilmiş coğrafyacıyı elinde pergelle resmetti. tuval üzerine yağlıboya eser frankfurt’taki städel müzesi’ndedir.','dutch baroque. vermeer depicted a geographer leaning over a map with dividers in hand. the oil painting on canvas is in the städel museum in frankfurt.')+'</p><a href="https://sammlung.staedelmuseum.de/en/work/the-geographer" target="_blank" rel="noopener">'+t('eseri incele','view artwork')+' ↗</a>';
function openRoom(i){
 if(i===5){location.assign(desk+'harita');return}
 if(i===6){location.assign(desk+'merak-random');return}
 if(i===7){toggleMusic();return}
 if(i===0){openLandscape();return}$('article').innerHTML='<h1>'+rooms[i][0]+'</h1>'+rooms[i][5];modal.setAttribute('aria-label',rooms[i][0]);modal.showModal()}
const glow=area.querySelector('img').cloneNode(false);
glow.id='glow';glow.alt='';area.append(glow);
function light(b){
 const r=b.getBoundingClientRect(),g=glow.getBoundingClientRect();
 glow.style.maskImage='radial-gradient(ellipse '+r.width*.78+'px '+r.height*.78+'px at '+(r.left-g.left+r.width/2)+'px '+(r.top-g.top+r.height/2)+'px, black 28%,transparent 100%)';
 glow.classList.add('lit')
}
function dim(){glow.classList.remove('lit')}
function wire(el,b,i){
 el.onpointerenter=el.onfocus=()=>light(b);
 el.onpointerleave=el.onblur=dim;
 el.onclick=()=>{dim();openRoom(i)}
}
const desk='/oda.html?v=atlas1&lang='+document.documentElement.lang+'#';
const shelf=$('#shelf');
for(const [id,label] of [['harita',t('harita','map')],['defter',t('defter','notebook')],['gramofon',t('gramofon','gramophone')],['merak',t('merak kabinesi','cabinet of curiosities')],['ziyaret',t('ziyaretçi defteri','guestbook')]]){
 const link=document.createElement(id==='gramofon'?'button':'a');link.textContent=label;
 if(id==='gramofon'){link.id='gram';link.setAttribute('aria-expanded','false');link.onclick=toggleMusic}
 else link.href=desk+id;
 shelf.append(link)
}
const player=$('#player');
player.innerHTML='<div aria-live="polite"></div><audio controls preload="none"></audio><button>'+t('başka bir plak','another record')+'</button><a target="_blank" rel="noopener">la pianista</a><a href="https://creativecommons.org/licenses/by-sa/3.0/">cc by-sa 3.0</a>';
const sound=player.querySelector('audio');
let previous=-1;
function record(){
 const i=previous<0?Math.floor(Math.random()*3):(previous+1+Math.floor(Math.random()*2))%3;
 previous=i;
 const file='Gnossienne_'+(i+2)+'_%28Satie%29.ogg';
 player.querySelector('div').textContent='erik satie · gnossienne nº '+(i+2);
 player.querySelector('a').href='https://commons.wikimedia.org/wiki/File:'+file;
 sound.src='https://upload.wikimedia.org/wikipedia/commons/'+['c/c8','1/10','e/e9'][i]+'/'+file;
 sound.play().catch(()=>{if(sound.error)player.querySelector('div').textContent=t('kayıt açılamadı','record unavailable')})
}
function toggleMusic(){
 player.hidden=!player.hidden;$('#gram').setAttribute('aria-expanded',String(!player.hidden));
 if(player.hidden)sound.pause();else{record();player.scrollIntoView({block:'nearest'})}
}
sound.onended=record;player.querySelector('button').onclick=record;
rooms.push([t('küre','globe'),52,0,15,14,''],[t('çekmece','drawer'),53,33,12,10,''],[t('kâğıt','paper'),60,85,16,13,'']);
rooms.forEach(([name,x,y,w,h],i)=>{
 const b=document.createElement('button');b.style.cssText='--x:'+x+'%;--y:'+y+'%;--w:'+w+'%;--h:'+h+'%';
 if(i>=5)b.className='secret';b.innerHTML='<span>'+name+'</span>';area.append(b);wire(b,b,i);const link=document.querySelector('[data-room="'+i+'"]');if(link)wire(link,b,i)
});
modal.onclick=e=>{if(e.target===modal)modal.close()};

// https://commons.wikimedia.org/wiki/Category:Featured_pictures_of_landscapes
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
let opening=false;
window.addEventListener('pageshow',()=>{opening=false});
async function openLandscape(){
 if(opening)return;
 opening=true;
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
  if(ok){
   try{sessionStorage.setItem('lastView',entry)}catch{}
   location.assign(url);return;
  }
 }
 opening=false;
 $('article').textContent=t('manzara yüklenemedi. tekrar dene.','could not load the landscape. try again.');
 modal.setAttribute('aria-label',rooms[0][0]);modal.showModal()
}
