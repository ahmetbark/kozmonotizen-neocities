(()=>{
 const gallery=document.querySelector('#gallery');
 let pending=false,settle;
 function imagesChanged(){clearTimeout(settle);settle=setTimeout(schedule,65)}
 function schedule(){
 if(!pending){pending=true;requestAnimationFrame(layout)}
 }
 function layout(){
 pending=false;
 const width=gallery.clientWidth,gap=parseFloat(getComputedStyle(gallery).columnGap)||16;
 if(!width)return;const target=Math.min(300,Math.max(170,width*.32)),maxH=Math.min(470,Math.max(240,innerHeight*.59)),batch=[];
 function pack(){
 const n=batch.length;
 if(!n)return;
 const cost=[0],choice=[];
 for(let i=1;i<=n;i++){
 let sum=0;cost[i]=Infinity;
 for(let k=1;k<=Math.min(4,i);k++){
 sum+=batch[i-k].ratio;
 const height=(width-gap*(k-1))/sum;
 const h=Math.min(maxH,height);
 const penalty=(Math.log(h/target)**2*k)+Math.max(0,1-h/height)*.8+(k===1&&sum<1.32&&n>1?1.8:0);
 if(cost[i-k]+penalty<cost[i]){cost[i]=cost[i-k]+penalty;choice[i]=k}
 }
 }
 const groups=[];
 for(let i=n;i>0;i-=choice[i])groups.unshift(batch.slice(i-choice[i],i));
 for(const row of groups){
 const count=row.length;
 const sum=row.reduce((a,b)=>a+b.ratio,0);
 const h=Math.min(maxH,Math.floor((width-gap*(count-1))/sum),count===1&&sum<1.28?target*1.22:maxH);
 for(const {fig,ratio} of row){
 fig.classList.toggle('solo',count===1);
 fig.style.setProperty('--w',Math.floor(h*ratio)+'px');fig.style.setProperty('--h',Math.floor(h)+'px')
 }
 }
 batch.length=0
 }
 for(const fig of gallery.children){
 if(fig.style.display==='none'||fig.hidden)continue;
 if(fig.tagName!=='FIGURE'){pack();continue}
 const img=fig.querySelector('img');
 const ratio=fig.dataset.type==='muzik'||!img?.naturalWidth?1:img.naturalWidth/img.naturalHeight;
 batch.push({fig,ratio})
 }
 pack()
 }
 gallery.addEventListener('load',imagesChanged,true);gallery.addEventListener('error',imagesChanged,true);
 let lastWidth=0;
 if('ResizeObserver' in window)new ResizeObserver(([entry])=>{if(lastWidth!==entry.contentRect.width){lastWidth=entry.contentRect.width;schedule()}}).observe(gallery);
 new MutationObserver(changes=>{if(changes.some(c=>c.type==="childList"||c.attributeName==="hidden"))schedule();else imagesChanged()}).observe(gallery,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','src']});
 window.addEventListener('resize',schedule);schedule()
})();