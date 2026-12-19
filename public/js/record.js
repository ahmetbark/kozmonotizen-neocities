(()=>{
 const list=window.tenForward||{id:'5WOVORrO7iKTZ9432fkCdj',tracks:[]};
 const player=document.createElement('aside');
 player.id='recordPlayer';const controls=document.createElement('details'),toggle=document.createElement('summary');
 controls.id='musicControls';controls.hidden=true;toggle.textContent='♫';
 toggle.setAttribute('aria-label',t('müzik kontrolleri','music controls'));
 controls.append(toggle,player);
 player.innerHTML='<div><div id="discEmbed"></div></div><footer><a target="_blank" rel="noopener">ten forward ↗</a><button type="button">↻</button><button type="button">×</button></footer>';
 document.body.append(controls);
 const [next,close]=player.querySelectorAll('button'),link=player.querySelector('a');
 link.href='https://open.spotify.com/playlist/'+list.id;
 next.setAttribute('aria-label',t('başka parça','shuffle'));
 close.setAttribute('aria-label',t('durdur','stop'));
 let last='',target,control,ready=false,wanted=false,started=false,uri;
 function choose(){
  const options=list.tracks.filter(id=>id!==last);
  last=options[Math.floor(Math.random()*options.length)]||list.tracks[0];
  return last?'spotify:track:'+last:'spotify:playlist:'+list.id
 }
 function playing(on){
  if(!target)return;
  target.classList.toggle('spinning',on);
  target.setAttribute('aria-pressed',String(on))
 }
 function stop(){
  wanted=false;playing(false);control?.pause();controls.open=false;controls.hidden=true
 }
 function launch(){
  if(!wanted||!ready)return;
  if(started)control.loadUri(uri);
  started=true;control.play()
 }
 uri=choose();
 window.playRecord=b=>{
  target=b;
  if(!b.querySelector('.melody')){
   const notes=document.createElement('i');notes.className='melody';notes.setAttribute('aria-hidden','true');
   for(const symbol of '♪♫♪♬'){const n=document.createElement('i');n.textContent=symbol;notes.append(n)}
   b.append(notes)
  }
  if(started)uri=choose();
  playing(false);controls.hidden=false;wanted=true;launch()
 };
 document.addEventListener('pointerdown',e=>{if(!controls.contains(e.target))controls.open=false});
 window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&wanted&&!document.querySelector('dialog[open]'))stop()
 });
 next.onclick=()=>window.playRecord(target);close.onclick=stop;
 window.addEventListener('pagehide',stop);
 window.addEventListener('edit-record-stop',stop);
 window.onSpotifyIframeApiReady=api=>{
  api.createController(player.querySelector('#discEmbed'),{width:'100%',height:80,uri},c=>{
   control=c;
   c.addListener('ready',()=>{if(ready)return;ready=true;launch()});
   c.addListener('playback_started',()=>{if(!wanted)c.pause();else playing(true)});
   c.addListener('playback_update',({data:d})=>{
    playing(wanted&&!d.isPaused&&!d.isBuffering&&d.position<d.duration)
   })
  })
 };
 const script=document.createElement('script');script.src='https://open.spotify.com/embed/iframe-api/v1';script.async=true;
 script.onerror=()=>{next.hidden=true;link.textContent=t('spotify’da aç ↗','open in spotify ↗')};
 document.head.append(script)
})();