document.querySelector('h1').textContent=t('Beğendiklerim','Favorites');
document.title=t('Beğendiklerim','Favorites')+' · kozmonotizen';
const back=document.getElementById('back');
back.textContent=t('← Odaya dön','← Back to the study');
back.href='/?lang='+document.documentElement.lang;