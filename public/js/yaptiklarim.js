document.querySelector('h1').textContent=t('yaptıklarım','my work');
document.title=t('yaptıklarım','my work')+' · kozmonotizen';
const back=document.getElementById('back');
back.textContent=t('← odaya dön','← back to the study');
back.href='/?lang='+document.documentElement.lang;