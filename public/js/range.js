(async()=>{
const $=s=>document.querySelector(s),en=new URLSearchParams(location.search).get('lang')==='en',t=(a,b)=>en?b:a;
document.documentElement.lang=en?'en':'tr';
$('#exit').href=$('#back').href='/?lang='+document.documentElement.lang;
$('#back').ariaLabel=$('#exit').textContent=t('odaya don','return');
$('#again').textContent=t('tekrar oyna','play again');
const canvas=$('canvas'),g=canvas.getContext('2d'),art={},sounds=Array.from({length:5},()=>new Audio(media.dspistol));
let muted=false,index=0;
await Promise.all(Object.entries(media).filter(([k])=>!k.startsWith('ds')).map(([k,url])=>{const i=art[k]=new Image();i.src=url;return i.decode()}));
g.imageSmoothingEnabled=false;
const draw=(k,x,y,w,h)=>g.drawImage(art[k],Math.round(x),Math.round(y),w,h);
draw('sky3',0,-14,480,240);
function tile(k,x,y,w,h,brightness){
 g.save();g.translate(x,y);g.fillStyle=g.createPattern(art[k],'repeat');g.fillRect(0,0,w,h);
 g.fillStyle='rgba(24,1,0,'+brightness+')';g.fillRect(0,0,w,h);g.restore()
}
tile('wall00_1',0,177,480,32,.53);
tile('flat5_4',0,209,480,61,.44);
for(let side=0;side<2;side++){
 g.save();if(side){g.translate(480,0);g.scale(-1,1)}
 tile('wall00_1',0,0,26,230,.55);tile('wall00_1',26,0,6,230,.23);
 tile('wall00_1',32,83,16,130,.68);
 draw('wall03_1',7,141,46,52);draw('wall03_1',1,191,55,62);
 draw('wall03_1',52,182,40,45);draw('bar1a0',80,188,29,42);
 g.restore()
}
const bg=document.createElement('canvas');bg.width=480;bg.height=270;bg.getContext('2d').drawImage(canvas,0,0);
let score,hits,shots,streak,start,ended,targets,fx,last,aim=240,high=0;
try{high=Number(localStorage.rangeBest)||0}catch{}
const capacity=6,reloadMs=1450;
let ammo,until;
const insert=new Audio(media.dsdbload),closeSound=new Audio(media.dsdbcls);
function clickSound(a){if(!muted){a.volume=.45;a.currentTime=0;a.play().catch(()=>{})}}
function reload(){
 if(pausedAt!==null||ended||until||ammo===capacity)return;
 until=gameTime()+reloadMs;clickSound(insert)
}
$('#reload').ariaLabel=t('mermi doldur (R)','reload (R)');
$('#reload').onclick=reload;
document.addEventListener('keydown',e=>{if(!$('#board').open&&e.code==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey)reload()});
const brass=document.createElement('canvas');brass.width=480;brass.height=38;
const b=brass.getContext('2d');b.imageSmoothingEnabled=false;
const panels=[[0,96],[96,112],[208,64],[272,96],[368,112]];
for(const [x,w] of panels)b.drawImage(art.stbar,0,0,46,22,x,0,w,38);
b.filter='grayscale(1) brightness(3.4) sepia(.4)';
function label(str,x){
 const chars=[...str].map(c=>art['stcfn0'+c.charCodeAt(0)]);
 let left=x-Math.floor(chars.reduce((n,i)=>n+i.width+1,0)/2);
 for(const i of chars){b.drawImage(i,left,27);left+=i.width+1}
}
label(t('MERMI','AMMO'),48);label(t('PUAN','SCORE'),152);label(t('SURE','TIME'),320);label(t('REKOR','BEST'),424);
function digits(n,x,y,w=15,h=19){
 const str=String(n);
 for(let i=0;i<str.length;i++)draw('sttnum'+str[i],x+(i-str.length/2)*w,y,w,h)
}
function hud(elapsed,now){
 g.drawImage(brass,0,232);
 draw('stfst00',227,235,26,32);
 digits(ammo,48,237);digits(score,152,237);digits(Math.ceil(30-elapsed),320,237);digits(high,424,237);
 if(until){
 g.fillStyle='#ffbf54';g.fillRect(6,267,84*(1-(until-now)/reloadMs),2)
 }
}
function spawn(slot,now){
 const size=36+Math.random()*16;
 return {slot,size,origin:now,phase:Math.random()*6,speed:1.1+Math.random()*.7,y0:65+Math.random()*80,x:0,y:0}
}
function reset(){
 attempts=[];sent=false;$('#top').hidden=false;
 ammo=capacity;until=0;score=hits=shots=streak=start=0;ended=false;last=-1000;fx=[];
 targets=[0,1,2].map(n=>spawn(n,0));$('section').hidden=true;

}
function pixel(text){
 const row=document.createElement('span');row.className='pixel';row.ariaLabel=text;
 for(const c of text.toUpperCase()){
 const glyph=art['stcfn0'+c.charCodeAt(0)]?.cloneNode()||document.createElement('i');if(c==='_')glyph.className='underscore';
 glyph.setAttribute('aria-hidden','true');row.append(glyph)
 }
 return row
}
let attempts=[],sent=false;
const board=$('#board'),form=$('#board form'),status=$('#board output'),nick=$('#board input');
function labelText(el,text){
 el.ariaLabel=text;el.replaceChildren(...(text?[pixel(text)]:[]))
}
function soundLabel(){
 const btn=$('#sound');btn.ariaPressed=String(!muted);
 labelText(btn,muted?t('ses kapali','sound off'):t('ses acik','sound on'))
}
try{muted=localStorage.rangeMute==='1'}catch{}
$('#sound').onclick=()=>{muted=!muted;try{localStorage.rangeMute=muted?'1':'0'}catch{}soundLabel()};soundLabel();
const heading=t('skor tablosu','leaderboard');
labelText($('#top'),heading);labelText($('#heading'),heading);
labelText($('#dismiss'),t('geri','back'));labelText($('#send'),t('gonder','submit'));
$('#ranks').textContent=heading;
nick.placeholder=t('takma ad','nickname');nick.ariaLabel=nick.placeholder;
try{nick.value=localStorage.rangeNick||''}catch{}
function preview(){nick.value=nick.value.replace(/[^a-zA-Z0-9_]/g,'');labelText($('#tag span'),nick.value||nick.placeholder)}
nick.oninput=preview;preview();
let pausedAt=null,offset=0,busy=false;
const gameTime=()=>performance.now()-offset;
function syncPause(){
 if(board.open||document.hidden){pausedAt??=performance.now()}
 else if(pausedAt!==null){offset+=performance.now()-pausedAt;pausedAt=null}
}
board.onclose=syncPause;document.addEventListener('visibilitychange',syncPause);
async function ranking(save=false){
 if(!board.open)board.showModal();syncPause();
 if(busy)return;
 busy=true;
 const result=$('#board .number');result.replaceChildren();
 if(ended){result.ariaLabel=String(score);result.replaceChildren(...[...String(score)].map(n=>art['sttnum'+n].cloneNode()))}
 $('#scores').replaceChildren();form.hidden=!ended||!hits||sent;if(!form.hidden){nick.focus();nick.select()}
 labelText(status,t('yukleniyor','loading'));
 const submit=$('#send');submit.disabled=true;
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000);
 const player=nick.value,run=attempts;nick.readOnly=save;
 try{
 const r=await fetch('https://ipzgpquyifsrixzduvii.supabase.co/rest/v1/rpc/range_board',{method:'POST',headers:{apikey:'sb_publishable_Jpaq5ia60VPMBSd2M5SOfQ_NFLveEIu','Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify(save?{player,attempts}:{})});
 if(!r.ok)throw Error();
 const rows=await r.json();$('#scores').replaceChildren(...rows.map((v,i)=>{
 const p=document.createElement('p');p.append(pixel(String(i+1).padStart(2,'0')),pixel(v.nick),pixel(String(v.points)),pixel(v.hits+'/'+v.shots));return p
 }));
 if(save&&attempts===run){sent=true;form.hidden=true;try{localStorage.rangeNick=player}catch{}}
 labelText(status,!rows.length?t('henuz skor yok','no scores yet'):save?t('kaydedildi','saved'):'')
 }catch{
 const retry=document.createElement('button');retry.type='button';labelText(retry,t('yeniden dene','retry'));retry.onclick=()=>ranking(save&&attempts===run&&!sent);status.replaceChildren(retry)
 }finally{clearTimeout(timer);nick.readOnly=false;busy=false;submit.disabled=false}
}
form.onsubmit=e=>{e.preventDefault();if(ended&&!sent&&!busy)ranking(true)};
$('#dismiss').onclick=()=>board.close();
$('#top').onclick=$('#ranks').onclick=()=>ranking();
const menu=[$('#again'),$('#ranks'),$('#exit')];
for(const item of menu){
 item.ariaLabel=item.textContent;
 item.replaceChildren(pixel(item.textContent));
 for(const key of ['m_skull1','m_skull2']){
 const cursor=art[key].cloneNode();cursor.className='cursor';cursor.alt='';item.append(cursor)
 }
 item.onpointerenter=()=>item.focus({preventScroll:true})
}
$('section').onkeydown=e=>{
 if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();menu[(menu.indexOf(document.activeElement)+(e.key==='ArrowUp'?2:1))%3].focus()}
};
function finish(){
 ended=true;high=Math.max(high,score);try{localStorage.rangeBest=high}catch{}
 $('section').hidden=false;$('strong').replaceChildren(...[...String(score)].map(n=>art['sttnum'+n].cloneNode()));$('strong').ariaLabel=String(score);
 $('#stats').replaceChildren(pixel(t('isabet','hits')),pixel(hits+'/'+shots),pixel(t('oran','accuracy')),pixel(Math.round(100*hits/shots)+'%'));
 $('#ranks').focus();if(hits)ranking()
}
$('#again').onclick=()=>{if(!busy)reset()};
function yBlocked(e){const r=canvas.getBoundingClientRect();return e.clientY-r.top>=r.height*232/270}
function pointer(e){const r=canvas.getBoundingClientRect();aim=(e.clientX-r.left)*480/r.width;return (e.clientY-r.top)*270/r.height}
canvas.onpointermove=pointer;
canvas.onpointerdown=e=>{
 const now=gameTime();
 if(pausedAt!==null||e.button!==0||ended||until||!ammo||yBlocked(e)||now-last<280||start&&now-start>=30000)return;
 const y=pointer(e);
 if(!start){start=now}
 shots++;ammo--;last=now;
 if(!muted){const a=sounds[index++%sounds.length];a.volume=.32;a.currentTime=0;a.play().catch(()=>{})}
 const obj=targets.find(o=>o.origin<=now&&Math.hypot(aim-o.x,y-o.y)<=o.size*.55);
 attempts.push(!!obj);
 if(obj){
 const gain=100*Math.min(5,1+Math.floor(streak/3));score+=gain;hits++;streak++;
 fx.push({x:obj.x,y:obj.y,now,gain});targets[obj.slot]=spawn(obj.slot,now+350)
 }else streak=0;
 if(!ammo)reload()
};
function frame(now){
 requestAnimationFrame(frame);if(ended||pausedAt!==null)return;now-=offset;
 const elapsed=start?(now-start)/1000:0;
 if(until&&now>=until){until=0;ammo=capacity;clickSound(closeSound)}

 if(elapsed>=30){finish();return}
 g.drawImage(bg,0,0);
 for(const o of targets){
 if(now<o.origin)continue;
 const phase=(now-o.origin)/1000*o.speed+o.phase+elapsed*elapsed*.045;
 o.x=116+124*o.slot+40*Math.sin(phase);o.y=o.y0+16*Math.cos(phase*1.6);
 const s=o.size;draw(Math.sin(phase*3)>0?'heada1':'headb1',o.x-s/2,o.y-s/2,s,s)
 }
 fx=fx.filter(f=>now-f.now<460);
 for(const f of fx){const v=(now-f.now)/460,s=32+v*78;
 if(v<.42)draw('bal1c0',f.x-s/2,f.y-s/2,s,s);
 digits(f.gain,f.x,f.y-26-v*29,10,13)}
 const age=now-last,x=240+(aim-240)*.24,y=164+(until?85*Math.sin(Math.PI*(until-now)/reloadMs):0)+Math.sin(now/360)*2-Math.max(0,1-age/150)*9;
 if(age<76){g.fillStyle='#ff9a3229';g.fillRect(0,0,480,270);draw('pisfa0',x-21,y-32,42,55)}
 draw(age<110?'pisgb0':'pisga0',x-36,y,72,91);hud(elapsed,now)
}
reset();requestAnimationFrame(frame);if(location.hash==='#scores')ranking()
})();