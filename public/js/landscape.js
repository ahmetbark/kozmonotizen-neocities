(()=>{
 const vertical=matchMedia('(orientation:portrait)');
 const phone=matchMedia('(max-width:600px), (max-height:600px) and (max-width:1024px), (any-pointer:coarse) and (max-width:1024px), (any-pointer:coarse) and (max-height:1024px)');
 const root=document.documentElement;
 const request=root.requestFullscreen||root.webkitRequestFullscreen;
 const full=()=>document.fullscreenElement||document.webkitFullscreenElement||matchMedia('(display-mode:fullscreen)').matches;
 const hint=document.createElement('dialog'),button=document.createElement('button');
 hint.id='rotatePhone';
 hint.textContent=t('telefonunu yan cevir','turn your phone sideways');
 hint.setAttribute('aria-label',hint.textContent);
 hint.addEventListener('cancel',e=>e.preventDefault());
 button.id='enterFull';button.type='button';button.hidden=true;
 button.textContent=t('tam ekran','full screen');
 const css=document.createElement('style');
 css.textContent=`
 html body dialog#rotatePhone[open]{position:fixed;inset:0;margin:0;width:100%;height:100%;max-width:none;max-height:none;box-sizing:border-box;display:grid;place-items:center;text-align:center;background:#19090e;color:#fae6cc;padding:8vw;border:0;box-shadow:none;font-size:clamp(17px,5vw,25px);line-height:1.55;transform:none;animation:none}
 #rotatePhone::backdrop{background:#19090e}
 html body #enterFull:not([hidden]){display:block;position:fixed;right:12%;bottom:max(6px,env(safe-area-inset-bottom));z-index:2147483646;color:#fae6cc;background:none;border:0;padding:9px 14px;font-size:14px;line-height:1.2;text-shadow:0 1px 4px black,0 0 6px black;cursor:pointer}
 #enterFull[hidden]{display:none!important}
 `;
 document.head.append(css);document.body.append(hint,button);
 let wasVertical=false;
 function refresh(){
  button.hidden=!phone.matches||vertical.matches||!!full()||!request||(document.fullscreenEnabled??document.webkitFullscreenEnabled)===false;
 }
 async function expand(){
  if(!request||full())return;
  try{await request.call(root)}catch{/* Some browsers require an explicit tap. */}
  refresh()
 }
 function update(){
  const portrait=phone.matches&&vertical.matches;
  if(portrait&&!hint.open)hint.showModal();
  if(!portrait&&hint.open)hint.close();
  if(phone.matches&&!vertical.matches&&wasVertical)expand();
  wasVertical=portrait;
  refresh()
 }
 button.onclick=expand;
 hint.onclick=expand;
 for(const media of [vertical,phone])media.addEventListener('change',update);
 for(const name of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(name,refresh);
 window.addEventListener('pageshow',update);
 update()
})();
;(()=>{
 const back=document.querySelector('header a#back,header a#return');
 if(back){
  back.setAttribute('aria-label',t('odaya dön','back to the study'));
  back.textContent='←';
  const all=document.querySelector('main>h1 button[aria-controls=gallery]');
  if(all){
   all.textContent=t('tümü','all');
   document.querySelector('main nav').prepend(all);
  }
  const style=document.createElement('style');
  style.textContent=`
   header>h1,main>h1[hidden],#pageName{display:none!important}
   html body header a:is(#return,#back){
    font-family:Arial,sans-serif!important;font-size:clamp(32px,5svh,46px)!important;
    font-weight:900!important;line-height:1;letter-spacing:0;
    -webkit-text-stroke:1.4px currentColor;text-decoration:none!important;
    min-width:44px;min-height:44px;display:inline-grid;place-items:center
   }`;
  document.head.append(style);
 }
 window.addEventListener('wheel',e=>{
  if(e.ctrlKey&&e.cancelable)e.preventDefault()
 },{capture:true,passive:false});
 window.addEventListener('keydown',e=>{
  if(e.ctrlKey&&['+','=','-','Add','Subtract'].includes(e.key))e.preventDefault()
 },true);
})();