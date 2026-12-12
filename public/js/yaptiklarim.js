document.querySelector('h1').textContent=t('Yaptıklarım','My work');
document.title=t('Yaptıklarım','My work')+' · kozmonotizen';
const back=document.getElementById('back');
back.textContent=t('← Odaya dön','← Back to the study');
back.href='/?lang='+document.documentElement.lang;