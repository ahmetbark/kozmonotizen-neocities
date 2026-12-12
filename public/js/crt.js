(()=>{
const overlay=document.querySelector('.screen'),button=document.querySelector('#crt');
let active=true;
try{active=localStorage.getItem('crt')!=='off'}catch{}
function render(){
 overlay.hidden=!active;
 button.setAttribute('aria-pressed',String(active));
 button.textContent='CRT '+(active?t('açık','on'):t('kapalı','off'));
}
button.onclick=()=>{active=!active;render();try{localStorage.setItem('crt',active?'on':'off')}catch{}};
render();
})();