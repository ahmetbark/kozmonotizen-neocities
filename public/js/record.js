(()=>{
 const list=window.tenForward||{id:'5WOVORrO7iKTZ9432fkCdj',tracks:[]};
 const player=document.createElement('div');
 player.hidden=true;
 player.innerHTML='<div id="discEmbed"></div>';
 document.body.append(player);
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
  wanted=false;playing(false);control?.pause();
 }
 function launch(){
  if(!wanted||!ready)return;
  if(started)control.loadUri(uri);
  started=true;control.play()
 }
 uri=choose();
 window.playRecord=b=>{
  if(wanted){stop();return}
  target=b;
  if(!b.querySelector('.melody')){
   const notes=document.createElement('i');notes.className='melody';notes.setAttribute('aria-hidden','true');
   for(const symbol of '♪♫♪♬'){const n=document.createElement('i');n.textContent=symbol;notes.append(n)}
   b.append(notes)
  }
  if(started)uri=choose();
  playing(false);wanted=true;launch()
 };
 window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&wanted&&!document.querySelector('dialog[open]'))stop()
 });
 window.addEventListener('pagehide',stop);
 window.addEventListener('edit-record-stop',stop);
 window.onSpotifyIframeApiReady=api=>{
  api.createController(player.querySelector('#discEmbed'),{width:'100%',height:80,uri},c=>{
   control=c;
   const frame=player.querySelector('iframe');if(frame)frame.loading='eager';
   c.addListener('ready',()=>{if(ready)return;ready=true;launch()});
   c.addListener('playback_started',()=>{if(!wanted)c.pause();else playing(true)});
   c.addListener('playback_update',({data:d})=>{
    if(d.duration>0&&d.position>=d.duration&&d.isPaused)wanted=false;
    playing(wanted&&!d.isPaused&&!d.isBuffering&&d.position<d.duration)
   })
  })
 };
 const script=document.createElement('script');script.src='https://open.spotify.com/embed/iframe-api/v1';script.async=true;
 document.head.append(script)
})();