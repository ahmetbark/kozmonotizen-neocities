(async()=>{
const $=s=>document.querySelector(s),en=new URLSearchParams(location.search).get('lang')==='en',t=(a,b)=>en?b:a;
document.documentElement.lang=en?'en':'tr';
$('#exit').href=$('#back').href='/?lang='+document.documentElement.lang;
$('#back').ariaLabel=$('#exit').textContent=t('odaya don','return');
$('#again').textContent=t('tekrar oyna','play again');
const canvas=$('canvas'),g=canvas.getContext('2d'),art={},sounds=Array.from({length:5},()=>new Audio(media.dspistol));
let muted=false,index=0;
function soundLabel(){$('#sound').textContent=muted?t('SES −','SFX −'):t('SES +','SFX +')}
$('#sound').onclick=()=>{muted=!muted;soundLabel()};soundLabel();
await Promise.all(Object.entries(media).filter(([k])=>k!=='dspistol').map(([k,url])=>{const i=art[k]=new Image();i.src=url;return i.decode()}));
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
function hud(){
 $('#points').textContent=t('PUAN ','SCORE ')+String(score).padStart(5,'0');
 $('#best').textContent=t('REKOR ','BEST ')+high;
 $('#combo').textContent=t('SERI ','STREAK ')+streak+'   ×'+Math.min(5,1+Math.floor(streak/3))
}
function spawn(slot,now){
 const size=36+Math.random()*16;
 return {slot,size,origin:now,phase:Math.random()*6,speed:1.1+Math.random()*.7,y0:65+Math.random()*80,x:0,y:0}
}
function reset(){
 score=hits=shots=streak=start=0;ended=false;last=-1000;fx=[];
 targets=[0,1,2].map(n=>spawn(n,0));$('section').hidden=true;
 $('#hint').textContent=t('ucan hedefleri vur · 30 sn','shoot the flying targets · 30s');hud()
}
function finish(){
 ended=true;high=Math.max(high,score);try{localStorage.rangeBest=high}catch{}
 hud();$('section').hidden=false;$('strong').textContent=score;
 $('#stats').textContent=hits+' / '+shots+t(' isabet',' hits')+' · '+Math.round(100*hits/shots)+'%';
 $('#again').focus()
}
$('#again').onclick=reset;
function pointer(e){const r=canvas.getBoundingClientRect();aim=(e.clientX-r.left)*480/r.width;return (e.clientY-r.top)*270/r.height}
canvas.onpointermove=pointer;
canvas.onpointerdown=e=>{
 const now=performance.now();
 if(e.button!==0||ended||now-last<125||start&&now-start>=30000)return;
 const y=pointer(e);
 if(!start){start=now;$('#hint').textContent=''}
 shots++;last=now;
 if(!muted){const a=sounds[index++%sounds.length];a.volume=.32;a.currentTime=0;a.play().catch(()=>{})}
 const obj=targets.find(o=>o.origin<=now&&Math.hypot(aim-o.x,y-o.y)<=o.size*.55);
 if(obj){
 const gain=100*Math.min(5,1+Math.floor(streak/3));score+=gain;hits++;streak++;
 fx.push({x:obj.x,y:obj.y,now,gain});targets[obj.slot]=spawn(obj.slot,now+350)
 }else streak=0;
 hud()
};
function frame(now){
 requestAnimationFrame(frame);if(ended)return;
 const elapsed=start?(now-start)/1000:0;
 $('#timer').textContent='00:'+String(Math.ceil(Math.max(0,30-elapsed))).padStart(2,'0');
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
 g.font='bold 12px monospace';g.fillStyle='#ffef9b';g.fillText('+'+f.gain,f.x-14,f.y-16-v*29)}
 const age=now-last,x=240+(aim-240)*.24,y=193+Math.sin(now/360)*2-Math.max(0,1-age/150)*9;
 if(age<76){g.fillStyle='#ff9a3229';g.fillRect(0,0,480,270);draw('pisfa0',x-21,y-32,42,55)}
 draw(age<110?'pisgb0':'pisga0',x-36,y,72,91)
}
reset();requestAnimationFrame(frame)
})();