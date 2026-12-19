// Keep the handwriting on the photographed ruling after a scroll.
document.querySelectorAll('.journal .leaf').forEach(page=>{
 let timer;
 page.addEventListener('scroll',()=>{
  clearTimeout(timer);
  timer=setTimeout(()=>{
   if(page.querySelector('form'))return;
   const line=parseFloat(getComputedStyle(page).lineHeight);
   const end=page.scrollHeight-page.clientHeight;
   if(line && page.scrollTop<end-1)page.scrollTop=Math.round(page.scrollTop/line)*line;
  },180);
 },{passive:true});
});