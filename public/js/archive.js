(()=>{
 const gallery=document.querySelector('#gallery');
 let pending=false;
 function schedule(){
  if(pending)return;
  pending=true;
  requestAnimationFrame(layout)
 }
 function layout(){
  pending=false;
  const batch=[];
  function pack(){
   while(batch.length){
    const [a,b,c]=batch;
    let spans;
    if(a.r>=1.45||a.r>=1.16&&(!b||b.r>=1.45||a.r>=1.3&&b.r>=1.16))spans=[6];
    else if(b&&a.r>=1.16&&b.r<1.08)spans=[4,2];
    else if(b&&a.r<1.08&&b.r>=1.16&&b.r<1.45)spans=[2,4];
    else if(b&&b.r<1.45&&a.r>=1.16)spans=[3,3];
    else if(c&&b.r<1.16&&c.r<1.16)spans=[2,2,2];
    else if(b&&b.r<1.45)spans=[3,3];
    else spans=[a.r<.92?2:4];
    spans.forEach((span,i)=>{
     const {fig}=batch.shift();
     fig.style.gridColumn=(spans.length===1?1+(6-span)/2:1+spans.slice(0,i).reduce((x,y)=>x+y,0))+' / span '+span;
     fig.classList.toggle('single',spans.length===1);
     fig.classList.toggle('wide',span===6)
    })
   }
  }
  for(const fig of gallery.children){
   if(fig.style.display==='none')continue;
   if(fig.tagName!=='FIGURE'){pack();continue}
   const img=fig.querySelector('img');
   const r=fig.dataset.type==='muzik'?1:img.naturalWidth/(img.naturalHeight||1)||1;
   batch.push({fig,r})
  }
  pack()
 }
 gallery.addEventListener('load',schedule,true);
 gallery.addEventListener('error',schedule,true);
 new MutationObserver(schedule).observe(gallery,{childList:true});
 schedule()
})();